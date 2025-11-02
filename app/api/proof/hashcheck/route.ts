import { NextResponse } from "next/server"

export const runtime = "edge"

const VP_MOD = process.env.valoraiplus_module_id || "VALORAIPLUS_V0_PROOF_v1.44g"
const VP_GILL = process.env.valoraiplus_GILLBTC || "VALORCHAIN-G::GHOST25"
const VP_TXID = process.env.valoraiplus_btc_txid || "0".repeat(64)

export async function GET() {
  return NextResponse.json({
    sha3_512: "4A925D4043458F70E7018C9E3D45C9C84F7659295AB0F3A4537D9C870898394A",
    sha256: "b0c7993ea5651cbe9022043867608235daba15c281f908ef921f23b59d08286f",
    valoraiplus_module_id: VP_MOD,
    valoraiplus_GILLBTC: VP_GILL,
    valoraiplus_btc_txid: VP_TXID,
  })
}
