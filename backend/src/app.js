'use strict';
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { Store } = require('./store');
const { AuditLog } = require('./audit');
const C = require('./crypto');
const merkle = require('./merkle');
const defaultAnchor = require('./anchor');
const ipfs = require('./ipfs');
const { buildManifest, POLICY_VERSION } = require('./manifest');

// Four-category evidence classification.
const CATEGORIES = ['document', 'audio-video', 'communication', 'financial-record'];
const OPERATIONS = ['registration', 'anchoring'];
const DESTINATION = 'bitcoin-opentimestamps';

async function createApp(opts = {}) {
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
  const signer = await C.createSigner(cfg.dataDir, opts.signingSeed ?? process.env.SIGNING_SEED);
  const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: cfg.maxBytes } });
  const startedAt = new Date().toISOString();

  const read = n => store.read(n, n === 'safeMode' ? {} : []);
  const now = () => new Date().toISOString();
  const newId = p => `${p}_${C.randomToken().slice(0, 16)}`;

  // ---- Article I: publish manifest; record each new version in history ----
  const manifest = buildManifest(signer);
  const manifestHash = C.sha256(C.canonical(manifest));
  const signedManifest = { manifest, manifestHash, signature: signer.sign(manifest) };
  {
    const hist = read('manifests');
    if (!hist.length || hist.at(-1).manifestHash !== manifestHash) {
      hist.push({ manifestHash, policyVersion: POLICY_VERSION, publishedAt: now() });
      store.write('manifests', hist);
      audit.append('manifest.publish', { manifestHash, policyVersion: POLICY_VERSION });
    }
  }

  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '100kb' }));
  app.use(cors({ origin: (o, cb) => cb(null, !o || cfg.origins.includes(o)) }));

  // ---- access control ----
  const isOperator = req => !!cfg.apiKey && C.safeEqual(req.get('x-api-key') || '', cfg.apiKey);
  function requireKey(req, res, next) {
    if (!cfg.apiKey) return res.status(503).json({ error: 'writes disabled: API_KEY not configured' });
    if (!isOperator(req)) return res.status(401).json({ error: 'invalid API key' });
    next();
  }
  // Receipt holder (participant) OR operator.
  function requireReceipt(req, res, next) {
    const rec = read('evidence').find(e => e.receiptId === req.params.id);
    if (!rec) return res.status(404).json({ error: 'unknown receipt' });
    const tok = req.get('x-receipt-token') || '';
    if (!isOperator(req) && !(tok && C.safeEqual(C.sha256(tok), rec.tokenHash))) return res.status(401).json({ error: 'receipt token or operator key required' });
    req.record = rec;
    req.actor = isOperator(req) ? 'operator' : 'receipt-holder';
    next();
  }
  const wrap = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
  const str = (v, max = 2000) => String(v ?? '').slice(0, max);

  // ---- Article IV: safe mode ----
  const halted = op => read('safeMode')[op] || null;
  function engageSafeMode(operation, rule, lastReliableObservation, reviewAuthority, by) {
    const sm = read('safeMode');
    if (sm[operation]) return sm[operation];
    sm[operation] = { operation, rule, lastReliableObservation, reviewAuthority, engagedBy: by, engagedAt: now() };
    store.write('safeMode', sm);
    audit.append('safe-mode.engage', sm[operation]);
    return sm[operation];
  }
  function blockIfHalted(op) {
    return (req, res, next) => {
      const h = halted(op);
      if (h) return res.status(423).json({ error: `${op} is halted (Safe Mode)`, safeMode: h, note: 'Receipt retrieval remains available.' });
      next();
    };
  }

  // Re-hash every stored file. Auto-halts anchoring if anything no longer matches.
  function integrityCheck() {
    const ev = read('evidence');
    const mismatched = ev.filter(e => {
      try { return C.sha256(fs.readFileSync(path.join(store.filesDir, e.sha256))) !== e.sha256; } catch { return true; }
    }).map(e => e.sha256);
    if (mismatched.length) {
      const last = read('integrityOk');
      engageSafeMode('anchoring', 'evidence-integrity-mismatch', last.at ? `last passing integrity check ${last.at}` : 'none', 'operator review required', 'circuit-breaker');
    } else store.write('integrityOk', { at: now(), files: ev.length });
    return { files: ev.length, mismatched };
  }

  // ---- receipts ----
  function anchoringFor(sha) {
    const out = read('anchors').filter(a => a.leaves.includes(sha)).map(a => ({
      destination: DESTINATION, status: a.status, anchorId: a.id, root: a.root, submittedAt: a.createdAt,
      bitcoinBlock: (a.attestations || []).find(x => x.type === 'bitcoin')?.height ?? null,
      inclusionProof: merkle.proof(a.leaves, sha),
    }));
    return out.length ? out : [{ destination: DESTINATION, status: 'not-yet-submitted' }];
  }
  const receiptCore = r => ({
    receiptId: r.receiptId, version: r.version, supersedes: r.supersedes, sha256: r.sha256, sha3_512: r.sha3_512,
    bytes: r.bytes, receivedAt: r.receivedAt, assertedDate: r.assertedDate, policyVersion: r.policyVersion,
  });
  function receiptView(r) {
    const corrections = read('corrections').filter(c => c.receiptId === r.receiptId || c.newReceiptId === r.receiptId);
    return {
      receipt: receiptCore(r),
      timeNote: 'receivedAt is when this registry received the file. assertedDate is a date claimed by the submitter or found in the record, and it is not verified.',
      signature: r.signature,
      verifyWith: { algorithm: signer.algorithm, publicKeyId: signer.keyId, manifest: '/api/manifest' },
      record: { filename: r.filename, category: r.category, description: r.description, mimeType: r.mimeType, ipfsCid: r.ipfsCid },
      anchoring: anchoringFor(r.sha256),
      custody: r.custody,
      corrections,
      reviews: read('reviews').filter(v => v.receiptId === r.receiptId),
      supersededBy: read('evidence').filter(e => e.supersedes === r.receiptId).map(e => e.receiptId),
    };
  }
  function createRecord(file, fields, { supersedes = null, tokenHash = null, actor }) {
    const list = read('evidence');
    const sha = C.sha256(file.buffer);
    const existing = list.find(e => e.sha256 === sha);
    if (existing) return { duplicate: true, record: existing };
    fs.writeFileSync(path.join(store.filesDir, sha), file.buffer);
    const token = tokenHash ? null : C.randomToken();
    const prev = supersedes ? list.find(e => e.receiptId === supersedes) : null;
    const r = {
      receiptId: newId('rcpt'), version: prev ? prev.version + 1 : 1, supersedes,
      sha256: sha, sha3_512: C.sha3_512(file.buffer), bytes: file.size, receivedAt: now(),
      assertedDate: fields.assertedDate ? str(fields.assertedDate, 64) : null, policyVersion: POLICY_VERSION,
      filename: str(file.originalname, 255), mimeType: file.mimetype, category: fields.category,
      description: str(fields.description), ipfsCid: null,
      tokenHash: tokenHash || C.sha256(token),
      custody: [{ at: now(), event: supersedes ? 'received-as-correction' : 'received', by: actor }],
    };
    r.signature = signer.sign(receiptCore(r));
    list.push(r);
    store.write('evidence', list);
    audit.append('evidence.register', { receiptId: r.receiptId, sha256: sha, version: r.version, supersedes });
    return { duplicate: false, record: r, token };
  }

  // ================= public =================
  app.get('/health', (req, res) => {
    const ok = store.writable();
    res.status(ok ? 200 : 503).json({ status: ok ? 'ok' : 'storage-unwritable', startedAt, time: now() });
  });

  app.get('/api/metrics', (req, res) => {
    const m = process.memoryUsage();
    res.json({
      uptimeSec: Math.round(process.uptime()), node: process.version, platform: `${os.platform()} ${os.arch()}`,
      rssMB: +(m.rss / 1048576).toFixed(1), heapUsedMB: +(m.heapUsed / 1048576).toFixed(1), heapTotalMB: +(m.heapTotal / 1048576).toFixed(1),
      hostMemUsedPct: +((1 - os.freemem() / os.totalmem()) * 100).toFixed(1), loadAvg1m: +os.loadavg()[0].toFixed(2),
      evidenceCount: read('evidence').length, anchorCount: read('anchors').length, auditEntries: audit.all().length,
    });
  });

  // Every status is computed at request time.
  app.get('/api/status', (req, res) => {
    const integ = integrityCheck();
    const chain = audit.verify();
    const root = merkle.root(read('evidence').map(e => e.sha256));
    const last = read('anchors').at(-1) || null;
    const sm = read('safeMode');
    const pending = read('corrections').filter(c => c.disposition === 'pending').length + read('reviews').filter(v => v.disposition === 'pending').length;
    res.json({
      checkedAt: now(), policyVersion: POLICY_VERSION,
      components: [
        { name: 'Security Engine (write gateway)', status: cfg.apiKey ? 'enforcing' : 'writes-disabled' },
        { name: 'Immutable Evidence Logs', status: integ.mismatched.length ? 'integrity-failure' : 'ok', detail: `${integ.files} files; ${integ.mismatched.length} failed re-hash`, mismatched: integ.mismatched },
        { name: 'Audit Logs Synthesis (hash chain)', status: chain.ok ? 'ok' : 'broken', detail: { ok: chain.ok, entries: chain.entries, brokenAt: chain.brokenAt } },
        { name: 'Merkle-rooted Ledger', status: root ? 'ok' : 'empty', root },
        { name: 'Bitcoin Anchor (OpenTimestamps)', status: !last ? 'none' : last.root !== root ? `${last.status} (stale: newer evidence not yet anchored)` : last.status },
        { name: 'Post-Quantum Signatures (ML-DSA-44)', status: 'ok', detail: `key ${signer.keyId}` },
        { name: 'Circuit Breaker / Safe Mode', status: Object.keys(sm).length ? `halted: ${Object.keys(sm).join(', ')}` : 'ok', halts: sm },
        { name: 'Participant Review Queue', status: pending ? `${pending} pending` : 'ok' },
        { name: 'IPFS Pinning', status: cfg.pinataJwt ? 'configured' : 'not-configured' },
      ],
    });
  });

  app.get('/api/manifest', (req, res) => res.json(signedManifest));
  app.get('/api/manifest/history', (req, res) => res.json(read('manifests')));

  // Public check. Reveals only whether this exact file is registered and its anchoring state.
  app.post('/api/verify', upload.single('file'), (req, res) => {
    if (!req.file) return res.status(400).json({ error: 'multipart field "file" is required' });
    const sha = C.sha256(req.file.buffer);
    const rec = read('evidence').find(e => e.sha256 === sha);
    res.json({ sha256: sha, sha3_512: C.sha3_512(req.file.buffer), registered: !!rec,
      anchoring: rec ? anchoringFor(sha).map(({ destination, status, root, bitcoinBlock }) => ({ destination, status, root, bitcoinBlock })) : [] });
  });

  app.get('/api/merkle', (req, res) => {
    const leaves = read('evidence').map(e => e.sha256);
    res.json({ leaves: leaves.length, root: merkle.root(leaves) });
  });

  // Evidence-root history: roots only, never leaves.
  app.get('/api/anchors', (req, res) => res.json(read('anchors').map(({ leaves, ...a }) => ({ ...a, leafCount: leaves.length }))));
  app.get('/api/anchors/:id/ots', (req, res) => {
    const a = read('anchors').find(x => x.id === req.params.id);
    if (!a || a.status === 'failed') return res.status(404).json({ error: 'no proof for this anchor' });
    res.download(path.join(store.otsDir, `${a.id}.ots`), `merkle-root-${a.root}.ots`);
  });
  app.get('/api/audit/verify', (req, res) => { const v = audit.verify(); res.json({ ok: v.ok, entries: v.entries, head: v.head, brokenAt: v.brokenAt }); });

  // ================= receipt holder (or operator) =================
  app.get('/api/receipts/:id', requireReceipt, (req, res) => res.json(receiptView(req.record)));

  // Article III(4): corrected version (file) or challenge to a custody entry (no file).
  app.post('/api/receipts/:id/corrections', requireReceipt, blockIfHalted('registration'), upload.single('file'), (req, res) => {
    const reason = str(req.body.reason);
    if (!reason) return res.status(400).json({ error: 'reason is required' });
    const c = { correctionId: newId('corr'), receiptId: req.record.receiptId, type: req.file ? 'corrected-version' : 'custody-challenge',
      reason, custodyEntryIndex: req.body.custodyEntryIndex != null ? Number(req.body.custodyEntryIndex) : null,
      submittedBy: req.actor, submittedAt: now(), newReceiptId: null, disposition: 'pending', dispositionNote: null, disposedAt: null };
    if (req.file) {
      const out = createRecord(req.file, { category: req.record.category, description: req.body.description || req.record.description, assertedDate: req.body.assertedDate },
        { supersedes: req.record.receiptId, tokenHash: req.record.tokenHash, actor: req.actor });
      if (out.duplicate) return res.status(409).json({ error: 'this exact file is already registered', receiptId: out.record.receiptId });
      c.newReceiptId = out.record.receiptId;
    }
    const list = read('corrections'); list.push(c); store.write('corrections', list);
    audit.append('correction.submit', { correctionId: c.correctionId, receiptId: c.receiptId, type: c.type, newReceiptId: c.newReceiptId });
    res.status(201).json(c);
  });

  app.post('/api/receipts/:id/review', requireReceipt, (req, res) => {
    const reason = str(req.body.reason);
    if (!reason) return res.status(400).json({ error: 'reason is required' });
    const v = { reviewId: newId('rev'), receiptId: req.record.receiptId, reason, submittedBy: req.actor, submittedAt: now(), disposition: 'pending', dispositionNote: null, disposedAt: null };
    const list = read('reviews'); list.push(v); store.write('reviews', list);
    audit.append('review.request', { reviewId: v.reviewId, receiptId: v.receiptId });
    res.status(201).json(v);
  });

  // ================= operator =================
  app.post('/api/evidence', requireKey, blockIfHalted('registration'), upload.single('file'), wrap(async (req, res) => {
    if (!req.file) return res.status(400).json({ error: 'multipart field "file" is required' });
    if (!CATEGORIES.includes(req.body.category)) return res.status(400).json({ error: `category must be one of: ${CATEGORIES.join(', ')}` });
    const out = createRecord(req.file, req.body, { actor: 'operator' });
    if (out.duplicate) return res.status(200).json({ duplicate: true, receiptId: out.record.receiptId });
    if (cfg.pinataJwt && req.body.pin === 'true') {
      const list = read('evidence'); const r = list.find(e => e.receiptId === out.record.receiptId);
      r.ipfsCid = await ipfs.pin(req.file.buffer, req.file.originalname, cfg.pinataJwt);
      store.write('evidence', list); out.record = r;
    }
    res.status(201).json({ duplicate: false, receiptToken: out.token, tokenNote: 'Give this token to the participant. It is shown only once and is not stored.', ...receiptView(out.record) });
  }));

  app.get('/api/evidence', requireKey, (req, res) => {
    const c = req.query.category;
    res.json(read('evidence').filter(e => !c || e.category === c).map(({ tokenHash, signature, ...e }) => e));
  });

  app.post('/api/receipts/:id/custody', requireKey, (req, res) => {
    const event = str(req.body.event, 100);
    if (!event) return res.status(400).json({ error: 'event is required' });
    const list = read('evidence'); const r = list.find(e => e.receiptId === req.params.id);
    if (!r) return res.status(404).json({ error: 'unknown receipt' });
    const entry = { at: now(), event, note: str(req.body.note), by: 'operator' };
    r.custody.push(entry); store.write('evidence', list);
    audit.append('custody.event', { receiptId: r.receiptId, index: r.custody.length - 1, event });
    res.status(201).json({ receiptId: r.receiptId, custody: r.custody });
  });

  for (const [kind, idField] of [['corrections', 'correctionId'], ['reviews', 'reviewId']]) {
    app.get(`/api/${kind}`, requireKey, (req, res) => res.json(read(kind)));
    app.post(`/api/${kind}/:id/disposition`, requireKey, (req, res) => {
      const d = req.body.disposition;
      if (!['accepted', 'rejected', 'resolved'].includes(d)) return res.status(400).json({ error: 'disposition must be accepted, rejected or resolved' });
      const list = read(kind); const item = list.find(x => x[idField] === req.params.id);
      if (!item) return res.status(404).json({ error: 'not found' });
      if (item.disposition !== 'pending') return res.status(409).json({ error: 'already disposed' });
      Object.assign(item, { disposition: d, dispositionNote: str(req.body.note), disposedAt: now() });
      store.write(kind, list);
      audit.append(`${kind}.disposition`, { [idField]: item[idField], disposition: d });
      res.json(item);
    });
  }

  app.post('/api/anchors', requireKey, blockIfHalted('anchoring'), wrap(async (req, res) => {
    const integ = integrityCheck();
    if (integ.mismatched.length) return res.status(423).json({ error: 'integrity mismatch; anchoring halted', safeMode: halted('anchoring') });
    const leaves = read('evidence').map(e => e.sha256);
    const root = merkle.root(leaves);
    if (!root) return res.status(409).json({ error: 'no evidence registered yet' });
    const id = `${Date.now()}-${root.slice(0, 12)}`;
    const rec = { id, destination: DESTINATION, root, leaves: [...leaves].sort(), createdAt: now(), updatedAt: null };
    try {
      const r = await anchor.stamp(root);
      fs.writeFileSync(path.join(store.otsDir, `${id}.ots`), r.ots);
      Object.assign(rec, { status: r.status, attestations: r.attestations });
    } catch (e) {
      Object.assign(rec, { status: 'failed', attestations: [], error: str(e.message, 500) });
    }
    const list = read('anchors'); list.push(rec); store.write('anchors', list);
    audit.append('anchor.submit', { id, root, leafCount: leaves.length, status: rec.status });
    const { leaves: _l, ...pub } = rec;
    res.status(rec.status === 'failed' ? 502 : 201).json({ ...pub, leafCount: leaves.length });
  }));

  app.post('/api/anchors/:id/upgrade', requireKey, wrap(async (req, res) => {
    const list = read('anchors'); const rec = list.find(a => a.id === req.params.id);
    if (!rec) return res.status(404).json({ error: 'unknown anchor' });
    if (rec.status === 'failed') return res.status(409).json({ error: 'anchor failed; submit a new one' });
    const file = path.join(store.otsDir, `${rec.id}.ots`);
    const r = await anchor.upgrade(fs.readFileSync(file));
    if (r.changed) fs.writeFileSync(file, r.ots);
    Object.assign(rec, { status: r.status, attestations: r.attestations, updatedAt: now() });
    store.write('anchors', list);
    if (r.changed) audit.append('anchor.upgrade', { id: rec.id, status: rec.status });
    const { leaves, ...pub } = rec;
    res.json({ ...pub, leafCount: leaves.length });
  }));

  app.get('/api/audit', requireKey, (req, res) => res.json(audit.all()));

  app.get('/api/safe-mode', (req, res) => res.json(read('safeMode')));
  app.post('/api/safe-mode', requireKey, (req, res) => {
    const { operation, rule, lastReliableObservation, reviewAuthority } = req.body || {};
    if (!OPERATIONS.includes(operation)) return res.status(400).json({ error: `operation must be one of: ${OPERATIONS.join(', ')}` });
    if (!rule || !reviewAuthority) return res.status(400).json({ error: 'rule and reviewAuthority are required' });
    if (halted(operation)) return res.status(409).json({ error: 'already halted', safeMode: halted(operation) });
    res.status(201).json(engageSafeMode(operation, str(rule, 300), str(lastReliableObservation, 300) || null, str(reviewAuthority, 300), 'operator'));
  });
  app.post('/api/safe-mode/:operation/restart', requireKey, (req, res) => {
    const op = req.params.operation;
    const h = halted(op);
    if (!h) return res.status(409).json({ error: 'not halted' });
    const authorization = str(req.body && req.body.authorization, 500);
    if (!authorization) return res.status(400).json({ error: 'a recorded authorization is required to restart' });
    const fresh = integrityCheck();
    if (op === 'anchoring' && fresh.mismatched.length) return res.status(423).json({ error: 'recovery condition not met: integrity check still failing', mismatched: fresh.mismatched });
    const sm = read('safeMode'); delete sm[op]; store.write('safeMode', sm);
    const rec = { operation: op, haltedAt: h.engagedAt, rule: h.rule, restartedAt: now(), authorization, freshObservation: { integrityCheckedAt: now(), files: fresh.files, mismatched: fresh.mismatched.length } };
    audit.append('safe-mode.restart', rec);
    res.json(rec);
  });

  app.use((err, req, res, next) => {
    if (err instanceof multer.MulterError) return res.status(413).json({ error: err.message });
    console.error(err);
    res.status(502).json({ error: err.message || 'internal error' });
  });
  return app;
}
module.exports = { createApp, CATEGORIES };
