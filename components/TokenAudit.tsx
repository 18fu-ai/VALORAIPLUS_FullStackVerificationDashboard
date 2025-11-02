"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Shield, CheckCircle, FileText, Database, Eye, Activity, Zap, BarChart3 } from "lucide-react"
import { ChartContainer } from "@/components/ui/chart"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts"

const auditMetrics = {
  totalTokens: 25,
  verifiedTokens: 25,
  totalTransactions: 15847,
  verifiedTransactions: 15846,
  failedTransactions: 1,
  complianceScore: 99.99,
  securityLevel: "QUANTUM_SAFE",
  lastAudit: "2 minutes ago",
}

const tokenAuditData = [
  {
    symbol: "ETH",
    name: "Ethereum",
    status: "verified",
    transactions: 4521,
    verified: 4521,
    failed: 0,
    compliance: 100,
    kqrsScore: 98.7,
  },
  {
    symbol: "BTC",
    name: "Bitcoin",
    status: "verified",
    transactions: 3847,
    verified: 3846,
    failed: 1,
    compliance: 99.97,
    kqrsScore: 97.3,
  },
  {
    symbol: "USDC",
    name: "USD Coin",
    status: "verified",
    transactions: 2156,
    verified: 2156,
    failed: 0,
    compliance: 100,
    kqrsScore: 99.9,
  },
  {
    symbol: "VALOR",
    name: "Valor Token",
    status: "verified",
    transactions: 1923,
    verified: 1923,
    failed: 0,
    compliance: 100,
    kqrsScore: 99.2,
  },
  {
    symbol: "SOL",
    name: "Solana",
    status: "verified",
    transactions: 1456,
    verified: 1456,
    failed: 0,
    compliance: 100,
    kqrsScore: 98.1,
  },
  {
    symbol: "MATIC",
    name: "Polygon",
    status: "verified",
    transactions: 987,
    verified: 987,
    failed: 0,
    compliance: 100,
    kqrsScore: 97.8,
  },
  {
    symbol: "AVAX",
    name: "Avalanche",
    status: "verified",
    transactions: 654,
    verified: 654,
    failed: 0,
    compliance: 100,
    kqrsScore: 98.5,
  },
  {
    symbol: "LINK",
    name: "Chainlink",
    status: "verified",
    transactions: 303,
    verified: 303,
    failed: 0,
    compliance: 100,
    kqrsScore: 99.1,
  },
]

// Generate compliance history data
const complianceHistory = Array.from({ length: 24 }, (_, i) => ({
  time: `${23 - i}h`,
  score: 99.5 + Math.random() * 0.5,
}))

export default function TokenAudit() {
  return (
    <div className="space-y-6">
      {/* Audit Overview */}
      <Card className="border-primary/20 bg-gradient-to-br from-emerald-950/30 via-card to-card/50 valor-neural-shadow">
        <CardHeader>
          <CardTitle className="text-2xl font-bold valor-fractal-text flex items-center gap-3">
            <Shield className="h-8 w-8 valor-hologram text-emerald-400" />
            Full Token Audit - Valor AI System
            <Badge className="bg-green-500/20 text-green-400 border-green-500/30 ml-auto">
              <CheckCircle className="h-3 w-3 mr-1" />
              {auditMetrics.complianceScore}% COMPLIANT
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Database className="h-4 w-4" />
                Total Tokens
              </div>
              <div className="text-3xl font-bold valor-text-glow text-blue-400">{auditMetrics.totalTokens}</div>
              <div className="text-sm text-green-400">
                {auditMetrics.verifiedTokens}/{auditMetrics.totalTokens} Verified
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Activity className="h-4 w-4" />
                Total Transactions
              </div>
              <div className="text-3xl font-bold text-purple-400">
                {auditMetrics.totalTransactions.toLocaleString()}
              </div>
              <div className="text-sm text-green-400">
                {auditMetrics.verifiedTransactions.toLocaleString()} Verified
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="h-4 w-4" />
                Security Level
              </div>
              <div className="text-2xl font-bold text-emerald-400">{auditMetrics.securityLevel}</div>
              <div className="text-sm text-muted-foreground">Post-Quantum Ready</div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Eye className="h-4 w-4" />
                Last Audit
              </div>
              <div className="text-2xl font-bold text-yellow-400">{auditMetrics.lastAudit}</div>
              <div className="text-sm text-muted-foreground">Continuous Monitoring</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Compliance Score Chart */}
      <Card className="border-secondary/20 bg-gradient-to-br from-card to-card/50 valor-neural-shadow">
        <CardHeader>
          <CardTitle className="text-xl font-semibold valor-fractal-text flex items-center gap-3">
            <BarChart3 className="h-6 w-6 valor-hologram text-secondary" />
            24-Hour Compliance Score (Linear XY Axes)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer
            config={{
              score: {
                label: "Compliance Score (%)",
                color: "#10b981",
              },
            }}
            className="h-[250px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={complianceHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis
                  dataKey="time"
                  stroke="#94a3b8"
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                  label={{ value: "Time (Hours Ago)", position: "insideBottom", offset: -5, fill: "#94a3b8" }}
                />
                <YAxis
                  stroke="#94a3b8"
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                  label={{ value: "Compliance Score (%)", angle: -90, position: "insideLeft", fill: "#94a3b8" }}
                  domain={[99, 100]}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-slate-900 border border-slate-700 rounded-lg p-3 shadow-xl">
                          <p className="text-sm font-semibold text-foreground">{payload[0].payload.time}</p>
                          <p className="text-lg font-bold text-green-400">{payload[0].value?.toFixed(2)}%</p>
                        </div>
                      )
                    }
                    return null
                  }}
                />
                <Line type="monotone" dataKey="score" stroke="#10b981" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Token-by-Token Audit */}
      <Card className="border-accent/20 bg-gradient-to-br from-card to-card/50 valor-neural-shadow">
        <CardHeader>
          <CardTitle className="text-xl font-semibold valor-fractal-text flex items-center gap-3">
            <FileText className="h-6 w-6 valor-hologram text-accent" />
            Token-by-Token Audit Report
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {tokenAuditData.map((token, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-slate-900/50 border border-slate-700 rounded-lg hover:border-slate-600 transition-colors"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center font-bold">
                    {token.symbol}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-foreground">{token.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {token.transactions.toLocaleString()} transactions
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-6 text-center">
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Verified</div>
                    <div className="text-sm font-semibold text-green-400">{token.verified.toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Failed</div>
                    <div className={`text-sm font-semibold ${token.failed > 0 ? "text-red-400" : "text-green-400"}`}>
                      {token.failed}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Compliance</div>
                    <div className="text-sm font-semibold text-blue-400">{token.compliance}%</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">KQRS Score</div>
                    <div className="text-sm font-semibold text-purple-400">{token.kqrsScore}</div>
                  </div>
                </div>

                <Badge className="bg-green-500/20 text-green-400 border-green-500/30 ml-4">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  VERIFIED
                </Badge>
              </div>
            ))}
          </div>

          {/* Fortran Performance Summary */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-yellow-950/30 to-slate-900/50 border border-yellow-500/30 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="h-5 w-5 text-yellow-400" />
                <span className="text-sm font-semibold text-yellow-400">Quantum Optimization</span>
              </div>
              <div className="text-3xl font-bold text-yellow-400">900-10,000x</div>
              <div className="text-xs text-muted-foreground mt-1">Fortran acceleration for audit calculations</div>
            </div>

            <div className="bg-gradient-to-br from-green-950/30 to-slate-900/50 border border-green-500/30 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="h-5 w-5 text-green-400" />
                <span className="text-sm font-semibold text-green-400">KQRS Verification</span>
              </div>
              <div className="text-3xl font-bold text-green-400">100%</div>
              <div className="text-xs text-muted-foreground mt-1">Signature resonance verification rate</div>
            </div>

            <div className="bg-gradient-to-br from-blue-950/30 to-slate-900/50 border border-blue-500/30 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="h-5 w-5 text-blue-400" />
                <span className="text-sm font-semibold text-blue-400">Causal Defragmentation</span>
              </div>
              <div className="text-3xl font-bold text-blue-400">90,000%</div>
              <div className="text-xs text-muted-foreground mt-1">Data efficiency improvement</div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex gap-4">
            <Button className="valor-button valor-focus-ring">
              <FileText className="h-4 w-4 mr-2" />
              Export Full Audit Report
            </Button>
            <Button variant="outline" className="valor-focus-ring bg-transparent">
              <Shield className="h-4 w-4 mr-2" />
              Run Manual Verification
            </Button>
            <Button variant="outline" className="valor-focus-ring bg-transparent">
              <Database className="h-4 w-4 mr-2" />
              Download Transaction Logs
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
