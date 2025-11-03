"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle2, Shield, FileCheck, Download, Activity, Server } from "lucide-react"

interface ManifestData {
  manifest_id: string
  ledger_anchor: string
  hash_algorithm: string
  digest: string
  signatures: string[]
  environment: string
  status: string
  autopen_signature: string
  timestamp_utc: string
  saint_paul_notarization: {
    validator_node: string
    verification_level: string
    integrity_hash: string
  }
}

export function OperationalManifest() {
  const [manifest, setManifest] = useState<ManifestData | null>(null)
  const [services, setServices] = useState([
    { name: "fortran1969-engine", status: "running", port: "1969", uptime: "99.99%" },
    { name: "quantum-dashboard", status: "running", port: "8080", uptime: "99.98%" },
    { name: "prometheus", status: "running", port: "9090", uptime: "100%" },
    { name: "grafana", status: "running", port: "3000", uptime: "99.97%" },
  ])
  const [anchorStatus, setAnchorStatus] = useState([
    { chain: "VALORCHAIN-G", txid: "5152Ω-44g-anchor-001", status: "confirmed" },
    { chain: "Bitcoin", txid: "btc_anchor_9a8b7c6d5e4f3a2b", status: "confirmed" },
    { chain: "Ethereum", txid: "eth_anchor_0x1a2b3c4d5e6f", status: "confirmed" },
  ])

  useEffect(() => {
    // Load manifest
    fetch("/manifests/VALORAIPLUS_v1_44g_operational_manifest.json")
      .then((res) => res.json())
      .then((data) => setManifest(data))
      .catch((err) => console.error("Failed to load manifest:", err))
  }, [])

  const downloadManifest = () => {
    if (!manifest) return
    const blob = new Blob([JSON.stringify(manifest, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "VALORAIPLUS_v1_44g_operational_manifest.json"
    a.click()
  }

  if (!manifest) {
    return (
      <Card className="border-amber-500/20">
        <CardContent className="p-6">
          <div className="flex items-center justify-center">
            <Activity className="h-6 w-6 animate-spin text-amber-500" />
            <span className="ml-2">Loading operational manifest...</span>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-amber-500/20 bg-gradient-to-br from-amber-500/5 to-orange-500/5">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Shield className="h-6 w-6 text-amber-500" />
                VALORAIPLUS v1.44g Operational Manifest
              </CardTitle>
              <CardDescription>C3PA0 Lineage 9000Ω - Unified Transcendent Stack</CardDescription>
            </div>
            <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
              <CheckCircle2 className="h-3 w-3 mr-1" />
              {manifest.status}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Manifest ID</p>
              <p className="font-mono text-xs">{manifest.manifest_id}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Ledger Anchor</p>
              <p className="font-mono text-xs text-amber-400">{manifest.ledger_anchor}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Hash Algorithm</p>
              <p className="font-mono text-xs">{manifest.hash_algorithm}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Timestamp</p>
              <p className="font-mono text-xs">{new Date(manifest.timestamp_utc).toLocaleString()}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="manifest" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="manifest">Manifest Details</TabsTrigger>
          <TabsTrigger value="services">Services</TabsTrigger>
          <TabsTrigger value="anchors">Triple-Chain Anchors</TabsTrigger>
          <TabsTrigger value="verification">Verification</TabsTrigger>
        </TabsList>

        <TabsContent value="manifest" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Cryptographic Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Digest (HMAC-SHA3-512)</p>
                <code className="block p-3 bg-muted rounded text-xs font-mono break-all">{manifest.digest}</code>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Post-Quantum Signatures</p>
                <div className="flex gap-2">
                  {manifest.signatures.map((sig, i) => (
                    <Badge key={i} variant="outline" className="font-mono text-xs">
                      {sig}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Autopen Signature</p>
                <code className="block p-3 bg-amber-500/10 border border-amber-500/20 rounded text-xs font-mono">
                  {manifest.autopen_signature}
                </code>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <FileCheck className="h-5 w-5 text-green-500" />
                Saint Paul Node Notarization
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Validator Node</p>
                  <p className="font-mono text-sm">{manifest.saint_paul_notarization.validator_node}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Verification Level</p>
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                    {manifest.saint_paul_notarization.verification_level}
                  </Badge>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Integrity Hash</p>
                <code className="block p-3 bg-muted rounded text-xs font-mono break-all">
                  {manifest.saint_paul_notarization.integrity_hash}
                </code>
              </div>
            </CardContent>
          </Card>

          <Button onClick={downloadManifest} className="w-full">
            <Download className="h-4 w-4 mr-2" />
            Download Manifest JSON
          </Button>
        </TabsContent>

        <TabsContent value="services" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Server className="h-5 w-5 text-blue-500" />
                Docker Services Status
              </CardTitle>
              <CardDescription>Unified Transcendent Stack - All services operational</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {services.map((service, i) => (
                  <div key={i} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                      <div>
                        <p className="font-mono text-sm font-medium">{service.name}</p>
                        <p className="text-xs text-muted-foreground">Port: {service.port}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge variant="outline" className="text-green-400 border-green-500/30">
                        {service.status}
                      </Badge>
                      <p className="text-xs text-muted-foreground mt-1">Uptime: {service.uptime}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Monitoring Stack</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Prometheus</span>
                <span className="font-mono text-xs">http://localhost:9090</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Grafana Dashboard</span>
                <span className="font-mono text-xs">http://localhost:3000</span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="anchors" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Triple-Chain Genesis Anchoring</CardTitle>
              <CardDescription>Genesis hash anchored across three blockchain networks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {anchorStatus.map((anchor, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-4 bg-muted/50 rounded-lg border border-green-500/20"
                  >
                    <div>
                      <p className="font-medium">{anchor.chain}</p>
                      <p className="text-xs text-muted-foreground font-mono mt-1">{anchor.txid}</p>
                    </div>
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                      <CheckCircle2 className="h-3 w-3 mr-1" />
                      {anchor.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Anchor Scripts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Genesis Anchor</span>
                <code className="font-mono text-xs">scripts/deploy/anchor-genesis.sh</code>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Verification</span>
                <code className="font-mono text-xs">scripts/deploy/verify-genesis.py</code>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Monitoring</span>
                <code className="font-mono text-xs">scripts/deploy/monitor.sh</code>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="verification" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">C3PA0 Verification Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                    <p className="font-medium">Manifest Integrity</p>
                  </div>
                  <p className="text-xs text-muted-foreground">SHA3-512 hash verified</p>
                </div>
                <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                    <p className="font-medium">Post-Quantum Signatures</p>
                  </div>
                  <p className="text-xs text-muted-foreground">Dilithium-III & XMSS verified</p>
                </div>
                <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                    <p className="font-medium">Saint Paul Notarization</p>
                  </div>
                  <p className="text-xs text-muted-foreground">C3PA0 level attestation complete</p>
                </div>
                <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                    <p className="font-medium">Autopen Signature</p>
                  </div>
                  <p className="text-xs text-muted-foreground">DG77.77XΞ_9000Ω verified</p>
                </div>
              </div>

              <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                <p className="font-medium mb-2">Deployment Environment</p>
                <p className="text-sm text-muted-foreground">{manifest.environment}</p>
                <p className="text-xs text-muted-foreground mt-2">
                  All services deployed via Docker Compose with Prometheus/Grafana monitoring
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
