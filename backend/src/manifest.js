'use strict';
// Codex Part III, Articles I, II and V: versioned module manifest and activation record.
const pkg = require('../package.json');
const POLICY_VERSION = '2026.11-partIII-r1';

const MODULES = [
  { module: 'Saint-Paul Genesis Node', status: 'active', operator: 'That’s Edutainment, LLC',
    permittedActions: ['publish module manifest', 'publish policy versions', 'publish evidence-root history'],
    limit: 'Attests only to records it received. It makes no finding about the truth of their contents.' },
  { module: 'Evidence Registry', status: 'active', operator: 'That’s Edutainment, LLC',
    permittedActions: ['issue private receipts', 'record custody events', 'link corrections', 'assemble Merkle commitments for anchoring'],
    limit: 'Public outputs exclude source files, filenames, descriptions, participant identifiers and case metadata.' },
  { module: 'Participant Access and Review', status: 'active', operator: 'That’s Edutainment, LLC',
    permittedActions: ['receipt retrieval by receipt token', 'correction requests', 'challenges to custody entries', 'requests for human review'],
    limit: 'No token purchase and no public disclosure required.' },
  { module: 'Circuit Breaker Controller', status: 'active (evidence operations only)', operator: 'That’s Edutainment, LLC',
    permittedActions: ['halt registration or anchoring on a recorded rule', 'auto-halt anchoring on evidence integrity mismatch'],
    limit: 'Halts only the affected operation. Receipt retrieval stays available during any halt.' },
  { module: 'Oracle Monitor', status: 'not-activated', reason: 'No adopted observation sources or freshness rules. No activation record (Article V).' },
  { module: 'TNAP Treasury Executor', status: 'not-activated', reason: 'No adopted definition of protocol revenue, no treasury, and no approved execution limits (Article V). This release holds no assets.' },
  { module: 'Macro Governor', status: 'not-activated', reason: 'Depends on an activated treasury.' },
  { module: 'DAO Governance Registry', status: 'not-activated', reason: 'No adopted voting body or ratification procedure.' },
];

function buildManifest(signer) {
  return {
    node: 'Saint-Paul Genesis Node',
    policyVersion: POLICY_VERSION,
    modules: MODULES,
    activationRecord: {
      release: { name: pkg.name, version: pkg.version, commit: process.env.RENDER_GIT_COMMIT || process.env.GIT_COMMIT || null },
      algorithms: [
        { use: 'Evidence digest (primary, Merkle leaves, Bitcoin anchoring)', algorithm: 'SHA-256 (FIPS 180-4)' },
        { use: 'Evidence digest (secondary, recorded on every receipt)', algorithm: 'SHA3-512 (FIPS 202)' },
        { use: 'Receipt and manifest signatures', algorithm: 'ML-DSA-44 (FIPS 204)', implementation: '@noble/post-quantum', publicKeyId: signer.keyId, publicKey: signer.publicKey },
        { use: 'Merkle tree', algorithm: 'Binary SHA-256 over sorted leaves; parent = SHA-256(left||right); odd node carried up unchanged' },
        { use: 'Time anchoring', algorithm: 'OpenTimestamps to Bitcoin (verifiable with the official `ots verify` client)' },
      ],
      limitations: [
        'Transport security (TLS) is provided by the hosting platform and is classical unless the host and browser negotiate a hybrid ML-KEM key exchange. ML-KEM is not implemented in this application.',
        'Bitcoin anchoring relies on SHA-256 and proof-of-work. It does not depend on ECDSA, but it is not itself a post-quantum signature system.',
        'Software alone does not establish HIPAA, FERPA or ADA compliance. Those require an organizational compliance program.',
      ],
      verification: 'npm test (registry, receipts, corrections, safe mode, Merkle proofs, signatures, tamper detection).',
      recoveryProcedure: 'Halted operations restart only through POST /api/safe-mode/:operation/restart with a recorded authorization. Anchoring restart also requires a fresh integrity check that passes.',
    },
  };
}
module.exports = { buildManifest, POLICY_VERSION };
