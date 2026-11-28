'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { createApp } = require('../src/app');
const merkle = require('../src/merkle');
const C = require('../src/crypto');

const fakeAnchor = {
  stamp: async () => ({ ots: Buffer.from('ots'), status: 'pending', attestations: [{ type: 'pending', calendar: 'test' }] }),
  upgrade: async () => ({ changed: true, ots: Buffer.from('ots2'), status: 'bitcoin-confirmed', attestations: [{ type: 'bitcoin', height: 900000 }] }),
};
const SEED = 'ab'.repeat(32);

async function boot(extra = {}) {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'vb-'));
  const app = await createApp({ dataDir, apiKey: 'k', origins: 'https://site.example', anchor: fakeAnchor, signingSeed: SEED, ...extra });
  const server = await new Promise(r => { const s = app.listen(0, () => r(s)); });
  const base = `http://127.0.0.1:${server.address().port}`;
  const call = async (p, o = {}) => { const r = await fetch(base + p, o); let body; try { body = await r.json(); } catch { body = null; } return { status: r.status, body }; };
  return { base, dataDir, call, close: () => server.close() };
}
const form = (content, fields = {}) => {
  const f = new FormData();
  if (content != null) f.append('file', new Blob([content]), 'lease-notice.pdf');
  for (const [k, v] of Object.entries(fields)) f.append(k, v);
  return f;
};
const OP = { 'x-api-key': 'k' };
const json = (o, h = {}) => ({ method: 'POST', headers: { 'content-type': 'application/json', ...h }, body: JSON.stringify(o) });

test('merkle proofs verify for every leaf, odd counts included', () => {
  for (let n = 1; n <= 9; n++) {
    const leaves = Array.from({ length: n }, (_, i) => C.sha256(String(i)));
    const root = merkle.root(leaves);
    for (const l of leaves) assert.ok(merkle.verifyProof(l, merkle.proof(leaves, l), root));
    assert.ok(!merkle.verifyProof(C.sha256('x'), merkle.proof(leaves, leaves[0]), root));
  }
});

test('manifest is ML-DSA-44 signed and lists non-activated modules', async () => {
  const t = await boot();
  try {
    const { body } = await t.call('/api/manifest');
    const signer = await C.createSigner(t.dataDir, SEED);
    assert.ok(signer.verify(body.manifest, body.signature.value));
    body.manifest.policyVersion = 'tampered';
    assert.ok(!signer.verify(body.manifest, body.signature.value));
    const tnap = body.manifest.modules.find(m => m.module === 'TNAP Treasury Executor');
    assert.strictEqual(tnap.status, 'not-activated');
    assert.strictEqual((await t.call('/api/manifest/history')).body.length, 1);
  } finally { t.close(); }
});

test('intake, private receipts, confidentiality, anchoring, corrections, review', async () => {
  const t = await boot();
  try {
    let r = await t.call('/api/evidence', { method: 'POST', body: form('v1', { category: 'document' }) });
    assert.strictEqual(r.status, 401);
    r = await t.call('/api/evidence', { method: 'POST', headers: OP, body: form('v1', { category: 'document', description: 'Case 123 notice', assertedDate: '2026-04-01' }) });
    assert.strictEqual(r.status, 201);
    const token = r.body.receiptToken, id = r.body.receipt.receiptId;
    assert.ok(token && r.body.receipt.sha3_512.length === 128);
    assert.strictEqual(r.body.receipt.assertedDate, '2026-04-01');
    assert.notStrictEqual(r.body.receipt.receivedAt, '2026-04-01');
    const signer = await C.createSigner(t.dataDir, SEED);
    assert.ok(signer.verify(r.body.receipt, r.body.signature.value));

    // confidentiality: public endpoints do not reveal filenames, descriptions or leaves
    assert.strictEqual((await t.call('/api/evidence')).status, 401);
    assert.strictEqual((await t.call('/api/audit')).status, 401);
    const pubV = await t.call('/api/verify', { method: 'POST', body: form('v1') });
    assert.strictEqual(pubV.body.registered, true);
    const pubText = JSON.stringify(pubV.body) + JSON.stringify((await t.call('/api/status')).body);
    assert.ok(!pubText.includes('lease-notice') && !pubText.includes('Case 123'));

    // receipt retrieval: token works, wrong token fails
    assert.strictEqual((await t.call(`/api/receipts/${id}`, { headers: { 'x-receipt-token': 'nope' } })).status, 401);
    r = await t.call(`/api/receipts/${id}`, { headers: { 'x-receipt-token': token } });
    assert.strictEqual(r.body.anchoring[0].status, 'not-yet-submitted');

    // anchor, then receipt carries inclusion proof
    r = await t.call('/api/anchors', { method: 'POST', headers: OP });
    assert.strictEqual(r.status, 201); assert.ok(!('leaves' in r.body));
    const aid = r.body.id;
    await t.call(`/api/anchors/${aid}/upgrade`, { method: 'POST', headers: OP });
    r = await t.call(`/api/receipts/${id}`, { headers: { 'x-receipt-token': token } });
    const a = r.body.anchoring[0];
    assert.strictEqual(a.status, 'bitcoin-confirmed'); assert.strictEqual(a.bitcoinBlock, 900000);
    assert.ok(merkle.verifyProof(r.body.receipt.sha256, a.inclusionProof, a.root));

    // custody event by operator
    await t.call(`/api/receipts/${id}/custody`, json({ event: 'exported-to-binder', note: 'Tab N' }, OP));
    // participant corrected version + custody challenge
    r = await t.call(`/api/receipts/${id}/corrections`, { method: 'POST', headers: { 'x-receipt-token': token }, body: form('v2', { reason: 'page 2 was missing' }) });
    assert.strictEqual(r.status, 201); assert.strictEqual(r.body.type, 'corrected-version');
    const newId = r.body.newReceiptId;
    r = await t.call(`/api/receipts/${newId}`, { headers: { 'x-receipt-token': token } });
    assert.strictEqual(r.body.receipt.version, 2); assert.strictEqual(r.body.receipt.supersedes, id);
    r = await t.call(`/api/receipts/${id}/corrections`, { method: 'POST', headers: { 'x-receipt-token': token }, body: form(null, { reason: 'export date wrong', custodyEntryIndex: '1' }) });
    assert.strictEqual(r.body.type, 'custody-challenge');
    const cid = r.body.correctionId;
    r = await t.call(`/api/receipts/${id}/review`, json({ reason: 'please have a person check this' }, { 'x-receipt-token': token }));
    assert.strictEqual(r.status, 201);
    r = await t.call(`/api/corrections/${cid}/disposition`, json({ disposition: 'accepted', note: 'fixed' }, OP));
    assert.strictEqual(r.body.disposition, 'accepted');
    r = await t.call(`/api/receipts/${id}`, { headers: { 'x-receipt-token': token } });
    assert.deepStrictEqual(r.body.supersededBy, [newId]);
    assert.strictEqual(r.body.corrections.length, 2); assert.strictEqual(r.body.reviews.length, 1);
    assert.strictEqual(r.body.custody.length, 2);
    assert.ok((await t.call('/api/audit/verify')).body.ok);
  } finally { t.close(); }
});

test('safe mode: manual halt, auto-halt on tamper, receipts stay available, recorded restart', async () => {
  const t = await boot();
  try {
    let r = await t.call('/api/evidence', { method: 'POST', headers: OP, body: form('x', { category: 'communication' }) });
    const token = r.body.receiptToken, id = r.body.receipt.receiptId, sha = r.body.receipt.sha256;
    r = await t.call('/api/safe-mode', json({ operation: 'registration', rule: 'manual test', reviewAuthority: 'operator' }, OP));
    assert.strictEqual(r.status, 201);
    r = await t.call('/api/evidence', { method: 'POST', headers: OP, body: form('y', { category: 'document' }) });
    assert.strictEqual(r.status, 423);
    assert.strictEqual((await t.call(`/api/receipts/${id}`, { headers: { 'x-receipt-token': token } })).status, 200);
    assert.strictEqual((await t.call('/api/safe-mode/registration/restart', json({}, OP))).status, 400);
    assert.strictEqual((await t.call('/api/safe-mode/registration/restart', json({ authorization: 'reviewed by DG' }, OP))).status, 200);

    // tamper -> status auto-halts anchoring
    const orig = fs.readFileSync(path.join(t.dataDir, 'files', sha));
    fs.writeFileSync(path.join(t.dataDir, 'files', sha), 'tampered');
    const s = (await t.call('/api/status')).body;
    const st = Object.fromEntries(s.components.map(c => [c.name, c.status]));
    assert.strictEqual(st['Immutable Evidence Logs'], 'integrity-failure');
    assert.strictEqual(st['Circuit Breaker / Safe Mode'], 'halted: anchoring');
    assert.strictEqual((await t.call('/api/anchors', { method: 'POST', headers: OP })).status, 423);
    assert.strictEqual((await t.call('/api/safe-mode/anchoring/restart', json({ authorization: 'x' }, OP))).status, 423);
    fs.writeFileSync(path.join(t.dataDir, 'files', sha), orig);
    assert.strictEqual((await t.call('/api/safe-mode/anchoring/restart', json({ authorization: 'restored original' }, OP))).status, 200);
    assert.strictEqual((await t.call('/api/anchors', { method: 'POST', headers: OP })).status, 201);

    // audit tamper detected
    const log = JSON.parse(fs.readFileSync(path.join(t.dataDir, 'audit.json')));
    log[1].data.sha256 = '0'.repeat(64);
    fs.writeFileSync(path.join(t.dataDir, 'audit.json'), JSON.stringify(log));
    assert.strictEqual((await t.call('/api/audit/verify')).body.ok, false);
  } finally { t.close(); }
});

test('failed anchor is recorded as failed', async () => {
  const t = await boot({ anchor: { stamp: async () => { throw new Error('calendars unreachable'); } } });
  try {
    await t.call('/api/evidence', { method: 'POST', headers: OP, body: form('z', { category: 'document' }) });
    const r = await t.call('/api/anchors', { method: 'POST', headers: OP });
    assert.strictEqual(r.status, 502); assert.strictEqual(r.body.status, 'failed');
  } finally { t.close(); }
});

test('fails closed without API_KEY; CORS only for allowed origins', async () => {
  const t = await boot({ apiKey: '' });
  try {
    assert.strictEqual((await t.call('/api/anchors', { method: 'POST' })).status, 503);
    const ok = await fetch(`${t.base}/health`, { headers: { Origin: 'https://site.example' } });
    assert.strictEqual(ok.headers.get('access-control-allow-origin'), 'https://site.example');
    const bad = await fetch(`${t.base}/health`, { headers: { Origin: 'https://evil.example' } });
    assert.strictEqual(bad.headers.get('access-control-allow-origin'), null);
  } finally { t.close(); }
});
