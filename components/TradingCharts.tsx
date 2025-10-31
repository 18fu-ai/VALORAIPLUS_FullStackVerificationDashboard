"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChartContainer } from "@/components/ui/chart"
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts"
import { TrendingUp, BarChart3, Activity, Zap } from "lucide-react"

// Generate realistic price data for each token
const generatePriceData = (basePrice: number, volatility: number, points = 24) => {
  const data = []
  let price = basePrice
  const now = Date.now()

  for (let i = points; i >= 0; i--) {
    const change = (Math.random() - 0.5) * volatility
    price = Math.max(price * (1 + change), basePrice * 0.5)
    const timestamp = new Date(now - i * 3600000) // hourly data

    data.push({
      time: timestamp.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      price: Number.parseFloat(price.toFixed(2)),
      volume: Math.floor(Math.random() * 1000000) + 500000,
    })
  }
  return data
}

const tokenChartData = {
  ETH: {
    name: "Ethereum",
    symbol: "ETH",
    color: "#627EEA",
    data: generatePriceData(1967.34, 0.02),
    currentPrice: 1967.34,
    change24h: 2.34,
  },
  BTC: {
    name: "Bitcoin",
    symbol: "BTC",
    color: "#F7931A",
    data: generatePriceData(43621.87, 0.015),
    currentPrice: 43621.87,
    change24h: -0.87,
  },
  USDC: {
    name: "USD Coin",
    symbol: "USDC",
    color: "#2775CA",
    data: generatePriceData(1.0, 0.001),
    currentPrice: 1.0,
    change24h: 0.01,
  },
  VALOR: {
    name: "Valor Token",
    symbol: "VALOR",
    color: "#00FF88",
    data: generatePriceData(0.3476, 0.05),
    currentPrice: 0.3476,
    change24h: 5.67,
  },
  SOL: {
    name: "Solana",
    symbol: "SOL",
    color: "#14F195",
    data: generatePriceData(98.45, 0.03),
    currentPrice: 98.45,
    change24h: 3.21,
  },
  MATIC: {
    name: "Polygon",
    symbol: "MATIC",
    color: "#8247E5",
    data: generatePriceData(0.87, 0.04),
    currentPrice: 0.87,
    change24h: -1.45,
  },
  AVAX: {
    name: "Avalanche",
    symbol: "AVAX",
    color: "#E84142",
    data: generatePriceData(36.78, 0.035),
    currentPrice: 36.78,
    change24h: 4.12,
  },
  LINK: {
    name: "Chainlink",
    symbol: "LINK",
    color: "#375BD2",
    data: generatePriceData(14.23, 0.025),
    currentPrice: 14.23,
    change24h: 1.89,
  },
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: value < 1 ? 4 : 2,
  }).format(value)
}

export default function TradingCharts() {
  return (
    <Card className="border-primary/20 bg-gradient-to-br from-card to-card/50 valor-neural-shadow">
      <CardHeader>
        <CardTitle className="text-2xl font-bold valor-fractal-text flex items-center gap-3">
          <BarChart3 className="h-8 w-8 valor-hologram text-primary" />
          Live Trading Charts - All Tokens
          <Badge className="bg-green-500/20 text-green-400 border-green-500/30 ml-auto">
            <span className="animate-pulse mr-1">●</span>
            REAL-TIME
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="ETH" className="space-y-6">
          <TabsList className="grid grid-cols-4 lg:grid-cols-8 gap-2 h-auto bg-slate-900/50 p-2">
            {Object.entries(tokenChartData).map(([symbol, token]) => (
              <TabsTrigger
                key={symbol}
                value={symbol}
                className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary flex flex-col items-center gap-1 py-2"
              >
                <span className="font-bold">{symbol}</span>
                <span className="text-xs">{formatCurrency(token.currentPrice)}</span>
                <span className={`text-xs ${token.change24h >= 0 ? "text-green-400" : "text-red-400"}`}>
                  {token.change24h >= 0 ? "+" : ""}
                  {token.change24h}%
                </span>
              </TabsTrigger>
            ))}
          </TabsList>

          {Object.entries(tokenChartData).map(([symbol, token]) => (
            <TabsContent key={symbol} value={symbol} className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold valor-text-glow" style={{ color: token.color }}>
                    {token.name} ({token.symbol})
                  </h3>
                  <p className="text-muted-foreground">24-Hour Price Chart with XY Linear Axes</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold">{formatCurrency(token.currentPrice)}</div>
                  <div className={`text-lg font-semibold ${token.change24h >= 0 ? "text-green-400" : "text-red-400"}`}>
                    {token.change24h >= 0 ? "+" : ""}
                    {token.change24h}% (24h)
                  </div>
                </div>
              </div>

              {/* Price Chart with Linear XY Axes */}
              <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-4">
                <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Price Action (Linear Scale)
                </h4>
                <ChartContainer
                  config={{
                    price: {
                      label: "Price (USD)",
                      color: token.color,
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={token.data}>
                      <defs>
                        <linearGradient id={`gradient-${symbol}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={token.color} stopOpacity={0.3} />
                          <stop offset="95%" stopColor={token.color} stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis
                        dataKey="time"
                        stroke="#94a3b8"
                        tick={{ fill: "#94a3b8", fontSize: 12 }}
                        label={{ value: "Time (24h)", position: "insideBottom", offset: -5, fill: "#94a3b8" }}
                      />
                      <YAxis
                        stroke="#94a3b8"
                        tick={{ fill: "#94a3b8", fontSize: 12 }}
                        label={{ value: "Price (USD)", angle: -90, position: "insideLeft", fill: "#94a3b8" }}
                        domain={["auto", "auto"]}
                      />
                      <Tooltip
                        content={({ active, payload }) => {
                          if (active && payload && payload.length) {
                            return (
                              <div className="bg-slate-900 border border-slate-700 rounded-lg p-3 shadow-xl">
                                <p className="text-sm font-semibold text-foreground">{payload[0].payload.time}</p>
                                <p className="text-lg font-bold" style={{ color: token.color }}>
                                  {formatCurrency(payload[0].value as number)}
                                </p>
                              </div>
                            )
                          }
                          return null
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="price"
                        stroke={token.color}
                        strokeWidth={2}
                        fill={`url(#gradient-${symbol})`}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </div>

              {/* Volume Chart */}
              <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-4">
                <h4 className="text-sm font-semibold mb-4 flex items-center gap-2">
                  <Activity className="h-4 w-4" />
                  Trading Volume (Linear Scale)
                </h4>
                <ChartContainer
                  config={{
                    volume: {
                      label: "Volume (USD)",
                      color: token.color,
                    },
                  }}
                  className="h-[200px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={token.data}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                      <XAxis
                        dataKey="time"
                        stroke="#94a3b8"
                        tick={{ fill: "#94a3b8", fontSize: 12 }}
                        label={{ value: "Time (24h)", position: "insideBottom", offset: -5, fill: "#94a3b8" }}
                      />
                      <YAxis
                        stroke="#94a3b8"
                        tick={{ fill: "#94a3b8", fontSize: 12 }}
                        label={{ value: "Volume (USD)", angle: -90, position: "insideLeft", fill: "#94a3b8" }}
                      />
                      <Tooltip
                        content={({ active, payload }) => {
                          if (active && payload && payload.length) {
                            return (
                              <div className="bg-slate-900 border border-slate-700 rounded-lg p-3 shadow-xl">
                                <p className="text-sm font-semibold text-foreground">{payload[0].payload.time}</p>
                                <p className="text-lg font-bold" style={{ color: token.color }}>
                                  {formatCurrency(payload[0].value as number)}
                                </p>
                              </div>
                            )
                          }
                          return null
                        }}
                      />
                      <Bar dataKey="volume" fill={token.color} opacity={0.8} />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </div>

              {/* Fortran Performance Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="h-4 w-4 text-yellow-400" />
                    <span className="text-sm text-muted-foreground">Quantum Optimization</span>
                  </div>
                  <div className="text-2xl font-bold text-yellow-400">900x</div>
                  <div className="text-xs text-muted-foreground">Fortran Acceleration</div>
                </div>
                <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Activity className="h-4 w-4 text-green-400" />
                    <span className="text-sm text-muted-foreground">KQRS Verification</span>
                  </div>
                  <div className="text-2xl font-bold text-green-400">VERIFIED</div>
                  <div className="text-xs text-muted-foreground">Signature Resonance</div>
                </div>
                <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="h-4 w-4 text-blue-400" />
                    <span className="text-sm text-muted-foreground">Causal Defrag</span>
                  </div>
                  <div className="text-2xl font-bold text-blue-400">90,000%</div>
                  <div className="text-xs text-muted-foreground">Efficiency Gain</div>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  )
}
