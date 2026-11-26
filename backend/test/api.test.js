'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { createApp } = require('../src/app');
const merkle = require('../src/merkle');
const { sha256 } = require('../src/crypto');

const fakeAnchor = {
  stamp: async () => ({ ots: Buffer.from('ots'), status: 'pending', attestations: [{ type: 'pending', calendar: 'test' }] }),
  upgrade: async () => ({ changed: true, ots: Buffer.from('ots2'), status: 'bitcoin-confirmed', attestations: [{ type: 'bitcoin', height: 1 }] }),
};

async function boot(extra = {}) {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'vb-'));
  const app = createApp({ dataDir, apiKey: 'k', origins: 'https://site.example', anchor: fakeAnchor, ...extra });
  const server = await new Promise(r => { const s = app.listen(0, () => r(s)); });
  const base = `http://127.0.0.1:${server.address().port}`;
  return { base, dataDir, close: () => server.close() };
}
const fileForm = (content, fields = {}) => {
  const f = new FormData();
  f.append('file', new Blob([content]), 'a.txt');
  for (const [k, v] of Object.entries(fields)) f.append(k, v);
  return f;
};

test('merkle proofs verify for every leaf, odd counts included', () => {
  for (let n = 1; n <= 9; n++) {
    const leaves = Array.from({ length: n }, (_, i) => sha256(String(i)));
    const root = merkle.root(leaves);
    for (const l of leaves) assert.ok(merkle.verifyProof(l, merkle.proof(leaves, l), root));
    assert.ok(!merkle.verifyProof(sha256('x'), merkle.proof(leaves, leaves[0]), root));
  }
});

test('end-to-end: register, verify, anchor, audit, tamper detection', async () => {
  const t = await boot();
  try {
    assert.strictEqual((await fetch(`${t.base}/health`)).status, 200);
    const m = await (await fetch(`${t.base}/api/metrics`)).json();
    assert.ok(m.rssMB > 0 && m.evidenceCount === 0);
    // writes need the key
    let r = await fetch(`${t.base}/api/evidence`, { method: 'POST', body: fileForm('hello', { category: 'document' }) });
    assert.strictEqual(r.status, 401);
    r = await fetch(`${t.base}/api/evidence`, { method: 'POST', headers: { 'x-api-key': 'k' }, body: fileForm('hello', { category: 'nope' }) });
    assert.strictEqual(r.status, 400);
    r = await fetch(`${t.base}/api/evidence`, { method: 'POST', headers: { 'x-api-key': 'k' }, body: fileForm('hello', { category: 'document' }) });
    assert.strictEqual(r.status, 201);
    const { record } = await r.json();
    assert.strictEqual(record.sha256, sha256('hello'));
    // duplicate
    r = await fetch(`${t.base}/api/evidence`, { method: 'POST', headers: { 'x-api-key': 'k' }, body: fileForm('hello', { category: 'document' }) });
    assert.strictEqual((await r.json()).duplicate, true);
    // public verify
    r = await fetch(`${t.base}/api/verify`, { method: 'POST', body: fileForm('hello') });
    assert.strictEqual((await r.json()).registered, true);
    r = await fetch(`${t.base}/api/verify`, { method: 'POST', body: fileForm('hellO') });
    assert.strictEqual((await r.json()).registered, false);
    // proof
    const p = await (await fetch(`${t.base}/api/evidence/${record.sha256}`)).json();
    assert.ok(merkle.verifyProof(record.sha256, p.proof, p.merkleRoot));
    // anchor + upgrade
    r = await fetch(`${t.base}/api/anchors`, { method: 'POST', headers: { 'x-api-key': 'k' } });
    const a = await r.json();
    assert.strictEqual(a.status, 'pending');
    r = await fetch(`${t.base}/api/anchors/${a.id}/upgrade`, { method: 'POST', headers: { 'x-api-key': 'k' } });
    assert.strictEqual((await r.json()).status, 'bitcoin-confirmed');
    // status all real
    let s = await (await fetch(`${t.base}/api/status`)).json();
    const byName = Object.fromEntries(s.components.map(c => [c.name, c.status]));
    assert.strictEqual(byName['Immutable Evidence Logs'], 'ok');
    assert.strictEqual(byName['Audit Logs Synthesis (hash chain)'], 'ok');
    assert.strictEqual(byName['Bitcoin Anchor (OpenTimestamps)'], 'bitcoin-confirmed');
    assert.strictEqual(byName['IPFS Pinning'], 'not-configured');
    // tamper with stored file -> integrity failure
    fs.writeFileSync(path.join(t.dataDir, 'files', record.sha256), 'tampered');
    // tamper with audit log -> chain broken
    const log = JSON.parse(fs.readFileSync(path.join(t.dataDir, 'audit.json')));
    log[0].data.filename = 'edited.txt';
    fs.writeFileSync(path.join(t.dataDir, 'audit.json'), JSON.stringify(log));
    s = await (await fetch(`${t.base}/api/status`)).json();
    const after = Object.fromEntries(s.components.map(c => [c.name, c.status]));
    assert.strictEqual(after['Immutable Evidence Logs'], 'integrity-failure');
    assert.strictEqual(after['Audit Logs Synthesis (hash chain)'], 'broken');
  } finally { t.close(); }
});

test('fails closed without API_KEY; CORS only for allowed origins', async () => {
  const t = await boot({ apiKey: '' });
  try {
    const r = await fetch(`${t.base}/api/anchors`, { method: 'POST' });
    assert.strictEqual(r.status, 503);
    const ok = await fetch(`${t.base}/health`, { headers: { Origin: 'https://site.example' } });
    assert.strictEqual(ok.headers.get('access-control-allow-origin'), 'https://site.example');
    const bad = await fetch(`${t.base}/health`, { headers: { Origin: 'https://evil.example' } });
    assert.strictEqual(bad.headers.get('access-control-allow-origin'), null);
  } finally { t.close(); }
});
