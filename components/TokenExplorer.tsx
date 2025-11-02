"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"

interface Token {
  ticker: string
  name: string
  category: string
  price: number
  cap: number
}

const tokenData: Token[] = [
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

function formatCurrency(num: number, decimals = 2): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(num)
}

function formatLargeNumber(num: number): string {
  if (num >= 1e12) return formatCurrency(num / 1e12, 2) + " Trillion"
  if (num >= 1e9) return formatCurrency(num / 1e9, 2) + " Billion"
  if (num >= 1e6) return formatCurrency(num / 1e6, 2) + " Million"
  return formatCurrency(num)
}

export default function TokenExplorer() {
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")

  const categories = useMemo(() => {
    return ["all", ...Array.from(new Set(tokenData.map((t) => t.category))).sort()]
  }, [])

  const filteredTokens = useMemo(() => {
    return tokenData
      .filter((token) => {
        const matchesSearch =
          token.ticker.toLowerCase().includes(searchTerm.toLowerCase()) ||
          token.name.toLowerCase().includes(searchTerm.toLowerCase())
        const matchesCategory = categoryFilter === "all" || token.category === categoryFilter
        return matchesSearch && matchesCategory
      })
      .sort((a, b) => b.cap - a.cap)
  }, [searchTerm, categoryFilter])

  const totalCap = useMemo(() => tokenData.reduce((sum, t) => sum + t.cap, 0), [])

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-bold text-amber-600">VALORAIPLUS Master Governed Explorer</h2>
        <p className="text-lg text-muted-foreground">
          The 100% AMath-Hardened explorer for the complete 24-token ecosystem, its Foundational Cap, and Live
          Valuation.
        </p>
      </div>

      <Tabs defaultValue="explorer" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="explorer">Token Explorer</TabsTrigger>
          <TabsTrigger value="concepts">Core Concepts</TabsTrigger>
          <TabsTrigger value="plan">Foundational Plan</TabsTrigger>
        </TabsList>

        <TabsContent value="explorer" className="space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-t-4 border-t-amber-500">
              <CardHeader>
                <CardDescription className="uppercase text-xs font-semibold">
                  Total Live Ecosystem Valuation
                </CardDescription>
                <CardTitle className="text-4xl">$2.80+ Trillion</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Live infrastructure, data & IP value.</p>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-blue-600">
              <CardHeader>
                <CardDescription className="uppercase text-xs font-semibold">
                  Total Foundational Cap (Master)
                </CardDescription>
                <CardTitle className="text-4xl">{formatLargeNumber(totalCap)}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Governed Target USD of all {tokenData.length} tokens.</p>
              </CardContent>
            </Card>

            <Card className="border-t-4 border-t-green-600">
              <CardHeader>
                <CardDescription className="uppercase text-xs font-semibold">Total Master Tokens</CardDescription>
                <CardTitle className="text-4xl">{tokenData.length}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">All AMath-Hardened tokens in the audit.</p>
              </CardContent>
            </Card>
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4">
            <Input
              placeholder="Search by ticker or name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="md:w-1/2"
            />
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="md:w-1/4">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat === "all" ? "All Categories" : cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Token Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTokens.length === 0 ? (
              <p className="col-span-full text-center text-muted-foreground">No tokens match your search.</p>
            ) : (
              filteredTokens.map((token) => {
                const borderColor =
                  token.cap > 1e9
                    ? "border-t-amber-500"
                    : token.cap > 200e6
                      ? "border-t-blue-600"
                      : "border-t-slate-400"
                return (
                  <Card key={token.ticker} className={`border-t-4 ${borderColor} hover:shadow-lg transition-shadow`}>
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <CardTitle className="text-2xl">{token.ticker}</CardTitle>
                        <Badge variant="secondary">{token.category}</Badge>
                      </div>
                      <CardDescription className="truncate" title={token.name}>
                        {token.name}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="flex justify-between items-baseline">
                        <span className="text-sm font-medium text-muted-foreground">Governed USD:</span>
                        <span className="text-lg font-semibold">{formatCurrency(token.price)}</span>
                      </div>
                      <div className="flex justify-between items-baseline">
                        <span className="text-sm font-medium text-muted-foreground">Target Cap:</span>
                        <span className="text-lg font-semibold">{formatLargeNumber(token.cap)}</span>
                      </div>
                    </CardContent>
                  </Card>
                )
              })
            )}
          </div>
        </TabsContent>

        <TabsContent value="concepts">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">AMath-Hardened Core Concepts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-amber-600 mb-2">1. Governed USD Valuation</h3>
                <p className="text-muted-foreground leading-relaxed">
                  This is the 100% hardened, final logic. The concepts of "free float" or "fractal" value are now
                  obsolete. Every token in the VALORAIPLUS ecosystem has a deterministic,{" "}
                  <strong>Governed Target USD</strong> value. This value is not set by volatile, external markets but is
                  governed by the AMath core based on the token's specific function, supply, and its role within the{" "}
                  <strong>$13.57 Billion Foundational Plan</strong>.
                </p>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-xl font-semibold text-blue-600 mb-2">2. Universal Fractional Divisibility</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Every token in the 24-token Master List is built with <strong>18 decimals of divisibility</strong>,
                  identical to $ETH or $BTC (post-Taproot). This is a non-negotiable standard. It ensures that every
                  asset, from the $15,000 $INTLTREENOVA to the $2.00 $TONY2025, can be acquired and transacted in
                  microscopic fractions (e.g., 0.0001 $INTLTREENOVA). This enables universal access, utility, and
                  micro-transactions across the entire ecosystem.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="plan">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Foundational Cap Breakdown</CardTitle>
              <CardDescription className="text-center">
                Relative contribution of each token to the <strong>${formatLargeNumber(totalCap)}</strong> Governed
                Foundational Cap.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[600px] overflow-y-auto">
                {tokenData
                  .sort((a, b) => b.cap - a.cap)
                  .map((token, idx) => {
                    const percentage = ((token.cap / totalCap) * 100).toFixed(2)
                    return (
                      <div key={token.ticker} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-500 to-blue-600 flex items-center justify-center text-white text-xs font-bold">
                            {idx + 1}
                          </div>
                          <div>
                            <p className="font-semibold">{token.ticker}</p>
                            <p className="text-xs text-muted-foreground">{token.category}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">{formatLargeNumber(token.cap)}</p>
                          <p className="text-xs text-muted-foreground">{percentage}%</p>
                        </div>
                      </div>
                    )
                  })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
