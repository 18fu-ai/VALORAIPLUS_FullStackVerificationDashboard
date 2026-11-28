'use strict';
// Blueprint: "Merkle-rooted Blockchain Anchor".
// Binary SHA-256 Merkle tree over evidence hashes, sorted for determinism.
// An odd node at any level is carried up unchanged (no duplication).
const { sha256 } = require('./crypto');
const pair = (a, b) => sha256(Buffer.concat([Buffer.from(a, 'hex'), Buffer.from(b, 'hex')]));

function levels(leaves) {
  if (!leaves.length) return [];
  const out = [leaves.slice()];
  while (out[out.length - 1].length > 1) {
    const cur = out[out.length - 1], next = [];
    for (let i = 0; i < cur.length; i += 2) next.push(i + 1 < cur.length ? pair(cur[i], cur[i + 1]) : cur[i]);
    out.push(next);
  }
  return out;
}
function root(leaves) { const l = levels([...leaves].sort()); return l.length ? l[l.length - 1][0] : null; }

function proof(leaves, leaf) {
  const sorted = [...leaves].sort();
  let idx = sorted.indexOf(leaf);
  if (idx < 0) return null;
  const path = [];
  for (const lvl of levels(sorted).slice(0, -1)) {
    const sib = idx ^ 1;
    if (sib < lvl.length) path.push({ position: sib < idx ? 'left' : 'right', hash: lvl[sib] });
    idx = Math.floor(idx / 2);
  }
  return path;
}
function verifyProof(leaf, path, expectedRoot) {
  let h = leaf;
  for (const s of path) h = s.position === 'left' ? pair(s.hash, h) : pair(h, s.hash);
  return h === expectedRoot;
}
module.exports = { root, proof, verifyProof };
