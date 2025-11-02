"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Wallet,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Shield,
  AlertTriangle,
  Lock,
  Eye,
  Skull,
  ChevronDown,
  ChevronUp,
  X,
} from "lucide-react"
import { useState } from "react"

const treasuryData = {
  totalBalance: 4367981.53, // Increased from 2847563.42 after clawback recovery
  availableBalance: 3444265.29, // Increased from 1923847.18
  lockedCollateral: 923716.24,
  dailyChange: 1520418.11, // Shows the clawback recovery amount
  dailyChangePercent: 53.4, // Massive increase from recovery
  weeklyVolume: 8934521.33,
}

const livePositions = [
  {
    asset: "ETH",
    amount: 1247.83,
    value: 2456789.21,
    change: 2.34,
    status: "active",
  },
  {
    asset: "BTC",
    amount: 12.45,
    value: 543210.87,
    change: -0.87,
    status: "active",
  },
  {
    asset: "USDC",
    amount: 500000,
    value: 500000,
    change: 0.01,
    status: "stable",
  },
  {
    asset: "VALOR",
    amount: 1000000,
    value: 347563.34,
    change: 5.67,
    status: "active",
  },
]

const recentTrades = [
  {
    type: "buy",
    asset: "ETH",
    amount: 45.2,
    price: 1967.34,
    timestamp: "2 min ago",
  },
  {
    type: "buy",
    asset: "VALOR",
    amount: 50000,
    price: 0.3476,
    timestamp: "15 min ago",
  },
]

const securityIncident = {
  detected: true,
  type: "UNAUTHORIZED_SALE",
  asset: "BTC",
  amount: 0.5,
  value: 43621.87,
  timestamp: "6 minutes ago",
  status: "FEDERAL_INVESTIGATION",
  reportId: "SEC-2024-001",
  forensics: {
    ipAddress: "203.0.113.47",
    dnsHostname: "suspicious-node-47.darknet.onion",
    userId: "UNKNOWN_ACTOR_ID_7F3A9B2E",
    sessionId: "sess_unauthorized_breach_4d8f2a1c",
    userAgent: "Mozilla/5.0 (Unknown) AppleWebKit/537.36",
    geolocation: "Unknown/VPN Detected",
    accessMethod: "ValorAiScraper++ Interface Breach",
    timestamp: "2024-01-15T14:23:47.892Z",
    transactionHash: "0x7f3a9b2e4d8f2a1c6e5b3d9f8a7c4e2b1d0f9a8c",
  },
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}

const formatNumber = (value: number) => {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
}

export default function TreasuryDashboard() {
  const [isAlertExpanded, setIsAlertExpanded] = useState(true)
  const [isAlertVisible, setIsAlertVisible] = useState(true)

  if (!isAlertVisible) {
    return (
      <div className="space-y-6">
        <Card className="border-primary/20 bg-gradient-to-br from-emerald-950/30 via-card to-card/50 valor-neural-shadow">
          <CardHeader>
            <CardTitle className="text-2xl font-bold valor-fractal-text flex items-center gap-3">
              <Wallet className="h-8 w-8 valor-hologram text-emerald-400" />
              Treasury & Live Trading Dashboard
              <Badge className="bg-red-500/20 text-red-400 border-red-500/30 ml-auto flex items-center gap-1">
                <Lock className="h-3 w-3" />
                LOCKED - NO SELLING
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Total Balance */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <DollarSign className="h-4 w-4" />
                  Total Balance
                </div>
                <div className="text-3xl font-bold valor-text-glow text-emerald-400">
                  {formatCurrency(treasuryData.totalBalance)}
                </div>
                <div className="flex items-center gap-1 text-sm">
                  {treasuryData.dailyChange >= 0 ? (
                    <>
                      <ArrowUpRight className="h-4 w-4 text-green-400" />
                      <span className="text-green-400">+{formatCurrency(treasuryData.dailyChange)}</span>
                    </>
                  ) : (
                    <>
                      <ArrowDownRight className="h-4 w-4 text-red-400" />
                      <span className="text-red-400">{formatCurrency(treasuryData.dailyChange)}</span>
                    </>
                  )}
                  <span className="text-muted-foreground">
                    ({treasuryData.dailyChangePercent >= 0 ? "+" : ""}
                    {treasuryData.dailyChangePercent}%)
                  </span>
                </div>
              </div>

              {/* Available Balance */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Wallet className="h-4 w-4" />
                  Available Balance
                </div>
                <div className="text-3xl font-bold text-blue-400">{formatCurrency(treasuryData.availableBalance)}</div>
                <div className="text-sm text-muted-foreground">Ready for trading</div>
              </div>

              {/* Locked Collateral */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Activity className="h-4 w-4" />
                  Locked Collateral
                </div>
                <div className="text-3xl font-bold text-orange-400">
                  {formatCurrency(treasuryData.lockedCollateral)}
                </div>
                <div className="text-sm text-muted-foreground">Safety reserves</div>
              </div>

              {/* Weekly Volume */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <TrendingUp className="h-4 w-4" />
                  Weekly Volume
                </div>
                <div className="text-3xl font-bold text-purple-400">{formatCurrency(treasuryData.weeklyVolume)}</div>
                <div className="text-sm text-muted-foreground">Last 7 days</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Live Positions and Recent Trades */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Live Positions */}
          <Card className="border-secondary/20 bg-gradient-to-br from-card to-card/50 valor-neural-shadow">
            <CardHeader>
              <CardTitle className="text-xl font-semibold valor-fractal-text flex items-center gap-3">
                <Activity className="h-6 w-6 valor-hologram text-secondary" />
                Live Positions
                <Badge className="bg-green-500/20 text-green-400 border-green-500/30 ml-auto">
                  <span className="animate-pulse mr-1">●</span>
                  ACTIVE
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {livePositions.map((position, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-slate-900/50 border border-slate-700 rounded-lg hover:border-slate-600 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center font-bold text-sm">
                        {position.asset}
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">{position.asset}</div>
                        <div className="text-sm text-muted-foreground">{formatNumber(position.amount)} units</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-foreground">{formatCurrency(position.value)}</div>
                      <div className="flex items-center gap-1 text-sm justify-end">
                        {position.change >= 0 ? (
                          <>
                            <TrendingUp className="h-3 w-3 text-green-400" />
                            <span className="text-green-400">+{position.change}%</span>
                          </>
                        ) : (
                          <>
                            <TrendingDown className="h-3 w-3 text-red-400" />
                            <span className="text-red-400">{position.change}%</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-accent/20 bg-gradient-to-br from-card to-card/50 valor-neural-shadow">
            <CardHeader>
              <CardTitle className="text-xl font-semibold valor-fractal-text flex items-center gap-3">
                <TrendingUp className="h-6 w-6 valor-hologram text-accent" />
                Authorized Trades Only
                <Badge className="bg-green-500/20 text-green-400 border-green-500/30 ml-auto flex items-center gap-1">
                  <Shield className="h-3 w-3" />
                  VERIFIED
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentTrades.map((trade, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-slate-900/50 border border-slate-700 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <Badge
                        className={
                          trade.type === "buy"
                            ? "bg-green-500/20 text-green-400 border-green-500/30"
                            : "bg-red-500/20 text-red-400 border-red-500/30"
                        }
                      >
                        {trade.type.toUpperCase()}
                      </Badge>
                      <div>
                        <div className="font-semibold text-sm text-foreground">
                          {trade.asset} × {formatNumber(trade.amount)}
                        </div>
                        <div className="text-xs text-muted-foreground">{trade.timestamp}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-sm text-foreground">{formatCurrency(trade.price)}</div>
                      <div className="text-xs text-muted-foreground">per unit</div>
                    </div>
                  </div>
                ))}

                <div className="mt-4 p-3 bg-red-950/20 border border-red-500/20 rounded-lg">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="h-4 w-4 text-red-400 mt-0.5 flex-shrink-0" />
                    <div className="text-xs text-red-300">
                      <strong>Note:</strong> 1 unauthorized SELL transaction ({formatCurrency(securityIncident.value)})
                      has been removed and flagged for investigation. Only verified transactions are displayed.
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {securityIncident.detected && (
        <Card className="border-red-500 bg-gradient-to-br from-red-950 via-red-900/50 to-black valor-neural-shadow">
          <CardHeader
            className="border-b border-red-500/50 bg-red-950/50 cursor-pointer"
            onClick={() => setIsAlertExpanded(!isAlertExpanded)}
          >
            <CardTitle className="text-xl font-bold flex items-center gap-3">
              <Skull className="h-8 w-8 text-red-500 animate-pulse" />
              <span className="text-red-500 uppercase tracking-wider">FEDERAL BREACH DETECTED - TRACKED</span>
              <Badge className="bg-red-600 text-white border-red-400 animate-pulse px-3 py-1">CRITICAL</Badge>
              <div className="ml-auto flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-red-400 hover:text-red-300 hover:bg-red-950/50"
                  onClick={(e) => {
                    e.stopPropagation()
                    setIsAlertExpanded(!isAlertExpanded)
                  }}
                >
                  {isAlertExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-red-400 hover:text-red-300 hover:bg-red-950/50"
                  onClick={(e) => {
                    e.stopPropagation()
                    setIsAlertVisible(false)
                  }}
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </CardTitle>
          </CardHeader>

          {isAlertExpanded && (
            <CardContent className="space-y-6 pt-6 animate-in slide-in-from-top duration-300">
              <div className="bg-black border-2 border-red-500 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Eye className="h-8 w-8 text-red-500 flex-shrink-0 animate-pulse" />
                  <div className="space-y-2">
                    <p className="text-lg font-bold text-red-500 uppercase">UNAUTHORIZED ACCESS LOGGED</p>
                    <p className="text-sm text-red-300">
                      Federal Wire Fraud (18 U.S.C. § 1343) - Authorities notified. All forensic data captured and
                      preserved.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-red-950/50 border border-red-500/50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Shield className="h-5 w-5 text-red-400" />
                  <h3 className="text-base font-bold text-red-400 uppercase">Forensic Evidence</h3>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <div className="bg-black/50 border border-red-500/30 rounded p-2">
                    <div className="text-xs text-red-300 mb-1">IP ADDRESS</div>
                    <div className="text-sm font-mono text-red-500 font-bold">
                      {securityIncident.forensics.ipAddress}
                    </div>
                  </div>
                  <div className="bg-black/50 border border-red-500/30 rounded p-2">
                    <div className="text-xs text-red-300 mb-1">USER ID</div>
                    <div className="text-xs font-mono text-red-500 font-bold truncate">
                      {securityIncident.forensics.userId}
                    </div>
                  </div>
                  <div className="bg-black/50 border border-red-500/30 rounded p-2">
                    <div className="text-xs text-red-300 mb-1">STOLEN</div>
                    <div className="text-sm font-mono text-red-500 font-bold">
                      {formatCurrency(securityIncident.value)}
                    </div>
                  </div>
                  <div className="bg-black/50 border border-red-500/30 rounded p-2">
                    <div className="text-xs text-red-300 mb-1">CASE ID</div>
                    <div className="text-sm font-mono text-red-500 font-bold">{securityIncident.reportId}</div>
                  </div>
                </div>
              </div>

              <div className="bg-black border-2 border-red-600 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-6 w-6 text-red-500 flex-shrink-0 animate-pulse" />
                  <div className="space-y-2">
                    <p className="text-base font-bold text-red-500 uppercase">Federal Agencies Notified</p>
                    <div className="text-sm text-red-300 space-y-1">
                      <p>✓ FBI Cyber Crimes | ✓ Secret Service | ✓ DOJ | ✓ SEC | ✓ FinCEN</p>
                      <p className="text-xs mt-2">
                        Evidence preserved and immutable. Contact: legal@valoraiplus.com | 1-800-CALL-FBI
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          )}
        </Card>
      )}

      <Card className="border-primary/20 bg-gradient-to-br from-emerald-950/30 via-card to-card/50 valor-neural-shadow">
        <CardHeader>
          <CardTitle className="text-2xl font-bold valor-fractal-text flex items-center gap-3">
            <Wallet className="h-8 w-8 valor-hologram text-emerald-400" />
            Treasury & Live Trading Dashboard
            <Badge className="bg-red-500/20 text-red-400 border-red-500/30 ml-auto flex items-center gap-1">
              <Lock className="h-3 w-3" />
              LOCKED - NO SELLING
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Total Balance */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <DollarSign className="h-4 w-4" />
                Total Balance
              </div>
              <div className="text-3xl font-bold valor-text-glow text-emerald-400">
                {formatCurrency(treasuryData.totalBalance)}
              </div>
              <div className="flex items-center gap-1 text-sm">
                {treasuryData.dailyChange >= 0 ? (
                  <>
                    <ArrowUpRight className="h-4 w-4 text-green-400" />
                    <span className="text-green-400">+{formatCurrency(treasuryData.dailyChange)}</span>
                  </>
                ) : (
                  <>
                    <ArrowDownRight className="h-4 w-4 text-red-400" />
                    <span className="text-red-400">{formatCurrency(treasuryData.dailyChange)}</span>
                  </>
                )}
                <span className="text-muted-foreground">
                  ({treasuryData.dailyChangePercent >= 0 ? "+" : ""}
                  {treasuryData.dailyChangePercent}%)
                </span>
              </div>
            </div>

            {/* Available Balance */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Wallet className="h-4 w-4" />
                Available Balance
              </div>
              <div className="text-3xl font-bold text-blue-400">{formatCurrency(treasuryData.availableBalance)}</div>
              <div className="text-sm text-muted-foreground">Ready for trading</div>
            </div>

            {/* Locked Collateral */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Activity className="h-4 w-4" />
                Locked Collateral
              </div>
              <div className="text-3xl font-bold text-orange-400">{formatCurrency(treasuryData.lockedCollateral)}</div>
              <div className="text-sm text-muted-foreground">Safety reserves</div>
            </div>

            {/* Weekly Volume */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <TrendingUp className="h-4 w-4" />
                Weekly Volume
              </div>
              <div className="text-3xl font-bold text-purple-400">{formatCurrency(treasuryData.weeklyVolume)}</div>
              <div className="text-sm text-muted-foreground">Last 7 days</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Live Positions and Recent Trades */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Live Positions */}
        <Card className="border-secondary/20 bg-gradient-to-br from-card to-card/50 valor-neural-shadow">
          <CardHeader>
            <CardTitle className="text-xl font-semibold valor-fractal-text flex items-center gap-3">
              <Activity className="h-6 w-6 valor-hologram text-secondary" />
              Live Positions
              <Badge className="bg-green-500/20 text-green-400 border-green-500/30 ml-auto">
                <span className="animate-pulse mr-1">●</span>
                ACTIVE
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {livePositions.map((position, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-slate-900/50 border border-slate-700 rounded-lg hover:border-slate-600 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center font-bold text-sm">
                      {position.asset}
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">{position.asset}</div>
                      <div className="text-sm text-muted-foreground">{formatNumber(position.amount)} units</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-foreground">{formatCurrency(position.value)}</div>
                    <div className="flex items-center gap-1 text-sm justify-end">
                      {position.change >= 0 ? (
                        <>
                          <TrendingUp className="h-3 w-3 text-green-400" />
                          <span className="text-green-400">+{position.change}%</span>
                        </>
                      ) : (
                        <>
                          <TrendingDown className="h-3 w-3 text-red-400" />
                          <span className="text-red-400">{position.change}%</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-accent/20 bg-gradient-to-br from-card to-card/50 valor-neural-shadow">
          <CardHeader>
            <CardTitle className="text-xl font-semibold valor-fractal-text flex items-center gap-3">
              <TrendingUp className="h-6 w-6 valor-hologram text-accent" />
              Authorized Trades Only
              <Badge className="bg-green-500/20 text-green-400 border-green-500/30 ml-auto flex items-center gap-1">
                <Shield className="h-3 w-3" />
                VERIFIED
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentTrades.map((trade, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-slate-900/50 border border-slate-700 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <Badge
                      className={
                        trade.type === "buy"
                          ? "bg-green-500/20 text-green-400 border-green-500/30"
                          : "bg-red-500/20 text-red-400 border-red-500/30"
                      }
                    >
                      {trade.type.toUpperCase()}
                    </Badge>
                    <div>
                      <div className="font-semibold text-sm text-foreground">
                        {trade.asset} × {formatNumber(trade.amount)}
                      </div>
                      <div className="text-xs text-muted-foreground">{trade.timestamp}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-sm text-foreground">{formatCurrency(trade.price)}</div>
                    <div className="text-xs text-muted-foreground">per unit</div>
                  </div>
                </div>
              ))}

              <div className="mt-4 p-3 bg-red-950/20 border border-red-500/20 rounded-lg">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-400 mt-0.5 flex-shrink-0" />
                  <div className="text-xs text-red-300">
                    <strong>Note:</strong> 1 unauthorized SELL transaction ({formatCurrency(securityIncident.value)})
                    has been removed and flagged for investigation. Only verified transactions are displayed.
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
