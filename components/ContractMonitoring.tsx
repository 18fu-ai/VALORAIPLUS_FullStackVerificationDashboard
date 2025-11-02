"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Activity, TrendingUp, AlertTriangle, CheckCircle2, Clock } from "lucide-react"

interface ContractEvent {
  id: string
  contract: string
  event: string
  timestamp: string
  data: Record<string, any>
  status: "success" | "pending" | "failed"
}

export function ContractMonitoring() {
  const [events, setEvents] = useState<ContractEvent[]>([
    {
      id: "1",
      contract: "GILLBTC",
      event: "Transfer",
      timestamp: "2 min ago",
      data: { from: "0x1234...5678", to: "0x8765...4321", amount: "100.00" },
      status: "success",
    },
    {
      id: "2",
      contract: "ValueGuard",
      event: "Staked",
      timestamp: "5 min ago",
      data: { user: "0x9876...1234", amount: "500.00" },
      status: "success",
    },
    {
      id: "3",
      contract: "NEWT_Controller",
      event: "TrimbleTrapUpdated",
      timestamp: "8 min ago",
      data: { newState: "ACTIVE" },
      status: "success",
    },
    {
      id: "4",
      contract: "NEWT_Controller",
      event: "EvidenceNodeMinted",
      timestamp: "12 min ago",
      data: { recipient: "0x5555...6666", gillbtc: "250.00", vlpx: "1000.00" },
      status: "success",
    },
  ])

  const [contractStats, setContractStats] = useState({
    totalTransactions: 1247,
    activeContracts: 5,
    trimbleTrapState: "ACTIVE",
    totalStaked: "15,420.18",
  })

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setContractStats((prev) => ({
        ...prev,
        totalTransactions: prev.totalTransactions + Math.floor(Math.random() * 3),
      }))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "success":
        return <CheckCircle2 className="h-4 w-4 text-green-500" />
      case "pending":
        return <Clock className="h-4 w-4 text-yellow-500" />
      case "failed":
        return <AlertTriangle className="h-4 w-4 text-red-500" />
      default:
        return null
    }
  }

  const getContractBadgeColor = (contract: string) => {
    const colors: Record<string, string> = {
      GILLBTC: "default",
      VLPX: "secondary",
      ValueGuard: "outline",
      NEWT_Controller: "destructive",
      Registry: "default",
    }
    return colors[contract] || "default"
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{contractStats.totalTransactions.toLocaleString()}</div>
            <div className="flex items-center text-xs text-muted-foreground mt-1">
              <TrendingUp className="h-3 w-3 mr-1" />
              <span>Live monitoring</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Active Contracts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{contractStats.activeContracts}</div>
            <div className="flex items-center text-xs text-muted-foreground mt-1">
              <Activity className="h-3 w-3 mr-1" />
              <span>All operational</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Trimble Trap</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{contractStats.trimbleTrapState}</div>
            <div className="flex items-center text-xs text-green-600 mt-1">
              <CheckCircle2 className="h-3 w-3 mr-1" />
              <span>Operational</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Staked</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{contractStats.totalStaked}</div>
            <div className="text-xs text-muted-foreground mt-1">GILLBTC in vault</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Real-Time Contract Events
          </CardTitle>
          <CardDescription>Live monitoring of all NEWT system contract events</CardDescription>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[400px] pr-4">
            <div className="space-y-3">
              {events.map((event) => (
                <div
                  key={event.id}
                  className="flex items-start gap-3 p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
                >
                  <div className="mt-0.5">{getStatusIcon(event.status)}</div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge variant={getContractBadgeColor(event.contract) as any}>{event.contract}</Badge>
                      <span className="font-semibold text-sm">{event.event}</span>
                      <span className="text-xs text-muted-foreground ml-auto">{event.timestamp}</span>
                    </div>
                    <div className="text-xs text-muted-foreground font-mono">
                      {Object.entries(event.data).map(([key, value]) => (
                        <div key={key}>
                          <span className="text-foreground">{key}:</span> {value}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Contract Health Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {["GILLBTC Anchor", "VLPX Lubricant", "VALORCHAIN_G Registry", "NEWT Controller", "ValueGuard Vault"].map(
              (contract) => (
                <div key={contract} className="flex items-center justify-between">
                  <span className="text-sm">{contract}</span>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-xs text-muted-foreground">Healthy</span>
                  </div>
                </div>
              ),
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Network Statistics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Gas Price:</span>
              <span className="font-mono">25 gwei</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Block Number:</span>
              <span className="font-mono">18,234,567</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Network:</span>
              <Badge variant="outline">Sepolia Testnet</Badge>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Confirmation Time:</span>
              <span className="font-mono">~15s</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
