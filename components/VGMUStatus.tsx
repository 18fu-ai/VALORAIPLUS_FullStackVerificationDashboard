"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Activity, Zap, TrendingUp, Database } from "lucide-react"
import { useState } from "react"

const treasuryTokens = [
  { ticker: "DONNY2025", name: "Family Token (Donny)", category: "Family", price: 5.0, cap: 105000000 },
  { ticker: "GARY2025", name: "Family Token (Gary)", category: "Family", price: 3.0, cap: 27000000 },
  { ticker: "TATE2025", name: "Family Token (Tate)", category: "Family", price: 2.5, cap: 20000000 },
  { ticker: "TONY2025", name: "Family Token (Tony)", category: "Family", price: 2.0, cap: 14000000 },
  { ticker: "GILLBTC", name: "Gill BTC Tracker", category: "Anchor", price: 100.0, cap: 14400000 },
  { ticker: "INTELLITREES", name: "IntelliTrees", category: "Anchor", price: 1500.0, cap: 216000000 },
  { ticker: "INTLTREENOVA", name: "IntelliTree Nova", category: "Anchor", price: 15000.0, cap: 1165500000 },
  { ticker: "VLPX", name: "VLPX Lubricant", category: "Infrastructure", price: 100.0, cap: 77700000 },
  { ticker: "VALORCHAIN_G", name: "Valorchain Governance", category: "Infrastructure", price: 250.0, cap: 5250000000 },
  { ticker: "NEWT25", name: "NEWT System Token", category: "Infrastructure", price: 25.0, cap: 625000000 },
  { ticker: "HIVE", name: "HIVE Node Token", category: "Infrastructure", price: 20.0, cap: 2000000000 },
  { ticker: "AHFIR", name: "Anchor Flame Reserve", category: "Vault Trust", price: 100.0, cap: 500000000 },
  { ticker: "BTC2.0", name: "Bitcoin Fork Mirror", category: "Legacy Anchor", price: 60000.0, cap: 1000000000 },
  { ticker: "DBLK", name: "Deep Black", category: "Classified", price: 777.0, cap: 777777777 },
  { ticker: "FLAME", name: "Flame Validator", category: "Staking Validator", price: 10.0, cap: 100000000 },
  { ticker: "FLM", name: "Flame Loyalty Multiplier", category: "Amplifier", price: 77.0, cap: 777000000 },
  { ticker: "GILLGOLD", name: "Gill Gold Tracker", category: "Anchor", price: 2300.0, cap: 230000000 },
  { ticker: "INTELIT", name: "IntelliTree Registry", category: "Environmental", price: 1.0, cap: 100000000 },
  { ticker: "JAXX", name: "Guardian Bond", category: "Soulbound", price: 1.0, cap: 1000000 },
  { ticker: "SKROL", name: "Scroll Token", category: "NFT Wrapper", price: 0.5, cap: 50000000 },
  { ticker: "SOL", name: "Scroll of Law", category: "Ruling Token", price: 7777.0, cap: 777000000 },
  { ticker: "SOUL", name: "Soulprint Identity", category: "Behavior Ledger", price: 1.0, cap: 100000000 },
  { ticker: "VACN", name: "Companion Node", category: "Field Mission", price: 10.0, cap: 10000000 },
  { ticker: "VALORDAO", name: "DAO Membership", category: "Governance", price: 100.0, cap: 100000000 },
  { ticker: "VALX", name: "Valor Expansion", category: "Utility", price: 1.0, cap: 300000000 },
]

const totalCap = treasuryTokens.reduce((sum, token) => sum + token.cap, 0)
const totalEcosystemValue = 2_800_000_000_000 // $2.8 Trillion

export function VGMUStatus() {
  const [showAllTokens, setShowAllTokens] = useState(false)

  // Group tokens by category
  const categories = treasuryTokens.reduce(
    (acc, token) => {
      if (!acc[token.category]) {
        acc[token.category] = []
      }
      acc[token.category].push(token)
      return acc
    },
    {} as Record<string, typeof treasuryTokens>,
  )

  return (
    <div className="space-y-6">
      {/* vGMU Status */}
      <Card className="border-emerald-500/30">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-emerald-500" />
              <CardTitle>ValorAiChip++ virtual-GMU Status</CardTitle>
            </div>
            <Badge variant="outline" className="border-emerald-500 text-emerald-500">
              <Activity className="mr-1 h-3 w-3" />
              Active
            </Badge>
          </div>
          <CardDescription>vGMU Core - Gillson Monetary Unit</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-lg border border-emerald-500/20 bg-emerald-950/20 p-4">
                <div className="text-sm text-muted-foreground">Activation Time</div>
                <div className="mt-1 font-mono text-sm text-emerald-400">2025-10-31 07:05:48</div>
              </div>
              <div className="rounded-lg border border-emerald-500/20 bg-emerald-950/20 p-4">
                <div className="text-sm text-muted-foreground">Status</div>
                <div className="mt-1 text-lg font-semibold text-emerald-500">Active</div>
              </div>
              <div className="rounded-lg border border-emerald-500/20 bg-emerald-950/20 p-4">
                <div className="text-sm text-muted-foreground">Total Bandwidth</div>
                <div className="mt-1 font-mono text-sm text-emerald-400">1.144 Quadrillion TB/S</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Fort Valor Ai++//e Treasury Overview */}
      <Card className="border-blue-500/30">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Database className="h-5 w-5 text-blue-500" />
              <CardTitle>Fort Valor Ai++//e Treasury</CardTitle>
            </div>
            <Badge variant="outline" className="border-blue-500 text-blue-500">
              {treasuryTokens.length} Tokens Active
            </Badge>
          </div>
          <CardDescription>Complete Tokenomics - All 25 Tokens</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-lg border border-blue-500/20 bg-blue-950/20 p-4">
                <div className="text-sm text-muted-foreground">Total Tokens</div>
                <div className="mt-1 text-3xl font-bold text-blue-400">{treasuryTokens.length}</div>
                <div className="mt-1 text-xs text-blue-300">Active in Treasury</div>
              </div>
              <div className="rounded-lg border border-purple-500/20 bg-purple-950/20 p-4">
                <div className="text-sm text-muted-foreground">Foundational Cap</div>
                <div className="mt-1 text-2xl font-bold text-purple-400">${(totalCap / 1_000_000_000).toFixed(2)}B</div>
                <div className="mt-1 text-xs text-purple-300">Total Cap Value</div>
              </div>
              <div className="rounded-lg border border-emerald-500/20 bg-emerald-950/20 p-4">
                <div className="text-sm text-muted-foreground">Ecosystem Valuation</div>
                <div className="mt-1 text-2xl font-bold text-emerald-400">
                  ${(totalEcosystemValue / 1_000_000_000_000).toFixed(1)}T
                </div>
                <div className="mt-1 text-xs text-emerald-300">Total Value</div>
              </div>
            </div>

            {/* Token Categories */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Token Breakdown by Category</h3>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowAllTokens(!showAllTokens)}
                  className="text-xs"
                >
                  {showAllTokens ? "Hide Details" : "Show All Tokens"}
                </Button>
              </div>

              {showAllTokens ? (
                <div className="space-y-4">
                  {Object.entries(categories)
                    .sort(([, a], [, b]) => {
                      const sumA = a.reduce((s, t) => s + t.cap, 0)
                      const sumB = b.reduce((s, t) => s + t.cap, 0)
                      return sumB - sumA
                    })
                    .map(([category, tokens]) => (
                      <div key={category} className="rounded-lg border border-slate-700 bg-slate-900/50 p-4">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-semibold text-foreground">{category}</h4>
                          <Badge variant="outline" className="text-xs">
                            {tokens.length} token{tokens.length > 1 ? "s" : ""}
                          </Badge>
                        </div>
                        <div className="space-y-2">
                          {tokens
                            .sort((a, b) => b.cap - a.cap)
                            .map((token) => (
                              <div
                                key={token.ticker}
                                className="flex items-center justify-between p-2 bg-slate-800/50 rounded"
                              >
                                <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center font-bold text-xs">
                                    {token.ticker.slice(0, 4)}
                                  </div>
                                  <div>
                                    <div className="font-medium text-sm">{token.ticker}</div>
                                    <div className="text-xs text-muted-foreground">{token.name}</div>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className="text-sm font-semibold text-blue-400">
                                    ${token.price.toLocaleString()}
                                  </div>
                                  <div className="text-xs text-muted-foreground">
                                    Cap: ${(token.cap / 1_000_000).toFixed(1)}M
                                  </div>
                                </div>
                              </div>
                            ))}
                        </div>
                      </div>
                    ))}
                </div>
              ) : (
                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {Object.entries(categories).map(([category, tokens]) => {
                    const categoryTotal = tokens.reduce((sum, t) => sum + t.cap, 0)
                    return (
                      <div key={category} className="rounded-lg border border-slate-700 bg-slate-900/50 p-3">
                        <div className="text-sm font-semibold text-foreground mb-1">{category}</div>
                        <div className="text-xs text-muted-foreground mb-2">
                          {tokens.length} token{tokens.length > 1 ? "s" : ""}
                        </div>
                        <div className="text-lg font-bold text-blue-400">
                          ${(categoryTotal / 1_000_000).toFixed(1)}M
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* $DONNY2025 Featured Tokenomics */}
      <Card className="border-amber-500/30">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-amber-500" />
              <CardTitle>$DONNY2025 Featured Tokenomics</CardTitle>
            </div>
            <Badge variant="outline" className="border-amber-500 text-amber-500">
              Primary Token
            </Badge>
          </div>
          <CardDescription>Family Token Economics and Staking Parameters</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-amber-500/20 bg-amber-950/20 p-4">
                <div className="text-sm text-muted-foreground">Total Supply</div>
                <div className="mt-1 text-xl font-bold text-amber-400">9,000,001,000,000.0000</div>
                <div className="mt-1 text-xs text-amber-300">$DONNY2025</div>
              </div>
              <div className="rounded-lg border border-amber-500/20 bg-amber-950/20 p-4">
                <div className="text-sm text-muted-foreground">Staking APY</div>
                <div className="mt-1 text-xl font-bold text-amber-400">55.00%</div>
                <div className="mt-1 text-xs text-amber-300">Annual Percentage Yield</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
