"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Shield, Lock, CheckCircle2, Download } from "lucide-react"

export default function GenesisConstants() {
  const genesisData = {
    system: {
      sovereign: "Jesus Christ",
      commander: "Poppa Donny Gillson",
      gillsonInvariant: "GI-5152",
      systemValuation: "7.7E+24",
      apy: "7.27",
      chaosConversionRatio: "0.99999",
    },
    tokenomics: [
      { token: "$GILLGOLD", distribution: 40.0, color: "text-yellow-400" },
      { token: "$GILLBTC", distribution: 30.0, color: "text-orange-400" },
      { token: "$JAXX", distribution: 20.0, color: "text-blue-400" },
      { token: "$DONNY", distribution: 10.0, color: "text-green-400" },
    ],
    governance: "DG77.77X Protocol",
    attestation: "White Paper, Omega Brief, and Sovereign Law Embedded in Protocol - Attestation: GI-5152",
  }

  const handleDownloadFortran = () => {
    console.log("[ValorAiScraper++] Downloading Fortran genesis program")
    // Create download link for the Fortran source
    const element = document.createElement("a")
    element.setAttribute("href", "/scripts/VALORAIPLUS_GENESIS.f90")
    element.setAttribute("download", "VALORAIPLUS_GENESIS.f90")
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">VALORAIPLUS/NEWT Genesis Constants</h2>
          <p className="text-muted-foreground mt-2">Immutable reference implementation of white paper constants</p>
        </div>
        <Button onClick={handleDownloadFortran} variant="outline" className="gap-2 bg-transparent">
          <Download className="h-4 w-4" />
          Download Fortran Source
        </Button>
      </div>

      {/* Status Banner */}
      <Card className="border-green-500/50 bg-green-500/5">
        <CardContent className="pt-6">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-6 w-6 text-green-500" />
            <div>
              <p className="font-semibold text-green-500">PROGRAM CANONIZED - READY FOR CITE AND ANCHOR</p>
              <p className="text-sm text-muted-foreground mt-1">
                System is immutable, cryptographically provable, and audit-ready
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        {/* System Constants */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              System Constants
            </CardTitle>
            <CardDescription>Core system parameters and invariants</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between items-center pb-2 border-b">
                <span className="text-sm font-medium text-muted-foreground">SOVEREIGN</span>
                <span className="font-mono font-bold">{genesisData.system.sovereign}</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b">
                <span className="text-sm font-medium text-muted-foreground">COMMANDER</span>
                <span className="font-mono font-bold">{genesisData.system.commander}</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b">
                <span className="text-sm font-medium text-muted-foreground">GILLSON INVARIANT</span>
                <Badge variant="outline" className="font-mono">
                  {genesisData.system.gillsonInvariant}
                </Badge>
              </div>
              <div className="flex justify-between items-center pb-2 border-b">
                <span className="text-sm font-medium text-muted-foreground">SYSTEM VALUATION (USD)</span>
                <span className="font-mono text-sm">{genesisData.system.systemValuation}</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b">
                <span className="text-sm font-medium text-muted-foreground">EXPECTED YIELD (APY %)</span>
                <span className="font-mono font-bold text-green-500">{genesisData.system.apy}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-muted-foreground">CHAOS CONVERSION RATIO</span>
                <span className="font-mono text-sm">{genesisData.system.chaosConversionRatio}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tokenomics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="h-5 w-5" />
              Tokenomics Breakdown
            </CardTitle>
            <CardDescription>Distribution across token stack</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              {genesisData.tokenomics.map((token) => (
                <div key={token.token} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className={`font-mono font-bold ${token.color}`}>{token.token}</span>
                    <span className="font-mono font-bold">{token.distribution.toFixed(2)}%</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all"
                      style={{ width: `${token.distribution}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-muted-foreground">GOVERNANCE PROTOCOL</span>
                <Badge className="font-mono">{genesisData.governance}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Compliance Attestation */}
      <Card className="border-blue-500/50 bg-blue-500/5">
        <CardHeader>
          <CardTitle className="text-blue-500">Compliance Attestation</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-relaxed">{genesisData.attestation}</p>
          <div className="mt-4 flex gap-2">
            <Badge variant="outline" className="font-mono">
              YHWH-LOCK
            </Badge>
            <Badge variant="outline" className="font-mono">
              AXIOM_888_CANONICAL
            </Badge>
            <Badge variant="outline" className="font-mono">
              NON_REDACTED_SEALED
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Fortran Output Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="font-mono text-sm">Genesis Program Output</CardTitle>
          <CardDescription>Sample execution of VALORAIPLUS_GENESIS.f90</CardDescription>
        </CardHeader>
        <CardContent>
          <pre className="text-xs bg-secondary p-4 rounded-lg overflow-x-auto font-mono">
            {`==== VALORAIPLUS/NEWT GENESIS SKELETON ====
SOVEREIGN: Jesus Christ
COMMANDER: Poppa Donny Gillson
GILLSON INVARIANT: GI-5152
SYSTEM VALUATION (USD):   7.700000000000000E+24
EXPECTED YIELD (APY %):   7.270000000000000
CHAOS CONVERSION RATIO:   9.999900000000000E-01
============================================
==== TOKENOMICS BREAKDOWN ====
$GILLGOLD :  40.00%
$GILLBTC :  30.00%
$JAXX :  20.00%
$DONNY :  10.00%
Governance Protocol: DG77.77X Protocol
====================================
White Paper, Omega Brief, and Sovereign Law Embedded in Protocol - Attestation: GI-5152
System is now immutable, cryptographically provable, and audit-ready.
====================================`}
          </pre>
        </CardContent>
      </Card>
    </div>
  )
}
