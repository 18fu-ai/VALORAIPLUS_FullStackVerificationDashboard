"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ValorAiPlusAnchorV0 } from "@/lib/valor-anchor"
import { Activity, Radio, Shield, Zap } from "lucide-react"

interface Broadcast {
  timestamp: string
  valoraiplus_module_id: string
  valoraiplus_btc_txid: string
  merkle_root: string
  gillson_root_signature: string
  entropy: string
  digest: string
}

export function AnchorMonitor() {
  const [isActive, setIsActive] = useState(false)
  const [anchor, setAnchor] = useState<ValorAiPlusAnchorV0 | null>(null)
  const [broadcasts, setBroadcasts] = useState<Broadcast[]>([])
  const [stats, setStats] = useState({
    total: 0,
    lastBroadcast: null as string | null,
  })

  useEffect(() => {
    // Fetch recent broadcasts
    const fetchBroadcasts = async () => {
      try {
        const response = await fetch("/api/anchor")
        const data = await response.json()
        if (data.success) {
          setBroadcasts(data.recent_broadcasts || [])
          setStats({
            total: data.total_broadcasts || 0,
            lastBroadcast: data.recent_broadcasts?.[0]?.timestamp || null,
          })
        }
      } catch (error) {
        console.error("[ValorAiScraper++] Failed to fetch broadcasts:", error)
      }
    }

    fetchBroadcasts()
    const interval = setInterval(fetchBroadcasts, 5000)
    return () => clearInterval(interval)
  }, [])

  const startAnchor = () => {
    if (!anchor) {
      const newAnchor = new ValorAiPlusAnchorV0({
        module_id: "valoraiplus_dashboard_anchor",
        btc_txid: "VALORAIPLUS_TX_DASHBOARD_001",
        merkle_root: "VALORCHAIN-G-MERKLE-ROOT-777Ξ",
        gillson_root_signature: "DG77.77X-Ξ",
        endpoint: "/api/anchor",
        update: 10000, // 10 seconds
      })
      setAnchor(newAnchor)
      setIsActive(true)
    }
  }

  const stopAnchor = () => {
    if (anchor) {
      anchor.stop()
      setAnchor(null)
      setIsActive(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-emerald-400">VALORAIPLUS® Universal Anchor V0</h2>
          <p className="text-muted-foreground mt-1">
            Secure blockchain broadcasting system with cryptographic verification
          </p>
        </div>
        <Badge variant={isActive ? "default" : "secondary"} className="text-lg px-4 py-2">
          {isActive ? (
            <>
              <Radio className="w-4 h-4 mr-2 animate-pulse" /> BROADCASTING
            </>
          ) : (
            <>
              <Radio className="w-4 h-4 mr-2" /> STANDBY
            </>
          )}
        </Badge>
      </div>

      {/* Control Panel */}
      <Card className="border-emerald-500/20 bg-card/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-emerald-400" />
            Anchor Control
          </CardTitle>
          <CardDescription>Start or stop the universal anchor broadcasting system</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <Button onClick={startAnchor} disabled={isActive} className="bg-emerald-600 hover:bg-emerald-700">
              <Radio className="w-4 h-4 mr-2" />
              Start Broadcasting
            </Button>
            <Button onClick={stopAnchor} disabled={!isActive} variant="destructive">
              Stop Broadcasting
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
            <div className="p-4 rounded-lg bg-background/50 border border-border">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-4 h-4 text-emerald-400" />
                <span className="text-sm text-muted-foreground">Total Broadcasts</span>
              </div>
              <div className="text-2xl font-bold text-emerald-400">{stats.total}</div>
            </div>

            <div className="p-4 rounded-lg bg-background/50 border border-border">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-4 h-4 text-emerald-400" />
                <span className="text-sm text-muted-foreground">Interval</span>
              </div>
              <div className="text-2xl font-bold">10s</div>
            </div>

            <div className="p-4 rounded-lg bg-background/50 border border-border">
              <div className="flex items-center gap-2 mb-2">
                <Radio className="w-4 h-4 text-emerald-400" />
                <span className="text-sm text-muted-foreground">Status</span>
              </div>
              <div className="text-2xl font-bold">
                {isActive ? (
                  <span className="text-emerald-400">ACTIVE</span>
                ) : (
                  <span className="text-muted-foreground">STANDBY</span>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Broadcast History */}
      <Card className="border-emerald-500/20 bg-card/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-400" />
            Recent Broadcasts
          </CardTitle>
          <CardDescription>Last 10 anchor broadcasts with cryptographic verification</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {broadcasts.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No broadcasts yet. Start the anchor to begin broadcasting.
              </div>
            ) : (
              broadcasts.map((broadcast, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg bg-background/50 border border-border hover:border-emerald-500/50 transition-colors"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-emerald-400 border-emerald-400">
                        {broadcast.valoraiplus_module_id}
                      </Badge>
                      <Badge variant="secondary">{new Date(broadcast.timestamp).toLocaleTimeString()}</Badge>
                    </div>
                  </div>
                  <div className="space-y-1 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">Digest:</span>
                      <code className="text-emerald-400 font-mono text-xs">{broadcast.digest.slice(0, 32)}...</code>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">BTC TX:</span>
                      <code className="text-xs font-mono">{broadcast.valoraiplus_btc_txid}</code>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">Merkle Root:</span>
                      <code className="text-xs font-mono">{broadcast.merkle_root}</code>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-muted-foreground">Signature:</span>
                      <code className="text-xs font-mono">{broadcast.gillson_root_signature}</code>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
