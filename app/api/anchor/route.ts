import { type NextRequest, NextResponse } from "next/server"

export const runtime = "edge"

interface AnchorPayload {
  timestamp: string
  valoraiplus_module_id: string
  valoraiplus_btc_txid: string
  merkle_root: string
  gillson_root_signature: string
  entropy: string
  digest: string
}

// In-memory storage for anchor broadcasts (in production, use a database)
const broadcasts: AnchorPayload[] = []

export async function POST(request: NextRequest) {
  try {
    const payload: AnchorPayload = await request.json()

    console.log("[ValorAiScraper++] Anchor broadcast received:", {
      module_id: payload.valoraiplus_module_id,
      digest: payload.digest.slice(0, 16) + "…",
      timestamp: payload.timestamp,
    })

    // Store the broadcast
    broadcasts.push(payload)

    // Keep only last 100 broadcasts
    if (broadcasts.length > 100) {
      broadcasts.shift()
    }

    return NextResponse.json({
      success: true,
      message: "Anchor broadcast received",
      digest: payload.digest.slice(0, 16) + "…",
      total_broadcasts: broadcasts.length,
    })
  } catch (error) {
    console.error("[ValorAiScraper++] Anchor broadcast error:", error)
    return NextResponse.json({ success: false, error: "Invalid payload" }, { status: 400 })
  }
}

export async function GET() {
  return NextResponse.json({
    success: true,
    total_broadcasts: broadcasts.length,
    recent_broadcasts: broadcasts.slice(-10).reverse(),
  })
}
