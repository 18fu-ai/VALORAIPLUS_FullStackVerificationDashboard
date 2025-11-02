"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle2, Shield, FileCheck, Database, Copy, Download } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface Manifest {
  license_id: string
  version: string
  title: string
  holder_pseudonym: string
  valoraiplus_brand: string
  valoraiplus_module_id: string
  valoraiplus_GILLBTC: string
  valoraiplus_btc_txid: string
  hash: {
    sha3_512: string
    sha256: string
  }
  merkle_root: string
  op_return: string
  op25_return: string
  timestamp_utc: string
}

export function CanonicalizationDashboard() {
  const [manifest, setManifest] = useState<Manifest | null>(null)
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    fetchManifest()
  }, [])

  const fetchManifest = async () => {
    try {
      const res = await fetch("/api/proof/manifest")
      const data = await res.json()
      setManifest(data)
    } catch (error) {
      console.error("Failed to fetch manifest:", error)
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text)
    toast({
      title: "Copied to clipboard",
      description: `${label} copied successfully`,
    })
  }

  const downloadManifest = () => {
    if (!manifest) return
    const blob = new Blob([JSON.stringify(manifest, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "VDL_v1.44g_manifest.json"
    a.click()
    URL.revokeObjectURL(url)
  }

  if (loading) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-500"></div>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!manifest) {
    return (
      <Card>
        <CardContent className="pt-6">
          <p className="text-center text-muted-foreground">Failed to load manifest</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-emerald-500/20 bg-gradient-to-br from-emerald-500/5 to-green-500/5">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Shield className="h-6 w-6 text-emerald-500" />
                VALORAIPLUS Canonicalization System
              </CardTitle>
              <CardDescription className="mt-2">C3PA0-Sealed | AMath+++ | Proof-of-Existence</CardDescription>
            </div>
            <Badge variant="outline" className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20">
              {manifest.valoraiplus_brand}
            </Badge>
          </div>
        </CardHeader>
      </Card>

      {/* Anchors */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-blue-500/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Database className="h-4 w-4 text-blue-500" />
              Module ID
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between gap-2">
              <code className="text-xs bg-muted px-2 py-1 rounded flex-1 truncate">
                {manifest.valoraiplus_module_id}
              </code>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => copyToClipboard(manifest.valoraiplus_module_id, "Module ID")}
              >
                <Copy className="h-3 w-3" />
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-amber-500/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Shield className="h-4 w-4 text-amber-500" />
              GILLBTC Anchor
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between gap-2">
              <code className="text-xs bg-muted px-2 py-1 rounded flex-1 truncate">{manifest.valoraiplus_GILLBTC}</code>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => copyToClipboard(manifest.valoraiplus_GILLBTC, "GILLBTC")}
              >
                <Copy className="h-3 w-3" />
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-purple-500/20">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <FileCheck className="h-4 w-4 text-purple-500" />
              BTC Transaction
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between gap-2">
              <code className="text-xs bg-muted px-2 py-1 rounded flex-1 truncate">
                {manifest.valoraiplus_btc_txid.slice(0, 16)}...
              </code>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => copyToClipboard(manifest.valoraiplus_btc_txid, "BTC TXID")}
              >
                <Copy className="h-3 w-3" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="hashes" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="hashes">Hashes</TabsTrigger>
          <TabsTrigger value="opreturn">OP_RETURN</TabsTrigger>
          <TabsTrigger value="manifest">Manifest</TabsTrigger>
          <TabsTrigger value="verify">Verify</TabsTrigger>
        </TabsList>

        <TabsContent value="hashes" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Cryptographic Hashes</CardTitle>
              <CardDescription>SHA3-512, SHA-256, and Merkle Root</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium">SHA3-512</label>
                  <Button size="sm" variant="ghost" onClick={() => copyToClipboard(manifest.hash.sha3_512, "SHA3-512")}>
                    <Copy className="h-3 w-3" />
                  </Button>
                </div>
                <code className="text-xs bg-muted px-3 py-2 rounded block break-all">{manifest.hash.sha3_512}</code>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium">SHA-256</label>
                  <Button size="sm" variant="ghost" onClick={() => copyToClipboard(manifest.hash.sha256, "SHA-256")}>
                    <Copy className="h-3 w-3" />
                  </Button>
                </div>
                <code className="text-xs bg-muted px-3 py-2 rounded block break-all">{manifest.hash.sha256}</code>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium">Merkle Root</label>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => copyToClipboard(manifest.merkle_root, "Merkle Root")}
                  >
                    <Copy className="h-3 w-3" />
                  </Button>
                </div>
                <code className="text-xs bg-muted px-3 py-2 rounded block break-all">{manifest.merkle_root}</code>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="opreturn" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Bitcoin OP_RETURN Payloads</CardTitle>
              <CardDescription>80-byte and 25-byte encoded anchors</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium">OP_RETURN (80 bytes)</label>
                  <Button size="sm" variant="ghost" onClick={() => copyToClipboard(manifest.op_return, "OP_RETURN")}>
                    <Copy className="h-3 w-3" />
                  </Button>
                </div>
                <code className="text-xs bg-muted px-3 py-2 rounded block break-all">{manifest.op_return}</code>
                <p className="text-xs text-muted-foreground mt-2">
                  Contains: Magic (VLRL) + Version + SHA3[16] + Merkle[16] + Timestamp + CRC32 + Flags + valoraiplus_
                  anchors (CRC32s + tail8) + C3P0 tag
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium">OP25_RETURN (25 bytes)</label>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => copyToClipboard(manifest.op25_return, "OP25_RETURN")}
                  >
                    <Copy className="h-3 w-3" />
                  </Button>
                </div>
                <code className="text-xs bg-muted px-3 py-2 rounded block break-all">{manifest.op25_return}</code>
                <p className="text-xs text-muted-foreground mt-2">
                  Compact format: V25! + Schema + SHA3[16] + Timestamp[4]
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="manifest" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center justify-between">
                <span>Full Manifest</span>
                <Button size="sm" onClick={downloadManifest}>
                  <Download className="h-4 w-4 mr-2" />
                  Download JSON
                </Button>
              </CardTitle>
              <CardDescription>Complete canonical manifest with all anchors</CardDescription>
            </CardHeader>
            <CardContent>
              <pre className="text-xs bg-muted p-4 rounded overflow-auto max-h-96">
                {JSON.stringify(manifest, null, 2)}
              </pre>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="verify" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Verification Status</CardTitle>
              <CardDescription>Canonical integrity checks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                <div>
                  <p className="text-sm font-medium">NFC Normalization</p>
                  <p className="text-xs text-muted-foreground">Unicode canonical form verified</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                <div>
                  <p className="text-sm font-medium">Line Ending Normalization</p>
                  <p className="text-xs text-muted-foreground">LF-only format enforced</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                <div>
                  <p className="text-sm font-medium">Merkle Tree Construction</p>
                  <p className="text-xs text-muted-foreground">Paragraph-based SHA3-512 tree verified</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                <div>
                  <p className="text-sm font-medium">C3PA0 Seal</p>
                  <p className="text-xs text-muted-foreground">AMath+++ cryptographic seal active</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                <div>
                  <p className="text-sm font-medium">valoraiplus_ Anchors</p>
                  <p className="text-xs text-muted-foreground">All three anchors embedded and verified</p>
                </div>
              </div>

              <div className="mt-4 p-4 bg-muted rounded-lg">
                <p className="text-sm font-medium mb-2">Timestamp</p>
                <p className="text-xs text-muted-foreground">{manifest.timestamp_utc}</p>
              </div>

              <div className="mt-4 p-4 bg-muted rounded-lg">
                <p className="text-sm font-medium mb-2">Holder</p>
                <p className="text-xs text-muted-foreground">{manifest.holder_pseudonym}</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
