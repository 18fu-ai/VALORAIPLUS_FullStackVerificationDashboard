'use strict';
// Minimal JSON-file persistence. Writes are atomic (write temp file, then rename).
const fs = require('fs');
const path = require('path');

class Store {
  constructor(dir) {
    this.dir = dir;
    this.filesDir = path.join(dir, 'files');
    this.otsDir = path.join(dir, 'ots');
    fs.mkdirSync(this.filesDir, { recursive: true });
    fs.mkdirSync(this.otsDir, { recursive: true });
  }
  _p(name) { return path.join(this.dir, name + '.json'); }
  read(name, fallback) {
    try { return JSON.parse(fs.readFileSync(this._p(name), 'utf8')); }
    catch (e) { if (e.code === 'ENOENT') return fallback; throw e; }
  }
  write(name, value) {
    const tmp = this._p(name) + '.tmp';
    fs.writeFileSync(tmp, JSON.stringify(value, null, 2));
    fs.renameSync(tmp, this._p(name));
  }
  writable() {
    try { const t = path.join(this.dir, '.probe'); fs.writeFileSync(t, 'ok'); fs.unlinkSync(t); return true; }
    catch { return false; }
  }
}
module.exports = { Store };
