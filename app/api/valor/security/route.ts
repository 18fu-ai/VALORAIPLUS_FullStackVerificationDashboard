import { type NextRequest, NextResponse } from "next/server"

export const runtime = "edge"

interface SecurityData {
  alerts: Array<{
    id: string
    severity: "critical" | "high" | "medium" | "low"
    type: string
    message: string
    timestamp: string
    status: "active" | "resolved" | "investigating"
  }>
  forensics: {
    unauthorizedAccess: Array<{
      ip: string
      timestamp: string
      action: string
      blocked: boolean
    }>
  }
  systemStatus: {
    treasuryLocked: boolean
    kqrsActive: boolean
    quantumSealActive: boolean
  }
}

export async function GET(request: NextRequest) {
  try {
    console.log("[v0] Valor Ai+//e API: Security data requested")

    const securityData: SecurityData = {
      alerts: [
        {
          id: "SEC-2024-001",
          severity: "critical",
          type: "UNAUTHORIZED_TRANSACTION",
          message: "Unauthorized sale of $43,621.87 BTC detected and blocked",
          timestamp: "2025-01-15T14:32:00Z",
          status: "investigating",
        },
      ],
      forensics: {
        unauthorizedAccess: [
          {
            ip: "203.0.113.47",
            timestamp: "2025-01-15T14:32:00Z",
            action: "ATTEMPTED_SELL",
            blocked: true,
          },
        ],
      },
      systemStatus: {
        treasuryLocked: true,
        kqrsActive: true,
        quantumSealActive: true,
      },
    }

    return NextResponse.json({
      success: true,
      data: securityData,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("[v0] Valor Ai+//e API Error:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch security data" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    console.log("[v0] Valor Ai+//e API: Security action requested", body)

    if (!body.action) {
      return NextResponse.json({ success: false, error: "Missing required field: action" }, { status: 400 })
    }

    // Process security action (lock, unlock, report, investigate)
    return NextResponse.json({
      success: true,
      message: `Security action ${body.action} executed`,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("[v0] Valor Ai+//e API Error:", error)
    return NextResponse.json({ success: false, error: "Failed to process security action" }, { status: 500 })
  }
}
