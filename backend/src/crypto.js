'use strict';
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const sha256 = (buf) => crypto.createHash('sha256').update(buf).digest('hex');
const sha3_512 = (buf) => crypto.createHash('sha3-512').update(buf).digest('hex');
const isHex64 = (s) => typeof s === 'string' && /^[0-9a-f]{64}$/.test(s);
const randomToken = () => crypto.randomBytes(24).toString('base64url');
const safeEqual = (a, b) => {
  const x = Buffer.from(String(a)), y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
};

// Deterministic JSON (sorted keys) so signatures are reproducible by any verifier.
function canonical(v) {
  if (Array.isArray(v)) return `[${v.map(canonical).join(',')}]`;
  if (v && typeof v === 'object') return `{${Object.keys(v).sort().filter(k => v[k] !== undefined).map(k => `${JSON.stringify(k)}:${canonical(v[k])}`).join(',')}}`;
  return JSON.stringify(v);
}

// Codex Part I/II: post-quantum signatures. ML-DSA-44 (FIPS 204; standardized Dilithium2).
// Key is derived from SIGNING_SEED (64 hex chars) or a seed generated once and kept in DATA_DIR.
let mlDsa;
async function createSigner(dataDir, seedHex) {
  mlDsa = mlDsa || (await import('@noble/post-quantum/ml-dsa.js')).ml_dsa44;
  let seed;
  if (seedHex) {
    if (!/^[0-9a-f]{64}$/i.test(seedHex)) throw new Error('SIGNING_SEED must be 64 hex characters');
    seed = Buffer.from(seedHex, 'hex');
  } else {
    const f = path.join(dataDir, 'signing-seed');
    if (fs.existsSync(f)) seed = Buffer.from(fs.readFileSync(f, 'utf8').trim(), 'hex');
    else { seed = crypto.randomBytes(32); fs.writeFileSync(f, seed.toString('hex'), { mode: 0o600 }); }
  }
  const { publicKey, secretKey } = mlDsa.keygen(seed);
  const pub = Buffer.from(publicKey);
  const keyId = sha256(pub).slice(0, 16);
  return {
    algorithm: 'ML-DSA-44',
    keyId,
    publicKey: pub.toString('base64'),
    sign(obj) {
      const msg = Buffer.from(canonical(obj));
      return { algorithm: 'ML-DSA-44', keyId, signedFields: 'canonical JSON of payload', value: Buffer.from(mlDsa.sign(msg, secretKey)).toString('base64') };
    },
    verify(obj, sigB64) { return mlDsa.verify(Buffer.from(sigB64, 'base64'), Buffer.from(canonical(obj)), publicKey); },
  };
}
module.exports = { sha256, sha3_512, isHex64, randomToken, safeEqual, canonical, createSigner };
