'use strict';
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { Store } = require('./store');
const { AuditLog } = require('./audit');
const { sha256, isHex64 } = require('./crypto');
const merkle = require('./merkle');
const defaultAnchor = require('./anchor');
const ipfs = require('./ipfs');

// Blueprint: "Four-category evidence classification system".
const CATEGORIES = ['document', 'audio-video', 'communication', 'financial-record'];

function createApp(opts = {}) {
  const cfg = {
    dataDir: opts.dataDir || process.env.DATA_DIR || path.join(__dirname, '..', 'data'),
    apiKey: opts.apiKey ?? process.env.API_KEY ?? '',
    origins: (opts.origins ?? process.env.ALLOWED_ORIGINS ?? '').split(',').map(s => s.trim()).filter(Boolean),
    pinataJwt: opts.pinataJwt ?? process.env.PINATA_JWT ?? '',
    maxBytes: Number(opts.maxBytes || process.env.MAX_UPLOAD_MB || 200) * 1024 * 1024,
  };
  const anchor = opts.anchor || defaultAnchor;
  const store = new Store(cfg.dataDir);
  const audit = new AuditLog(store);
  const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: cfg.maxBytes } });
  const evidence = () => store.read('evidence', []);
  const anchors = () => store.read('anchors', []);
  const startedAt = new Date().toISOString();

  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '100kb' }));
  // CORS: only origins listed in ALLOWED_ORIGINS may call this API from a browser.
  app.use(cors({ origin: (o, cb) => cb(null, !o || cfg.origins.includes(o)) }));

  // Blueprint: "SGAU Security Engine / mTLS Gateway". Writes require an API key.
  // If API_KEY is not set, all writes are refused (fail closed).
  function requireKey(req, res, next) {
    if (!cfg.apiKey) return res.status(503).json({ error: 'writes disabled: API_KEY not configured' });
    const got = Buffer.from(String(req.get('x-api-key') || ''));
    const want = Buffer.from(cfg.apiKey);
    if (got.length !== want.length || !crypto.timingSafeEqual(got, want)) return res.status(401).json({ error: 'invalid API key' });
    next();
  }
  const wrap = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

  app.get('/health', (req, res) => {
    const ok = store.writable();
    res.status(ok ? 200 : 503).json({ status: ok ? 'ok' : 'storage-unwritable', startedAt, time: new Date().toISOString() });
  });

  // Real process/host metrics (replaces simulated "hardware telemetry").
  app.get('/api/metrics', (req, res) => {
    const m = process.memoryUsage();
    const os = require('os');
    res.json({
      uptimeSec: Math.round(process.uptime()), node: process.version, platform: `${os.platform()} ${os.arch()}`,
      rssMB: +(m.rss / 1048576).toFixed(1), heapUsedMB: +(m.heapUsed / 1048576).toFixed(1), heapTotalMB: +(m.heapTotal / 1048576).toFixed(1),
      hostMemUsedPct: +((1 - os.freemem() / os.totalmem()) * 100).toFixed(1), loadAvg1m: +os.loadavg()[0].toFixed(2),
      evidenceCount: evidence().length, anchorCount: anchors().length, auditEntries: audit.all().length,
    });
  });

  // Every component status below is computed from a live check at request time.
  app.get('/api/status', (req, res) => {
    const ev = evidence();
    const chain = audit.verify();
    const mismatched = ev.filter(e => {
      try { return sha256(fs.readFileSync(path.join(store.filesDir, e.sha256))) !== e.sha256; } catch { return true; }
    }).map(e => e.sha256);
    const root = merkle.root(ev.map(e => e.sha256));
    const last = anchors().at(-1) || null;
    res.json({
      checkedAt: new Date().toISOString(),
      components: [
        { name: 'Security Engine (write gateway)', status: cfg.apiKey ? 'enforcing' : 'writes-disabled', detail: 'API key required for all writes' },
        { name: 'Immutable Evidence Logs', status: mismatched.length ? 'integrity-failure' : 'ok', detail: `${ev.length} files; ${mismatched.length} failed re-hash`, mismatched },
        { name: 'Audit Logs Synthesis (hash chain)', status: chain.ok ? 'ok' : 'broken', detail: chain },
        { name: 'Merkle-rooted Ledger', status: root ? 'ok' : 'empty', root },
        { name: 'Bitcoin Anchor (OpenTimestamps)', status: !last ? 'none' : last.root !== root ? `${last.status} (stale: newer evidence not yet anchored)` : last.status, latest: last && { id: last.id, root: last.root, status: last.status, createdAt: last.createdAt } },
        { name: 'IPFS Pinning', status: cfg.pinataJwt ? 'configured' : 'not-configured' },
      ],
    });
  });

  app.post('/api/evidence', requireKey, upload.single('file'), wrap(async (req, res) => {
    if (!req.file) return res.status(400).json({ error: 'multipart field "file" is required' });
    const category = req.body.category;
    if (!CATEGORIES.includes(category)) return res.status(400).json({ error: `category must be one of: ${CATEGORIES.join(', ')}` });
    const hash = sha256(req.file.buffer);
    const list = evidence();
    const existing = list.find(e => e.sha256 === hash);
    if (existing) return res.status(200).json({ duplicate: true, record: existing });
    fs.writeFileSync(path.join(store.filesDir, hash), req.file.buffer);
    let ipfsCid = null;
    if (cfg.pinataJwt && req.body.pin === 'true') ipfsCid = await ipfs.pin(req.file.buffer, req.file.originalname, cfg.pinataJwt);
    const record = {
      sha256: hash, filename: req.file.originalname, bytes: req.file.size, mimeType: req.file.mimetype,
      category, description: String(req.body.description || '').slice(0, 2000), ipfsCid,
      registeredAt: new Date().toISOString(),
    };
    list.push(record);
    store.write('evidence', list);
    record.auditSeq = audit.append('evidence.register', { sha256: hash, filename: record.filename, category }).seq;
    store.write('evidence', list);
    res.status(201).json({ duplicate: false, record });
  }));

  app.get('/api/evidence', (req, res) => {
    const c = req.query.category;
    res.json(evidence().filter(e => !c || e.category === c));
  });

  app.get('/api/evidence/:sha256', (req, res) => {
    const h = req.params.sha256.toLowerCase();
    if (!isHex64(h)) return res.status(400).json({ error: 'expected a 64-char hex SHA-256' });
    const ev = evidence();
    const rec = ev.find(e => e.sha256 === h);
    if (!rec) return res.status(404).json({ error: 'not registered' });
    const leaves = ev.map(e => e.sha256);
    res.json({ record: rec, merkleRoot: merkle.root(leaves), proof: merkle.proof(leaves, h) });
  });

  // Public check: upload any file and learn whether this exact file is registered.
  app.post('/api/verify', upload.single('file'), (req, res) => {
    if (!req.file) return res.status(400).json({ error: 'multipart field "file" is required' });
    const h = sha256(req.file.buffer);
    const rec = evidence().find(e => e.sha256 === h) || null;
    res.json({ sha256: h, registered: !!rec, record: rec });
  });

  app.get('/api/merkle', (req, res) => {
    const leaves = evidence().map(e => e.sha256);
    res.json({ leaves: leaves.length, root: merkle.root(leaves) });
  });

  app.post('/api/anchors', requireKey, wrap(async (req, res) => {
    const root = merkle.root(evidence().map(e => e.sha256));
    if (!root) return res.status(409).json({ error: 'no evidence registered yet' });
    const r = await anchor.stamp(root);
    const id = `${Date.now()}-${root.slice(0, 12)}`;
    fs.writeFileSync(path.join(store.otsDir, `${id}.ots`), r.ots);
    const rec = { id, root, status: r.status, attestations: r.attestations, createdAt: new Date().toISOString(), updatedAt: null };
    const list = anchors(); list.push(rec); store.write('anchors', list);
    audit.append('anchor.submit', { id, root, status: r.status });
    res.status(201).json(rec);
  }));

  app.post('/api/anchors/:id/upgrade', requireKey, wrap(async (req, res) => {
    const list = anchors();
    const rec = list.find(a => a.id === req.params.id);
    if (!rec) return res.status(404).json({ error: 'unknown anchor' });
    const file = path.join(store.otsDir, `${rec.id}.ots`);
    const r = await anchor.upgrade(fs.readFileSync(file));
    if (r.changed) fs.writeFileSync(file, r.ots);
    Object.assign(rec, { status: r.status, attestations: r.attestations, updatedAt: new Date().toISOString() });
    store.write('anchors', list);
    if (r.changed) audit.append('anchor.upgrade', { id: rec.id, status: rec.status });
    res.json(rec);
  }));

  app.get('/api/anchors', (req, res) => res.json(anchors()));
  app.get('/api/anchors/:id/ots', (req, res) => {
    const rec = anchors().find(a => a.id === req.params.id);
    if (!rec) return res.status(404).json({ error: 'unknown anchor' });
    res.download(path.join(store.otsDir, `${rec.id}.ots`), `merkle-root-${rec.root}.ots`);
  });

  app.get('/api/audit', (req, res) => res.json(audit.all()));
  app.get('/api/audit/verify', (req, res) => res.json(audit.verify()));

  app.use((err, req, res, next) => {
    if (err instanceof multer.MulterError) return res.status(413).json({ error: err.message });
    console.error(err);
    res.status(502).json({ error: err.message || 'internal error' });
  });
  return app;
}
module.exports = { createApp, CATEGORIES };
