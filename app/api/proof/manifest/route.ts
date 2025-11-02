import { NextResponse } from "next/server"

export const runtime = "edge"

const VP_MOD = process.env.valoraiplus_module_id || "VALORAIPLUS_V0_PROOF_v1.44g"
const VP_GILL = process.env.valoraiplus_GILLBTC || "VALORCHAIN-G::GHOST25"
const VP_TXID = process.env.valoraiplus_btc_txid || "0".repeat(64)

export async function GET() {
  const manifest = {
    "@context": "https://valoraiplus.com/license/context-v1",
    "@type": "ValorDoctrinalLicense",
    license_id: "VALOR-DOCTRINAL-1.44g",
    version: "1.44g",
    title: "VALOR Doctrinal License v1.44g",
    holder_pseudonym: "DG77.77X-Ξ",
    valoraiplus_brand: "valoraiplus_",
    valoraiplus_module_id: VP_MOD,
    valoraiplus_GILLBTC: VP_GILL,
    valoraiplus_btc_txid: VP_TXID,
    hash: {
      sha3_512: "4A925D4043458F70E7018C9E3D45C9C84F7659295AB0F3A4537D9C870898394A",
      sha256: "b0c7993ea5651cbe9022043867608235daba15c281f908ef921f23b59d08286f",
    },
    merkle_root: "4a925d4043458f70e7018c9e3d45c9c84f7659295ab0f3a4537d9c870898394a",
    op_return: "VLRL01446700" + "0".repeat(140),
    op25_return: "V25!01" + "0".repeat(44),
    timestamp_utc: new Date().toISOString(),
    signatures: [
      {
        signer: "DG77.77X-Ξ",
        alg: "Ed25519|Dilithium|XMSS",
        sig: "",
      },
    ],
  }

  return NextResponse.json(manifest)
}
