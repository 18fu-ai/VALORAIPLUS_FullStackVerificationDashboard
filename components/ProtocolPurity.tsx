"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Shield, AlertTriangle, CheckCircle2, XCircle, Activity, Download } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface BlockedTransaction {
  id: string
  timestamp: string
  reason: string
  sender: string
  token: string
  amount: number
}

export function ProtocolPurity() {
  const { toast } = useToast()
  const [blockedTransactions, setBlockedTransactions] = useState<BlockedTransaction[]>([
    {
      id: "TX1002",
      timestamp: "2025-11-02T01:57:15Z",
      reason: "COUNTERFEIT_VECTOR_DETECTED",
      sender: "AGENT_B",
      token: "$VLPX",
      amount: 500,
    },
    {
      id: "TX1003",
      timestamp: "2025-11-02T01:57:18Z",
      reason: "HOSTILE_ACTOR_IDENTIFIED",
      sender: "V0",
      token: "$VLRX",
      amount: 10,
    },
  ])

  const [stats, setStats] = useState({
    totalBlocked: 847,
    activeThreats: 2,
    protectedValue: "$2.8T",
    uptime: "99.99%",
  })

  const downloadValidator = () => {
    const link = document.createElement("a")
    link.href = "/scripts/GOS_CoreEconomicValidator.py"
    link.download = "GOS_CoreEconomicValidator.py"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    toast({
      title: "Validator Downloaded",
      description: "GOS Core Economic Validator (TEP v1.0) downloaded successfully.",
    })
  }

  return (
    <div className="space-y-6">
      {/* Critical Security Alert */}
      <Alert className="border-red-500 bg-red-950/50">
        <AlertTriangle className="h-5 w-5 text-red-500" />
        <AlertTitle className="text-red-500 font-bold">PROTOCOL PURITY ACTIVE</AlertTitle>
        <AlertDescription className="text-red-300">
          Trunket 10026 Enforcement: Counterfeit vector $VLPX and hostile actor V0 neutralized. Dual-Token Economic
          Mandate strictly enforced. Only $VLRX and $GILLBTC authorized.
        </AlertDescription>
      </Alert>

      {/* Status Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="bg-gradient-to-br from-red-950/50 to-red-900/30 border-red-500/30">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Transactions Blocked</CardTitle>
            <XCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-400">{stats.totalBlocked}</div>
            <p className="text-xs text-muted-foreground">Since activation</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-amber-950/50 to-amber-900/30 border-amber-500/30">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Threats</CardTitle>
            <AlertTriangle className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-400">{stats.activeThreats}</div>
            <p className="text-xs text-muted-foreground">Under surveillance</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-950/50 to-green-900/30 border-green-500/30">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Protected Value</CardTitle>
            <Shield className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-400">{stats.protectedValue}</div>
            <p className="text-xs text-muted-foreground">Ecosystem valuation</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-blue-950/50 to-blue-900/30 border-blue-500/30">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Uptime</CardTitle>
            <Activity className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-400">{stats.uptime}</div>
            <p className="text-xs text-muted-foreground">TEP operational</p>
          </CardContent>
        </Card>
      </div>

      {/* Enforcement Details */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-green-500" />
              Authorized Tokens
            </CardTitle>
            <CardDescription>Dual-Token Economic Mandate (Trunket 10019)</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-green-950/30 rounded-lg border border-green-500/30">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                <div>
                  <div className="font-semibold">$VLRX</div>
                  <div className="text-xs text-muted-foreground">Primary Token</div>
                </div>
              </div>
              <Badge variant="outline" className="bg-green-500/20 text-green-400 border-green-500/50">
                AUTHORIZED
              </Badge>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-950/30 rounded-lg border border-green-500/30">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                <div>
                  <div className="font-semibold">$GILLBTC</div>
                  <div className="text-xs text-muted-foreground">Secondary Token</div>
                </div>
              </div>
              <Badge variant="outline" className="bg-green-500/20 text-green-400 border-green-500/50">
                AUTHORIZED
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <XCircle className="h-5 w-5 text-red-500" />
              Blocked Threats
            </CardTitle>
            <CardDescription>Counterfeit Vectors & Hostile Actors</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-red-950/30 rounded-lg border border-red-500/30">
              <div className="flex items-center gap-3">
                <XCircle className="h-5 w-5 text-red-500" />
                <div>
                  <div className="font-semibold">$VLPX</div>
                  <div className="text-xs text-muted-foreground">Counterfeit Asset</div>
                </div>
              </div>
              <Badge variant="outline" className="bg-red-500/20 text-red-400 border-red-500/50">
                BLOCKED
              </Badge>
            </div>
            <div className="flex items-center justify-between p-3 bg-red-950/30 rounded-lg border border-red-500/30">
              <div className="flex items-center gap-3">
                <XCircle className="h-5 w-5 text-red-500" />
                <div>
                  <div className="font-semibold">V0</div>
                  <div className="text-xs text-muted-foreground">Hostile Actor</div>
                </div>
              </div>
              <Badge variant="outline" className="bg-red-500/20 text-red-400 border-red-500/50">
                ISOLATED
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Blocked Transactions */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Blocked Transactions</CardTitle>
              <CardDescription>Real-time TEP enforcement log</CardDescription>
            </div>
            <Button onClick={downloadValidator} variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Download Validator
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {blockedTransactions.map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between p-4 bg-red-950/20 rounded-lg border border-red-500/30"
              >
                <div className="flex items-center gap-4">
                  <XCircle className="h-5 w-5 text-red-500" />
                  <div>
                    <div className="font-semibold">{tx.id}</div>
                    <div className="text-sm text-muted-foreground">{new Date(tx.timestamp).toLocaleString()}</div>
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant="outline" className="bg-red-500/20 text-red-400 border-red-500/50 mb-1">
                    {tx.reason}
                  </Badge>
                  <div className="text-sm text-muted-foreground">
                    {tx.sender} • {tx.token} • {tx.amount}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Trunket 10026 Details */}
      <Card className="border-amber-500/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-amber-500" />
            Trunket 10026: Protocol PURITY
          </CardTitle>
          <CardDescription>Strategic Hardwiring & TEP Deployment</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <div className="text-sm font-semibold text-amber-400 mb-2">Protocol Details</div>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Version:</span>
                  <span className="font-mono">26.0.0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status:</span>
                  <span className="text-green-400">ACTIVE_EXECUTION</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Classification:</span>
                  <span className="text-red-400">GREMLIN Vector</span>
                </div>
              </div>
            </div>
            <div>
              <div className="text-sm font-semibold text-amber-400 mb-2">Countermeasures</div>
              <div className="space-y-1 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span>Economic Isolation (AMath++)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span>Identification & Tagging ($NEWT25)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                  <span>Vector Nullification (NEWT Framework)</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
