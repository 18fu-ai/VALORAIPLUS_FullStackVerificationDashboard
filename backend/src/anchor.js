'use strict';
// Blueprint: "Merkle Root Anchor (BITCOIN CORE)" / "OpenTimestamps Verifiable Evidence".
// Submits a Merkle root to public OpenTimestamps calendars. A stamp starts "pending";
// it only becomes "bitcoin-confirmed" once a calendar has committed it into a real
// Bitcoin block (usually a few hours) and upgrade() finds that attestation.
const OTS = require('opentimestamps');

function attestations(detached) {
  const out = [];
  for (const [, att] of detached.timestamp.allAttestations()) {
    if (att instanceof OTS.Notary.BitcoinBlockHeaderAttestation) out.push({ type: 'bitcoin', height: att.height });
    else if (att instanceof OTS.Notary.PendingAttestation) out.push({ type: 'pending', calendar: att.uri });
  }
  return out;
}
function statusOf(atts) { return atts.some(a => a.type === 'bitcoin') ? 'bitcoin-confirmed' : 'pending'; }

async function stamp(rootHex) {
  const d = OTS.DetachedTimestampFile.fromHash(new OTS.Ops.OpSHA256(), Buffer.from(rootHex, 'hex'));
  await OTS.stamp(d);
  const atts = attestations(d);
  return { ots: Buffer.from(d.serializeToBytes()), attestations: atts, status: statusOf(atts) };
}
async function upgrade(otsBuf) {
  const d = OTS.DetachedTimestampFile.deserialize(otsBuf);
  const changed = await OTS.upgrade(d);
  const atts = attestations(d);
  return { changed, ots: Buffer.from(d.serializeToBytes()), attestations: atts, status: statusOf(atts) };
}
module.exports = { stamp, upgrade };
