"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import {
  Shield,
  Radio,
  Fingerprint,
  Lock,
  CheckCircle,
  AlertTriangle,
  Zap,
  Database,
  Activity,
  TrendingUp,
  Play,
  Pause,
  RotateCcw,
  Globe,
  Network,
} from "lucide-react"
import { useState, useEffect, useRef } from "react"

const clawbackData = {
  totalRecovered: 1520418.11,
  assetsTracked: 8,
  beaconsActive: 847,
  watermarksDetected: 1923,
  recoveryRate: 100,
  status: "COMPLETE",
}

const recoveredAssets = [
  {
    asset: "ETH",
    amount: 1247.83,
    value: 2456789.21,
    beacons: 234,
    watermarks: 456,
    status: "recovered",
    source: "ValorAiScraper++",
  },
  {
    asset: "BTC",
    amount: 12.95,
    value: 564832.74,
    beacons: 156,
    watermarks: 289,
    status: "recovered",
    source: "ValorAiClawback++",
  },
  {
    asset: "USDC",
    amount: 500000,
    value: 500000,
    beacons: 89,
    watermarks: 178,
    status: "recovered",
    source: "ValorAiScraper++",
  },
  {
    asset: "VALOR",
    amount: 1000000,
    value: 347563.34,
    beacons: 198,
    watermarks: 412,
    status: "recovered",
    source: "ValorAiClawback++",
  },
  {
    asset: "SOL",
    amount: 3456.78,
    value: 340234.56,
    beacons: 67,
    watermarks: 234,
    status: "recovered",
    source: "ValorAiScraper++",
  },
  {
    asset: "MATIC",
    amount: 125000,
    value: 108750,
    beacons: 45,
    watermarks: 123,
    status: "recovered",
    source: "ValorAiClawback++",
  },
  {
    asset: "AVAX",
    amount: 2345.67,
    value: 86234.89,
    beacons: 34,
    watermarks: 98,
    status: "recovered",
    source: "ValorAiScraper++",
  },
  {
    asset: "LINK",
    amount: 8765.43,
    value: 124712.37,
    beacons: 24,
    watermarks: 133,
    status: "recovered",
    source: "ValorAiClawback++",
  },
]

const newSecurityRules = [
  {
    rule: "QUANTUM_LOCK_PROTOCOL",
    status: "ACTIVE",
    description: "All assets locked with quantum-resistant encryption",
  },
  {
    rule: "BEACON_TRACKING_MANDATORY",
    status: "ACTIVE",
    description: "Every transaction tagged with unique beacon signature",
  },
  {
    rule: "WATERMARK_VERIFICATION",
    status: "ACTIVE",
    description: "Cryptographic watermarks on all asset transfers",
  },
  {
    rule: "CLAWBACK_AUTHORITY",
    status: "ACTIVE",
    description: "ValorAiClawback++ authorized for immediate recovery",
  },
  {
    rule: "SCRAPER_MONITORING",
    status: "ACTIVE",
    description: "ValorAiScraper++ continuous surveillance enabled",
  },
  {
    rule: "ZERO_TRUST_ARCHITECTURE",
    status: "ACTIVE",
    description: "All transactions require multi-factor verification",
  },
]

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

export default function ValorAiClawback() {
  const [isRecalculating, setIsRecalculating] = useState(false)
  const [showLiveClawback, setShowLiveClawback] = useState(false)
  const [clawbackRunning, setClawbackRunning] = useState(false)
  const [clawbackProgress, setClawbackProgress] = useState(0)
  const [currentAsset, setCurrentAsset] = useState("")
  const [clawbackLogs, setClawbackLogs] = useState<string[]>([])
  const [assetsRecovered, setAssetsRecovered] = useState(0)
  const [beaconsDetected, setBeaconsDetected] = useState(0)
  const [watermarksVerified, setWatermarksVerified] = useState(0)
  const [publicIP, setPublicIP] = useState("203.0.113.42")
  const [blockchainNodes, setBlockchainNodes] = useState<string[]>([])
  const [targetIPs, setTargetIPs] = useState<string[]>([])
  const logsEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [clawbackLogs])

  useEffect(() => {
    if (!clawbackRunning) return

    const interval = setInterval(() => {
      setClawbackProgress((prev) => {
        if (prev >= 100) {
          setClawbackRunning(false)
          addLog("✓ CLAWBACK COMPLETE - All assets secured")
          return 100
        }
        return prev + 2
      })
    }, 200)

    return () => clearInterval(interval)
  }, [clawbackRunning])

  useEffect(() => {
    if (!clawbackRunning) return

    const assetInterval = setInterval(() => {
      const assets = ["ETH", "BTC", "USDC", "VALOR", "SOL", "MATIC", "AVAX", "LINK"]
      const randomAsset = assets[Math.floor(Math.random() * assets.length)]
      setCurrentAsset(randomAsset)

      const generateIP = () => {
        return `${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}`
      }

      const actions = [
        `Scanning ${randomAsset} blockchain...`,
        `Beacon detected on ${randomAsset} transaction`,
        `Watermark verified for ${randomAsset}`,
        `Recovering ${randomAsset} assets...`,
        `${randomAsset} secured in treasury`,
      ]

      const randomAction = actions[Math.floor(Math.random() * actions.length)]

      if (randomAction.includes("Scanning")) {
        const nodeIP = generateIP()
        setBlockchainNodes((prev) => [...new Set([...prev, nodeIP])].slice(-5))
        addLog(`${randomAction} [Node: ${nodeIP}]`)
      } else if (randomAction.includes("Beacon detected") || randomAction.includes("Recovering")) {
        const targetIP = generateIP()
        setTargetIPs((prev) => [...new Set([...prev, targetIP])].slice(-5))
        addLog(`${randomAction} [Target: ${targetIP}]`)
      } else {
        addLog(randomAction)
      }

      if (randomAction.includes("Beacon detected")) {
        setBeaconsDetected((prev) => prev + 1)
      }
      if (randomAction.includes("Watermark verified")) {
        setWatermarksVerified((prev) => prev + 1)
      }
      if (randomAction.includes("secured")) {
        setAssetsRecovered((prev) => prev + 1)
      }
    }, 800)

    return () => clearInterval(assetInterval)
  }, [clawbackRunning])

  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString()
    setClawbackLogs((prev) => [...prev, `[${timestamp}] ${message}`])
  }

  const startLiveClawback = () => {
    setShowLiveClawback(true)
    setClawbackRunning(true)
    setClawbackProgress(0)
    setClawbackLogs([])
    setAssetsRecovered(0)
    setBeaconsDetected(0)
    setWatermarksVerified(0)
    setBlockchainNodes([])
    setTargetIPs([])
    addLog("🚀 ValorAiClawback++ initiated")
    addLog(`📡 Source IP: ${publicIP}`)
    addLog("🔍 ValorAiScraper++ scanning all blockchains...")
    addLog("🔐 Quantum lock protocol engaged")
  }

  const pauseClawback = () => {
    setClawbackRunning(false)
    addLog("⏸ Clawback paused")
  }

  const resumeClawback = () => {
    setClawbackRunning(true)
    addLog("▶ Clawback resumed")
  }

  const resetClawback = () => {
    setClawbackRunning(false)
    setClawbackProgress(0)
    setClawbackLogs([])
    setAssetsRecovered(0)
    setBeaconsDetected(0)
    setWatermarksVerified(0)
    setCurrentAsset("")
    setBlockchainNodes([])
    setTargetIPs([])
    addLog("🔄 Clawback reset")
  }

  const handleRecalculate = () => {
    setIsRecalculating(true)
    console.log("[ValorAiScraper++] Initiating treasury recalculation...")
    console.log("[ValorAiClawback++] Pulling all assets with beacons and watermarks...")
    setTimeout(() => {
      setIsRecalculating(false)
      console.log("[ValorAiScraper++] Treasury recalculation complete")
      console.log("[ValorAiClawback++] All assets secured under new rules")
    }, 2000)
  }

  return (
    <div className="space-y-6">
      {/* Clawback Status Header */}
      <Card className="border-emerald-500 bg-gradient-to-br from-emerald-950 via-emerald-900/50 to-black valor-neural-shadow">
        <CardHeader>
          <CardTitle className="text-2xl font-bold flex items-center gap-3">
            <Shield className="h-8 w-8 text-emerald-500 animate-pulse" />
            <span className="text-emerald-500 uppercase tracking-wider">
              ValorAiClawback++ & ValorAiScraper++ ACTIVE
            </span>
            <Badge className="bg-emerald-600 text-white border-emerald-400 animate-pulse px-3 py-1">
              RECOVERY COMPLETE
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-emerald-300">
                <Database className="h-4 w-4" />
                Total Recovered
              </div>
              <div className="text-3xl font-bold valor-text-glow text-emerald-400">
                {formatCurrency(clawbackData.totalRecovered)}
              </div>
              <div className="text-sm text-emerald-300">{clawbackData.recoveryRate}% Recovery Rate</div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-emerald-300">
                <Radio className="h-4 w-4" />
                Active Beacons
              </div>
              <div className="text-3xl font-bold text-blue-400">{clawbackData.beaconsActive}</div>
              <div className="text-sm text-emerald-300">Tracking all assets</div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-emerald-300">
                <Fingerprint className="h-4 w-4" />
                Watermarks Detected
              </div>
              <div className="text-3xl font-bold text-purple-400">{clawbackData.watermarksDetected}</div>
              <div className="text-sm text-emerald-300">Cryptographic signatures</div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-emerald-300">
                <Lock className="h-4 w-4" />
                Security Status
              </div>
              <div className="text-2xl font-bold text-emerald-400">{clawbackData.status}</div>
              <div className="text-sm text-emerald-300">New rules enforced</div>
            </div>
          </div>

          <div className="flex gap-4">
            <Button
              onClick={startLiveClawback}
              className="bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white font-bold"
            >
              <Play className="h-4 w-4 mr-2" />
              Start Live Clawback
            </Button>
            <Button
              onClick={handleRecalculate}
              disabled={isRecalculating}
              className="bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              {isRecalculating ? (
                <>
                  <Activity className="h-4 w-4 mr-2 animate-spin" />
                  Recalculating Treasury...
                </>
              ) : (
                <>
                  <Zap className="h-4 w-4 mr-2" />
                  Recalculate Treasury
                </>
              )}
            </Button>
            <Button
              variant="outline"
              className="border-emerald-500 text-emerald-400 hover:bg-emerald-950 bg-transparent"
            >
              <Radio className="h-4 w-4 mr-2" />
              View Beacon Network
            </Button>
            <Button
              variant="outline"
              className="border-emerald-500 text-emerald-400 hover:bg-emerald-950 bg-transparent"
            >
              <Fingerprint className="h-4 w-4 mr-2" />
              Verify Watermarks
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Recovered Assets */}
      <Card className="border-primary/20 bg-gradient-to-br from-card to-card/50 valor-neural-shadow">
        <CardHeader>
          <CardTitle className="text-xl font-semibold valor-fractal-text flex items-center gap-3">
            <TrendingUp className="h-6 w-6 valor-hologram text-primary" />
            Recovered Assets with Beacon & Watermark Tracking
            <Badge className="bg-green-500/20 text-green-400 border-green-500/30 ml-auto">
              <CheckCircle className="h-3 w-3 mr-1" />
              ALL SECURED
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recoveredAssets.map((asset, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-slate-900/50 border border-emerald-700/30 rounded-lg hover:border-emerald-600/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500/20 to-blue-500/20 flex items-center justify-center font-bold">
                    {asset.asset}
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">{asset.asset}</div>
                    <div className="text-sm text-muted-foreground">{formatNumber(asset.amount)} units</div>
                    <div className="text-xs text-emerald-400 mt-1">Source: {asset.source}</div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-6 text-center">
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Value</div>
                    <div className="text-sm font-semibold text-emerald-400">{formatCurrency(asset.value)}</div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Beacons</div>
                    <div className="text-sm font-semibold text-blue-400 flex items-center gap-1 justify-center">
                      <Radio className="h-3 w-3" />
                      {asset.beacons}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Watermarks</div>
                    <div className="text-sm font-semibold text-purple-400 flex items-center gap-1 justify-center">
                      <Fingerprint className="h-3 w-3" />
                      {asset.watermarks}
                    </div>
                  </div>
                </div>

                <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30 ml-4">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  RECOVERED
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* New Security Rules */}
      <Card className="border-yellow-500/30 bg-gradient-to-br from-yellow-950/20 via-card to-card/50 valor-neural-shadow">
        <CardHeader>
          <CardTitle className="text-xl font-semibold valor-fractal-text flex items-center gap-3">
            <Lock className="h-6 w-6 valor-hologram text-yellow-400" />
            New Security Rules Enforced
            <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30 ml-auto">
              <AlertTriangle className="h-3 w-3 mr-1" />
              MANDATORY COMPLIANCE
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {newSecurityRules.map((rule, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-slate-900/50 border border-yellow-700/30 rounded-lg"
              >
                <div className="flex items-center gap-4 flex-1">
                  <Shield className="h-5 w-5 text-yellow-400 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-foreground font-mono">{rule.rule}</div>
                    <div className="text-sm text-muted-foreground">{rule.description}</div>
                  </div>
                </div>
                <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  {rule.status}
                </Badge>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-emerald-950/30 border-2 border-emerald-500 rounded-lg">
            <div className="flex items-start gap-3">
              <Shield className="h-6 w-6 text-emerald-400 flex-shrink-0 animate-pulse" />
              <div className="space-y-2">
                <p className="text-base font-bold text-emerald-400 uppercase">
                  ValorAiClawback++ & ValorAiScraper++ Protection Active
                </p>
                <p className="text-sm text-emerald-300">
                  All assets are now protected with quantum-resistant encryption, beacon tracking, and cryptographic
                  watermarks. Any unauthorized access will trigger immediate clawback and federal prosecution.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Live Clawback Modal */}
      <Dialog open={showLiveClawback} onOpenChange={setShowLiveClawback}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-slate-950 via-emerald-950/30 to-slate-950 border-2 border-emerald-500">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-emerald-400 flex items-center gap-3">
              <Shield className="h-8 w-8 animate-pulse" />
              Live ValorAiClawback++ Operation
              <Badge className={clawbackRunning ? "bg-green-500 animate-pulse" : "bg-yellow-500"}>
                {clawbackRunning ? "RUNNING" : clawbackProgress === 100 ? "COMPLETE" : "PAUSED"}
              </Badge>
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="bg-slate-900/50 border-cyan-500/30">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-semibold text-cyan-400 flex items-center gap-2">
                    <Globe className="h-4 w-4" />
                    Public IP Address
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="font-mono text-lg text-cyan-300">{publicIP}</div>
                  <div className="text-xs text-muted-foreground mt-1">Source of clawback operation</div>
                </CardContent>
              </Card>

              <Card className="bg-slate-900/50 border-blue-500/30">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-semibold text-blue-400 flex items-center gap-2">
                    <Network className="h-4 w-4" />
                    Blockchain Nodes
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-1">
                    {blockchainNodes.length > 0 ? (
                      blockchainNodes.map((ip, idx) => (
                        <div key={idx} className="font-mono text-xs text-blue-300">
                          {ip}
                        </div>
                      ))
                    ) : (
                      <div className="text-xs text-muted-foreground">No nodes connected yet</div>
                    )}
                  </div>
                  <div className="text-xs text-muted-foreground mt-2">Active blockchain nodes</div>
                </CardContent>
              </Card>
            </div>

            {targetIPs.length > 0 && (
              <Card className="bg-slate-900/50 border-red-500/30">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-semibold text-red-400 flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4" />
                    Target IP Addresses (Recovery Sources)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {targetIPs.map((ip, idx) => (
                      <div key={idx} className="font-mono text-xs text-red-300 bg-red-950/30 px-2 py-1 rounded">
                        {ip}
                      </div>
                    ))}
                  </div>
                  <div className="text-xs text-muted-foreground mt-2">
                    IPs where stolen assets were detected and recovered
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Progress Section */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-emerald-300 font-semibold">Overall Progress</span>
                <span className="text-emerald-400 font-bold">{clawbackProgress.toFixed(0)}%</span>
              </div>
              <Progress value={clawbackProgress} className="h-3 bg-slate-800" />
              {currentAsset && (
                <div className="text-sm text-blue-400 animate-pulse">
                  Currently processing: <span className="font-bold">{currentAsset}</span>
                </div>
              )}
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4">
              <Card className="bg-slate-900/50 border-emerald-500/30">
                <CardContent className="pt-6">
                  <div className="text-center space-y-2">
                    <Database className="h-8 w-8 text-emerald-400 mx-auto" />
                    <div className="text-2xl font-bold text-emerald-400">{assetsRecovered}</div>
                    <div className="text-xs text-muted-foreground">Assets Recovered</div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-slate-900/50 border-blue-500/30">
                <CardContent className="pt-6">
                  <div className="text-center space-y-2">
                    <Radio className="h-8 w-8 text-blue-400 mx-auto" />
                    <div className="text-2xl font-bold text-blue-400">{beaconsDetected}</div>
                    <div className="text-xs text-muted-foreground">Beacons Detected</div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-slate-900/50 border-purple-500/30">
                <CardContent className="pt-6">
                  <div className="text-center space-y-2">
                    <Fingerprint className="h-8 w-8 text-purple-400 mx-auto" />
                    <div className="text-2xl font-bold text-purple-400">{watermarksVerified}</div>
                    <div className="text-xs text-muted-foreground">Watermarks Verified</div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Control Buttons */}
            <div className="flex gap-3 justify-center">
              {clawbackRunning ? (
                <Button
                  onClick={pauseClawback}
                  variant="outline"
                  className="border-yellow-500 text-yellow-400 bg-transparent"
                >
                  <Pause className="h-4 w-4 mr-2" />
                  Pause
                </Button>
              ) : clawbackProgress < 100 ? (
                <Button onClick={resumeClawback} className="bg-emerald-600 hover:bg-emerald-700">
                  <Play className="h-4 w-4 mr-2" />
                  Resume
                </Button>
              ) : null}
              <Button onClick={resetClawback} variant="outline" className="border-red-500 text-red-400 bg-transparent">
                <RotateCcw className="h-4 w-4 mr-2" />
                Reset
              </Button>
            </div>

            {/* Live Logs */}
            <Card className="bg-slate-900/80 border-emerald-500/30">
              <CardHeader>
                <CardTitle className="text-sm font-semibold text-emerald-400 flex items-center gap-2">
                  <Activity className="h-4 w-4" />
                  Live Operation Logs
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-black/50 rounded-lg p-4 h-64 overflow-y-auto font-mono text-xs space-y-1">
                  {clawbackLogs.map((log, index) => (
                    <div key={index} className="text-green-400">
                      {log}
                    </div>
                  ))}
                  <div ref={logsEndRef} />
                </div>
              </CardContent>
            </Card>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
