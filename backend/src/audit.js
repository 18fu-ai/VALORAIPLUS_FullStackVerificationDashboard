'use strict';
// Blueprint: "Audit Logs Synthesis (Evidence Chain Preservation)".
// Append-only, hash-chained log. Each entry commits to the previous entry's hash,
// so any edit or deletion of history is detectable by /api/audit/verify.
const { sha256 } = require('./crypto');
const GENESIS = '0'.repeat(64);

function entryHash(e) {
  return sha256(JSON.stringify([e.seq, e.ts, e.action, e.data, e.prev]));
}

class AuditLog {
  constructor(store) { this.store = store; }
  all() { return this.store.read('audit', []); }
  append(action, data) {
    const log = this.all();
    const prev = log.length ? log[log.length - 1].hash : GENESIS;
    const e = { seq: log.length, ts: new Date().toISOString(), action, data, prev };
    e.hash = entryHash(e);
    log.push(e);
    this.store.write('audit', log);
    return e;
  }
  verify() {
    const log = this.all();
    let prev = GENESIS;
    for (const e of log) {
      if (e.prev !== prev || entryHash(e) !== e.hash) {
        return { ok: false, entries: log.length, brokenAt: e.seq };
      }
      prev = e.hash;
    }
    return { ok: true, entries: log.length, head: prev };
  }
}
module.exports = { AuditLog, entryHash, GENESIS };
