'use strict';
// Blueprint: "IPFS Pinning". Optional. Uses Pinata only when PINATA_JWT is set;
// otherwise the component reports "not-configured" instead of pretending.
async function pin(buffer, name, jwt) {
  const form = new FormData();
  form.append('file', new Blob([buffer]), name);
  const r = await fetch('https://api.pinata.cloud/pinning/pinFileToIPFS', {
    method: 'POST', headers: { Authorization: `Bearer ${jwt}` }, body: form,
  });
  if (!r.ok) throw new Error(`Pinata ${r.status}: ${await r.text()}`);
  return (await r.json()).IpfsHash;
}
module.exports = { pin };
