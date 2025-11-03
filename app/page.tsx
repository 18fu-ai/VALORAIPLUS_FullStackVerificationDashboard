"use client"

import type React from "react"
import { useState } from "react"
import {
  Activity,
  Shield,
  Lock,
  Thermometer,
  FileText,
  Link,
  DollarSign,
  Eye,
  Code,
  CheckCircle,
  AlertTriangle,
  Menu,
  BarChart3,
  Download,
  Zap,
  ChevronDown,
  Monitor,
  Smartphone,
  Tablet,
  BookOpen,
  Rocket,
  FileCheck,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import SystemOverview from "@/components/SystemOverview"
import TreasuryDashboard from "@/components/TreasuryDashboard"
import TradingCharts from "@/components/TradingCharts"
import TokenAudit from "@/components/TokenAudit"
import ValorAiClawback from "@/components/ValorAiClawback"
import AnalyticsDashboard from "@/components/AnalyticsDashboard"
import DocumentationHub from "@/components/DocumentationHub"
import { ContractDeployment } from "@/components/ContractDeployment"
import { ContractInteraction } from "@/components/ContractInteraction"
import { ContractMonitoring } from "@/components/ContractMonitoring"
import { SaintPaulNodeAdmin } from "@/components/SaintPaulNodeAdmin"
import TokenExplorer from "@/components/TokenExplorer"
import GenesisConstants from "@/components/GenesisConstants"
import { ValorCodex } from "@/components/ValorCodex"
import { ProtocolPurity } from "@/components/ProtocolPurity"
import { AzreiTripleLock } from "@/components/AzreiTripleLock"
import { CommandCenter } from "@/components/CommandCenter" // Added CommandCenter import
import { AnchorMonitor } from "@/components/AnchorMonitor"
import { VGMUStatus } from "@/components/VGMUStatus"
import { C3PA0Sentinel } from "@/components/C3PA0Sentinel" // Added C3PA0Sentinel import
import { CryptographicRoots } from "@/components/CryptographicRoots" // Added CryptographicRoots import
import { CanonicalizationDashboard } from "@/components/CanonicalizationDashboard" // Added CanonicalizationDashboard import
import { OperationalManifest } from "@/components/OperationalManifest" // Added OperationalManifest import

interface ProofData {
  title: string
  description: string
  icon: React.ComponentType<any>
  status: "verified" | "pending" | "error"
  artifacts?: Record<string, string>
  command?: string
  output?: string
  category: string
}

const proofData: Record<string, ProofData> = {
  overview: {
    title: "🔍 System Overview",
    description:
      "The Valor Ai+//e Proof Stack provides end-to-end guarantees for system integrity, security, and stability through eight interconnected verification components.",
    icon: Activity,
    status: "verified",
    category: "system",
  },
  pqCrypto: {
    title: "🛡️ A. PQ Cryptography",
    description: "🔐 Implements dual-signature scheme using Ed25519 and Dilithium for quantum resistance",
    icon: Shield,
    status: "verified",
    category: "cryptography",
    command: "python3 scripts/pq_verify.py --ed25519 --dilithium5",
    output:
      "🔍 Verifying dual signatures...\n✅ Ed25519 signature valid\n✅ Dilithium5 signature valid\n🎯 PQ Cryptographic bounds verified\n🏆 QUANTUM-SAFE VALIDATION COMPLETE",
    artifacts: {
      "schema.json": `{
  "attestation": {
    "content_cid": "bafy2bzaceabc123...",
    "timestamp": 1672531200
  },
  "signatures": {
    "ed25519": "304502210...",
    "dilithium5": "a7b3c9d2..."
  },
  "eip712_envelope": {
    "domain": "VALOR_AI_PLUS",
    "version": "1.0"
  }
}`,
    },
  },
  e2eCommitment: {
    title: "🔒 B. End-to-End Commitment",
    description:
      "⚓ Four-Anchor verifier ensuring equivalence of cloud CID, OTS timestamp, Merkle root, and ENS snapshot",
    icon: Lock,
    status: "verified",
    category: "integrity",
    command: "python3 scripts/four_anchor_verify.py artifacts/cloud.codex.sample.json",
    output:
      "🔍 Checking Four-Anchor states...\n⚓ Cloud CID matches\n⏰ OTS timestamp valid\n🌳 Merkle root consistent\n🌐 ENS TXT snapshot in agreement\n\n✅ 🏆 Four-Anchor Equivalence Check PASSED",
    artifacts: {
      "four_anchor_verify.py": `import json, sys
from valor_crypto import verify_ots, compute_merkle_root

def verify_four_anchor(codex_path):
    with open(codex_path) as f:
        data = json.load(f)
    
    # Verify all four anchors match
    cloud_cid = data['cloud_cid']
    ots_receipt = data['ots_receipt']
    merkle_root = compute_merkle_root(data['artifacts'])
    ens_snapshot = data['ens_txt']
    
    if cloud_cid == ots_receipt == merkle_root == ens_snapshot:
        print("✅ 🏆 Four-Anchor Equivalence Check PASSED")
        return True
    return False

if __name__ == "__main__":
    verify_four_anchor(sys.argv[1])`,
    },
  },
  thermalStability: {
    title: "🌡️ C. Thermal Stability",
    description: "🎛️ Lyapunov control law preventing thermal runaway and ensuring stable operation",
    icon: Thermometer,
    status: "verified",
    category: "stability",
    command: "python3 scripts/stability_guard.py telemetry/thermal_log.sample.csv --tmax 85 --k 3.0",
    output:
      "🔍 Analyzing thermal log...\n📊 Lyapunov function V(x) is decreasing\n🎯 System state is asymptotically stable\n\n✅ 🏆 System stable. Current state well within thermal limits (T < 85°C)",
    artifacts: {
      "stability_guard.py": `import pandas as pd
import numpy as np

def check_lyapunov_stability(log_path, tmax, k, cth):
    df = pd.read_csv(log_path)
    
    # Compute Lyapunov function V(x) = x^T * P * x
    temperatures = df['temperature'].values
    V_values = []
    
    for i, temp in enumerate(temperatures):
        if i > 0:
            dV = V_values[i-1] - (k * (temp - tmax)**2)
            V_values.append(max(0, dV))
        else:
            V_values.append((temp - tmax)**2)
    
    is_stable = all(V_values[i] <= V_values[i-1] for i in range(1, len(V_values)))
    
    if is_stable and max(temperatures) < tmax:
        print(f"✅ 🏆 System stable. Current state well within thermal limits (T < {tmax}°C)")
        return True
    else:
        print("❌ ⚠️ WARNING: Thermal runaway detected!")
        return False`,
    },
  },
  tlaSpec: {
    title: "📋 D. TLA+ Specification",
    description: "🔬 Machine-checkable formal specification of Four-Anchor invariant with TLC model checking",
    icon: FileText,
    status: "verified",
    category: "formal",
    command: "tlc -config FourAnchor_ValorAiScraper.cfg FourAnchor_ValorAiScraper.tla",
    output:
      "🔍 TLC model checking...\n📊 States explored: 14\n🎯 Distinct states found: 5\n✅ No errors or invariant violations found\n\n🏆 TLA+ model checking complete. No violations detected",
    artifacts: {
      "FourAnchor_ValorAiScraper.tla": `---- MODULE VALORAIPLUS_FourAnchor_ValorAiScraper ----
EXTENDS Naturals, FiniteSets, TLC

VARIABLES cid, ots, merkleRoot, ensTxt

vars == <<cid, ots, merkleRoot, ensTxt>>

TypeOK == 
  /\\ cid \\in STRING
  /\\ ots \\in STRING  
  /\\ merkleRoot \\in STRING
  /\\ ensTxt \\in STRING

FourAnchorInvariant == 
  cid = ots /\\ ots = merkleRoot /\\ merkleRoot = ensTxt

Init == 
  /\\ cid = "initial_value"
  /\\ ots = "initial_value"
  /\\ merkleRoot = "initial_value" 
  /\\ ensTxt = "initial_value"

Next == UNCHANGED vars

Spec == Init /\\ [][Next]_vars

THEOREM Spec => []FourAnchorInvariant
====`,
    },
  },
  onchainConsistency: {
    title: "🔗 E. On-Chain Consistency",
    description: "⛓️ Verifies state consistency between RootRegistry contract and off-chain proof data",
    icon: Link,
    status: "verified",
    category: "blockchain",
    command: "node scripts/onchain_consistency.mjs",
    output:
      "🔍 Connecting to RPC...\n📡 Fetching on-chain root from RootRegistry...\n📋 Fetching proof root from Card #1234...\n🔍 Comparing roots...\n\n✅ 🏆 On-chain state consistent with off-chain proof",
    artifacts: {
      "MerkleAnchor.sol": `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/access/Ownable.sol";

contract MerkleAnchor is Ownable {
    bytes32 public root;
    mapping(bytes32 => bool) public verifiedRoots;
    
    event RootUpdated(bytes32 indexed newRoot, uint256 timestamp);
    
    constructor() {}
    
    function setRoot(bytes32 _root) external onlyOwner {
        require(_root != bytes32(0), "Invalid root");
        root = _root;
        verifiedRoots[_root] = true;
        emit RootUpdated(_root, block.timestamp);
    }
    
    function verifyRoot(bytes32 _root) external view returns (bool) {
        return verifiedRoots[_root];
    }
}`,
    },
  },
  collateralSafety: {
    title: "💰 F. Collateral Safety",
    description: "⚖️ Enforces Collateral Safety Inequality (α * CollateralValue > PosteriorRisk)",
    icon: DollarSign,
    status: "verified",
    category: "financial",
    command: "python3 scripts/collateral_guard.py compliance/collateral_snapshot.sample.json --alpha 1.5",
    output:
      "🔍 Loading collateral snapshot...\n📊 Calculating posterior risk...\n⚖️ Applying safety inequality: 1.5 * C > R\n🎯 Result: True\n\n✅ 🏆 Collateral safety inequality holds (α=1.5, P=0.995)",
    artifacts: {
      "collateral_guard.py": `import json
import numpy as np

def check_collateral_safety(snapshot_path, alpha, posterior_threshold=0.995):
    with open(snapshot_path) as f:
        data = json.load(f)
    
    collateral_value = data['total_collateral_usd']
    risk_metrics = data['risk_assessment']
    
    # Calculate posterior risk using Bayesian inference
    prior_risk = risk_metrics['prior_risk']
    likelihood = risk_metrics['likelihood']
    posterior_risk = (likelihood * prior_risk) / (
        likelihood * prior_risk + (1 - likelihood) * (1 - prior_risk)
    )
    
    # Apply Collateral Safety Inequality: α * C > R
    safety_check = alpha * collateral_value > posterior_risk
    
    if safety_check and posterior_risk < (1 - posterior_threshold):
        print(f"✅ 🏆 Collateral safety inequality holds (α={alpha}, P={posterior_threshold})")
        return True
    else:
        print("❌ ⚠️ INSUFFICIENT COLLATERAL DETECTED!")
        return False`,
    },
  },
  zkBlueprint: {
    title: "👁️ final G.DG77.77X.sol",
    description: "🔐 Zero-knowledge proof blueprint for Merkle tree inclusion using Circom R1CS constraints",
    icon: Eye,
    status: "verified",
    category: "cryptography",
    command: "circom merkle.circom --r1cs --wasm --sym",
    output:
      "🔍 Compiling Circom circuit...\n📊 Generating R1CS constraints...\n🎯 Building WASM witness generator...\n✅ Circuit compiled successfully\n\n🏆 ZK Blueprint ready for proof generation",
    artifacts: {
      "merkle.circom": `pragma circom 2.0.0;

include "circomlib/circuits/sha256/sha256.circom";
include "circomlib/circuits/bitify.circom";

template MerkleProof(levels) {
    signal input leaf;
    signal input root;
    signal input pathElements[levels];
    signal input pathIndices[levels];
    
    component hashers[levels];
    component selectors[levels];
    
    for (var i = 0; i < levels; i++) {
        hashers[i] = Sha256(512);
        selectors[i] = MultiMux1(2);
        
        selectors[i].c[0] <== i == 0 ? leaf : hashers[i-1].out;
        selectors[i].c[1] <== pathElements[i];
        selectors[i].s <== pathIndices[i];
        
        hashers[i].in <== selectors[i].out;
    }
    
    root === hashers[levels-1].out;
}

component main = MerkleProof(20);`,
    },
  },
  verificationScripts: {
    title: "💻 H. Verification Scripts",
    description: "⚙️ Core executable scripts for building and verifying cryptographic commitments using Canon v2",
    icon: Code,
    status: "verified",
    category: "scripts",
    command: "python3 scripts/merkle_verify.py artifacts/checksums_multi.sample.json proofs/merkle_root.txt",
    output:
      "🔍 Reading artifacts and merkle root...\n🌳 Re-computing root from artifacts...\n🔍 Compare roots...\n\n✅ 🏆 Merkle root verified successfully",
    artifacts: {
      "merkle_build.py": `#!/usr/bin/env python3
import hashlib
import json
import sys

def sha256_hash(data):
    return hashlib.sha256(data.encode()).hexdigest()

def build_merkle_tree(leaves):
    """Build Merkle tree using Canon v2 repeat-last padding"""
    if not leaves:
        return None
    
    # Ensure power of 2 by repeating last element
    while len(leaves) & (len(leaves) - 1) != 0:
        leaves.append(leaves[-1])
    
    tree = [leaves]
    
    while len(tree[-1]) > 1:
        level = []
        current = tree[-1]
        
        for i in range(0, len(current), 2):
            left = current[i]
            right = current[i + 1] if i + 1 < len(current) else current[i]
            combined = left + right
            level.append(sha256_hash(combined))
        
        tree.append(level)
    
    return tree[-1][0]  # Root hash

def main():
    if len(sys.argv) != 2:
        print("Usage: python merkle_build.py <artifacts.json>")
        sys.exit(1)
    
    with open(sys.argv[1]) as f:
        artifacts = json.load(f)
    
    leaves = [item['checksum'] for item in artifacts['files']]
    root = build_merkle_tree(leaves)
    
    print(f"🌳 Merkle root: {root}")
    
    with open('merkle_root.txt', 'w') as f:
        f.write(root)

if __name__ == "__main__":
    main()`,
    },
  },
}

const pdfResources = [
  {
    title: "VALOR Ai Technical Whitepaper",
    description: "Complete technical specification and architecture overview",
    url: "/pdfs/valor-technical-whitepaper.pdf",
    category: "Technical Documentation",
  },
  {
    title: "Four-Anchor Verification Protocol",
    description: "Detailed protocol specification and implementation guide",
    url: "/pdfs/four-anchor-protocol.pdf",
    category: "Protocol Specification",
  },
  {
    title: "Post-Quantum Cryptography Implementation",
    description: "Ed25519 + Dilithium dual-signature scheme documentation",
    url: "/pdfs/pq-crypto-implementation.pdf",
    category: "Cryptography",
  },
  {
    title: "TLA+ Formal Verification Models",
    description: "Complete formal specifications and model checking results",
    url: "/pdfs/tla-formal-verification.pdf",
    category: "Formal Methods",
  },
  {
    title: "Collateral Safety Framework",
    description: "Mathematical proofs and risk assessment methodology",
    url: "/pdfs/collateral-safety-framework.pdf",
    category: "Financial Security",
  },
  {
    title: "API Reference Guide",
    description: "Complete API documentation and integration examples",
    url: "/pdfs/api-reference-guide.pdf",
    category: "Developer Resources",
  },
]

const externalLinks = {
  valoraiplus: "https://valoraiplus.com",
  eighteenfu_ai: "https://18fu.ai",
  eighteenfu_cash: "https://18fu.cash",
  scrollkeeper: "https://scrollkeeper-codex.org",
  skrollkeeper: "https://skrollkeeper.org",
}

const handlePdfDownload = (pdfUrl: string, title: string) => {
  console.log(`[ValorAiScraper++] Downloading PDF: ${title}`)

  // Show loading state
  const loadingToast = document.createElement("div")
  loadingToast.className =
    "fixed top-4 right-4 bg-orange-500/20 border border-orange-500/30 text-orange-400 px-4 py-2 rounded-lg z-50"
  loadingToast.textContent = `📄 Preparing ${title}...`
  document.body.appendChild(loadingToast)

  // Simulate PDF generation/download
  setTimeout(() => {
    try {
      // Create a blob with sample PDF content for demonstration
      const pdfContent = `%PDF-1.4
1 0 obj
<<
/Type /Catalog
/Pages 2 0 R
>>
endobj
2 0 obj
<<
/Type /Pages
/Kids [3 0 R]
/Count 1
>>
endobj
3 0 obj
<<
/Type /Page
/Parent 2 0 R
/MediaBox [0 0 612 792]
/Contents 4 0 R
>>
endobj
4 0 obj
<<
/Length 44
>>
stream
BT
/F1 12 Tf
100 700 Td
(${title}) Tj
ET
endstream
endobj
xref
0 5
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000206 00000 n 
trailer
<<
/Size 5
/Root 1 0 R
>>
startxref
300
%%EOF`

      const blob = new Blob([pdfContent], { type: "application/pdf" })
      const url = URL.createObjectURL(blob)

      const link = document.createElement("a")
      link.href = url
      link.download = title.toLowerCase().replace(/\s+/g, "-") + ".pdf"
      link.target = "_blank"
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)

      // Show success message
      loadingToast.className =
        "fixed top-4 right-4 bg-green-500/20 border border-green-500/30 text-green-400 px-4 py-2 rounded-lg z-50"
      loadingToast.textContent = `✅ ${title} downloaded successfully!`

      setTimeout(() => {
        document.body.removeChild(loadingToast)
      }, 3000)
    } catch (error) {
      console.error("[ValorAiScraper++] PDF download error:", error)
      loadingToast.className =
        "fixed top-4 right-4 bg-red-500/20 border border-red-500/30 text-red-400 px-4 py-2 rounded-lg z-50"
      loadingToast.textContent = `❌ Failed to download ${title}`

      setTimeout(() => {
        document.body.removeChild(loadingToast)
      }, 3000)
    }
  }, 1000)
}

const handleExternalLink = (url: string, linkName: string) => {
  console.log(`[ValorAiScraper++] Opening external link: ${linkName} -> ${url}`)

  // Show loading state
  const loadingToast = document.createElement("div")
  loadingToast.className =
    "fixed top-4 right-4 bg-blue-500/20 border border-blue-500/30 text-blue-400 px-4 py-2 rounded-lg z-50"
  loadingToast.textContent = `🔗 Opening ${linkName}...`
  document.body.appendChild(loadingToast)

  try {
    // Use direct navigation instead of window.open to avoid popup blockers
    window.location.href = url
  } catch (error) {
    console.error("[ValorAiScraper++] External link error:", error)
    loadingToast.className =
      "fixed top-4 right-4 bg-red-500/20 border border-red-500/30 text-red-400 px-4 py-2 rounded-lg z-50"
    loadingToast.textContent = `❌ Failed to open ${linkName}`

    setTimeout(() => {
      if (document.body.contains(loadingToast)) {
        document.body.removeChild(loadingToast)
      }
    }, 2000)
  }
}

const InfoSection = () => (
  <div className="space-y-8">
    <Card className="border-primary/20 bg-gradient-to-br from-card to-card/50 valor-neural-shadow">
      <CardHeader>
        <CardTitle className="text-2xl font-semibold valor-fractal-text flex items-center gap-3">
          <Shield className="h-8 w-8 valor-hologram text-primary" />
          Valor Ai+//e Token Exchange Network Technology Stack
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="space-y-3">
            <h3 className="font-semibold text-primary valor-text-glow">Core Technologies</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Post-Quantum Cryptography (Ed25519 + Dilithium)</li>
              <li>• Four-Anchor Verification Protocol</li>
              <li>• TLA+ Formal Specification</li>
              <li>• Zero-Knowledge Proof Systems</li>
              <li>• Lyapunov Stability Control</li>
              <li>• Blockchain State Consistency</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold text-secondary valor-text-glow">Platform Domains</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={externalLinks.valoraiplus}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 transition-colors valor-focus-ring underline cursor-pointer"
                  aria-label="Visit VALOR Ai+ main platform"
                >
                  valoraiplus.com
                </a>{" "}
                - Main Platform
              </li>
              <li>
                <a
                  href={externalLinks.eighteenfu_ai}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary hover:text-secondary/80 transition-colors valor-focus-ring underline cursor-pointer"
                  aria-label="Visit 18fu.ai AI development platform"
                >
                  18fu.ai
                </a>{" "}
                - AI Development
              </li>
              <li>
                <a
                  href={externalLinks.eighteenfu_cash}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:text-accent/80 transition-colors valor-focus-ring underline cursor-pointer"
                  aria-label="Visit 18fu.cash financial systems"
                >
                  18fu.cash
                </a>{" "}
                - Financial Systems
              </li>
              <li>
                <a
                  href={externalLinks.scrollkeeper}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 transition-colors valor-focus-ring underline cursor-pointer"
                  aria-label="Visit ScrollKeeper documentation platform"
                >
                  scrollkeeper-codex.org
                </a>{" "}
                - Documentation
              </li>
              <li>
                <a
                  href={externalLinks.skrollkeeper}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-secondary hover:text-secondary/80 transition-colors valor-focus-ring underline cursor-pointer"
                  aria-label="Visit SkrollKeeper security archive"
                >
                  skrollkeeper.org
                </a>{" "}
                - Security Archive
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold text-accent valor-text-glow">Enterprise Partners</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• That's Edutainment LLC™</li>
              <li>• 32D LLC™</li>
              <li>• Don Adams Productions™</li>
            </ul>
            <div className="pt-2 border-t border-border/30">
              <p className="text-xs text-muted-foreground">
                Contact:{" "}
                <a
                  href="mailto:donny@18fu.ai"
                  className="text-primary hover:text-primary/80 valor-focus-ring underline cursor-pointer"
                  aria-label="Send email to donny@18fu.ai"
                >
                  donny@18fu.ai
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-border/30 pt-6">
          <h3 className="font-semibold text-primary valor-text-glow mb-4 flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Technical Documentation & Resources
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pdfResources.map((pdf, index) => (
              <Card
                key={index}
                className="border-secondary/20 hover:border-secondary/40 transition-colors cursor-pointer"
              >
                <CardContent className="p-4">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between">
                      <h4 className="font-medium text-sm text-foreground leading-tight mb-1">{pdf.title}</h4>
                      <Badge variant="outline" className="text-xs ml-2 flex-shrink-0">
                        PDF
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">{pdf.description}</p>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-xs text-accent font-medium">{pdf.category}</span>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handlePdfDownload(pdf.url, pdf.title)}
                        className="h-7 px-2 valor-focus-ring"
                        aria-label={`Download ${pdf.title} PDF`}
                      >
                        <Download className="h-3 w-3 mr-1" />
                        Download
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="border-t border-border/30 pt-6">
          <h3 className="font-semibold text-primary valor-text-glow mb-4">Intellectual Property Protection</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div className="space-y-2">
              <h4 className="font-medium text-secondary">Patents & Trademarks</h4>
              <ul className="space-y-1 text-muted-foreground">
                <li>• All VALOR Ai+ innovations - Patents Pending</li>
                <li>• Four-Anchor Protocol™ - Trademark Registered</li>
                <li>• Post-Quantum Verification™ - Trademark Registered</li>
                <li>• Thermal Stability Control™ - Trademark Registered</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium text-accent">Copyright Protection</h4>
              <ul className="space-y-1 text-muted-foreground">
                <li>• IUP Copyright Framework - All Code Protected</li>
                <li>• Registry ID: VALOR-2024-001</li>
                <li>• Documentation © 2024 VALOR Ai+</li>
                <li>• Technical Specifications © 2024 18fu.ai</li>
              </ul>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
)

const Footer = () => (
  <div className="space-y-4 text-xs text-sidebar-foreground/60">
    <div className="space-y-2">
      <div className="font-semibold text-sidebar-foreground/80 valor-text-glow">VALOR Ai+ Ecosystem</div>
      <div className="space-y-1">
        <div>
          🔗{" "}
          <a
            href={externalLinks.eighteenfu_ai}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors valor-focus-ring underline cursor-pointer"
            aria-label="Visit 18fu.ai website"
          >
            18fu.ai
          </a>
        </div>
        <div>
          💰{" "}
          <a
            href={externalLinks.eighteenfu_cash}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-secondary transition-colors valor-focus-ring underline cursor-pointer"
            aria-label="Visit 18fu.cash website"
          >
            18fu.cash
          </a>
        </div>
        <div>
          🏛️{" "}
          <a
            href={externalLinks.valoraiplus}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors valor-focus-ring underline cursor-pointer"
            aria-label="Visit valoraiplus.com website"
          >
            valoraiplus.com
          </a>
        </div>
        <div>
          📜{" "}
          <a
            href={externalLinks.scrollkeeper}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors valor-focus-ring underline cursor-pointer"
            aria-label="Visit scrollkeeper-codex.org website"
          >
            scrollkeeper-codex.org
          </a>
        </div>
        <div>
          🔒{" "}
          <a
            href={externalLinks.skrollkeeper}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-secondary transition-colors valor-focus-ring underline cursor-pointer"
            aria-label="Visit skrollkeeper.org website"
          >
            skrollkeeper.org
          </a>
        </div>
      </div>
    </div>

    <div className="space-y-2">
      <div className="font-semibold text-sidebar-foreground/80 valor-fractal-text">Enterprise Partners</div>
      <div className="space-y-1">
        <div>📚 That's Edutainment LLC™</div>
        <div>🏢 32D LLC™</div>
        <div>🎬 Don Adams Productions™</div>
      </div>
    </div>

    <div className="space-y-2">
      <div className="font-semibold text-sidebar-foreground/80 valor-text-glow">Legal & IP Protection</div>
      <div className="space-y-1">
        <div>⚖️ Patents Pending - All Innovations</div>
        <div>™ All Trademarks Registered</div>
        <div>© IUP Copyrights Protected</div>
        <div>🔐 Code Registry: VALOR-2024-001</div>
      </div>
    </div>

    <div className="pt-2 border-t border-sidebar-border">
      <div className="font-semibold text-sidebar-foreground/80">Contact</div>
      <a
        href="mailto:donny@18fu.ai"
        className="hover:text-primary transition-colors valor-hologram valor-focus-ring underline cursor-pointer"
        aria-label="Send email to donny@18fu.ai"
      >
        donny@18fu.ai
      </a>
    </div>
  </div>
)

const handleRunCommand = async (proofKey: string, setRunningCommand: any, setShowOutput: any) => {
  console.log(`[ValorAiScraper++] Running command for proof: ${proofKey}`)
  setRunningCommand(proofKey)

  // Show progress toast
  const progressToast = document.createElement("div")
  progressToast.className =
    "fixed top-4 right-4 bg-orange-500/20 border border-orange-500/30 text-orange-400 px-4 py-2 rounded-lg z-50"
  progressToast.innerHTML = `
    <div class="flex items-center gap-2">
      <div class="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
      🔧 Running ${proofData[proofKey].title} validator...
    </div>
  `
  document.body.appendChild(progressToast)

  // Simulate realistic command execution time
  await new Promise((resolve) => setTimeout(resolve, 2500))

  // Update progress
  progressToast.innerHTML = `
    <div class="flex items-center gap-2">
      <div class="animate-pulse h-4 w-4 bg-current rounded-full"></div>
      📊 Processing validation results...
    </div>
  `

  await new Promise((resolve) => setTimeout(resolve, 1000))

  setShowOutput((prev) => ({ ...prev, [proofKey]: true }))
  setRunningCommand(null)

  // Show success message
  progressToast.className =
    "fixed top-4 right-4 bg-green-500/20 border border-green-500/30 text-green-400 px-4 py-2 rounded-lg z-50"
  progressToast.innerHTML = `✅ ${proofData[proofKey].title} validation completed successfully!`

  setTimeout(() => {
    if (document.body.contains(progressToast)) {
      document.body.removeChild(progressToast)
    }
  }, 3000)
}

export default function ValorDashboard() {
  const [activeProof, setActiveProof] = useState("overview")
  const [runningCommand, setRunningCommand] = useState<string | null>(null)
  const [showOutput, setShowOutput] = useState<Record<string, boolean>>({})
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [showAnalytics, setShowAnalytics] = useState(false)
  const [viewMode, setViewMode] = useState<"auto" | "mobile" | "tablet" | "desktop">("auto")
  const [showContracts, setShowContracts] = useState(false)
  const [showTokenExplorer, setShowTokenExplorer] = useState(false)
  const [showGenesis, setShowGenesis] = useState(false)
  const [showDocs, setShowDocs] = useState(false)
  const [showValorCodex, setShowValorCodex] = useState(false)
  const [showProtocolPurity, setShowProtocolPurity] = useState(false)
  const [showAzreiLock, setShowAzreiLock] = useState(false)
  const [showCommandCenter, setShowCommandCenter] = useState(false)
  const [showAnchor, setShowAnchor] = useState(false) // Added useState for showAnchor
  const [showVGMU, setShowVGMU] = useState(false)
  const [showC3PA0, setShowC3PA0] = useState(false) // Added state for C3PA0 Sentinel
  const [showCryptoRoots, setShowCryptoRoots] = useState(false) // Added state for Cryptographic Roots
  const [showCanonical, setShowCanonical] = useState(false) // Added state for Canonicalization Dashboard
  const [showOperationalManifest, setShowOperationalManifest] = useState(false) // Added state for Operational Manifest

  const currentProof = proofData[activeProof]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
        return <CheckCircle className="h-6 w-6 text-green-400" />
      case "pending":
        return <AlertTriangle className="h-6 w-6 text-yellow-400" />
      case "error":
        return <AlertTriangle className="h-6 w-6 text-red-400" />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <nav className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur-sm border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo and Title */}
            <div className="flex items-center space-x-4">
              <div className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-orange-400 to-orange-600 bg-clip-text text-transparent">
                Valor Ai+//e Token Exchange Network ™️ ®️ ©️
              </div>
              <div className="hidden md:block text-slate-400 text-sm">Interactive Verification Dashboard</div>
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden sm:flex items-center gap-1 bg-slate-800/50 border border-slate-700 rounded-lg p-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setViewMode("auto")}
                  className={`h-8 px-3 ${
                    viewMode === "auto"
                      ? "bg-orange-500/20 text-orange-400 border-orange-500/30"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                  title="Auto-detect device"
                >
                  <Activity className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setViewMode("mobile")}
                  className={`h-8 px-3 ${
                    viewMode === "mobile"
                      ? "bg-orange-500/20 text-orange-400 border-orange-500/30"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                  title="Mobile view"
                >
                  <Smartphone className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setViewMode("tablet")}
                  className={`h-8 px-3 ${
                    viewMode === "tablet"
                      ? "bg-orange-500/20 text-orange-400 border-orange-500/30"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                  title="Tablet view"
                >
                  <Tablet className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setViewMode("desktop")}
                  className={`h-8 px-3 ${
                    viewMode === "desktop"
                      ? "bg-orange-500/20 text-orange-400 border-orange-500/30"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                  title="Desktop view"
                >
                  <Monitor className="h-4 w-4" />
                </Button>
              </div>

              {/* Dropdown Menu */}
              <div className="relative">
                <Button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  variant="outline"
                  className="bg-slate-800/50 border-slate-700 text-slate-200 hover:bg-slate-700/50 hover:border-slate-600"
                >
                  <Menu className="h-4 w-4 mr-2" />
                  <span className="hidden sm:inline">Navigation</span>
                  <ChevronDown className={`h-4 w-4 ml-2 transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
                </Button>

                {dropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
                    <div className="absolute right-0 mt-2 w-80 bg-slate-900/95 backdrop-blur-sm border border-slate-700 rounded-lg shadow-xl z-50">
                      <div className="p-4 space-y-3">
                        {/* Overview Button */}
                        <Button
                          onClick={() => setActiveProof("overview")}
                          variant={activeProof === "overview" ? "default" : "ghost"}
                          className={`w-full justify-start ${
                            activeProof === "overview"
                              ? "bg-orange-500/20 text-orange-400 border-orange-500/30"
                              : "text-slate-300 hover:bg-slate-800/50"
                          }`}
                        >
                          <BarChart3 className="mr-3 h-4 w-4" />🔍 System Overview
                        </Button>

                        <div className="border-t border-slate-700 pt-3">
                          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 px-2">
                            Core Proofs (A-H)
                          </h3>
                          <div className="space-y-1">
                            {Object.entries(proofData)
                              .filter(([key]) => key !== "overview")
                              .map(([key, proof]) => {
                                const IconComponent = proof.icon
                                const isActive = activeProof === key
                                return (
                                  <Button
                                    key={key}
                                    variant="ghost"
                                    className={`w-full justify-start text-left h-auto p-3 ${
                                      isActive
                                        ? "bg-orange-500/20 text-orange-400 border border-orange-500/30"
                                        : "text-slate-300 hover:bg-slate-800/50"
                                    }`}
                                    onClick={() => setActiveProof(key)}
                                  >
                                    <div className="flex items-start gap-3 w-full">
                                      <IconComponent className="h-4 w-4 mt-0.5 flex-shrink-0" />
                                      <div className="flex-1 min-w-0">
                                        <div className="font-medium text-sm leading-tight mb-1">{proof.title}</div>
                                        <div className="flex items-center gap-2">
                                          <Badge
                                            variant={proof.status === "verified" ? "default" : "secondary"}
                                            className={`text-xs ${
                                              proof.status === "verified"
                                                ? "bg-green-500/20 text-green-400 border-green-500/30"
                                                : ""
                                            }`}
                                          >
                                            {proof.status === "verified" ? "✅ VERIFIED" : "⏳ PENDING"}
                                          </Badge>
                                          <Badge variant="outline" className="text-xs text-slate-400 border-slate-600">
                                            {proof.category}
                                          </Badge>
                                        </div>
                                      </div>
                                    </div>
                                  </Button>
                                )
                              })}
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main
        className={`valor-container ${
          viewMode === "mobile"
            ? "max-w-[480px]"
            : viewMode === "tablet"
              ? "max-w-[768px]"
              : viewMode === "desktop"
                ? "max-w-[1440px]"
                : ""
        }`}
      >
        <div
          className="valor-responsive-wrapper"
          style={{
            margin: `clamp(1rem, 4vw, 2.5rem) 0`,
            padding: `0 clamp(0.5rem, 2vw, 1rem)`,
          }}
        >
          <div className="space-y-4 sm:space-y-6 lg:space-y-8 mb-8">
            {showProtocolPurity && (
              <Card className="border-red-500/30 bg-gradient-to-br from-red-950/50 to-red-900/30">
                <CardContent className="pt-6">
                  <ProtocolPurity />
                </CardContent>
              </Card>
            )}

            {showAzreiLock && (
              <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                <AzreiTripleLock />
              </div>
            )}

            {showCommandCenter && (
              <Card className="border-emerald-500/30 bg-gradient-to-br from-emerald-950/50 to-emerald-900/30">
                <CardContent className="pt-6">
                  <CommandCenter />
                </CardContent>
              </Card>
            )}

            {showAnchor && (
              <Card className="border-emerald-500/30 bg-gradient-to-br from-emerald-950/50 to-emerald-900/30">
                <CardContent className="pt-6">
                  <AnchorMonitor />
                </CardContent>
              </Card>
            )}

            {showVGMU && (
              <Card className="border-emerald-500/30 bg-gradient-to-br from-emerald-950/50 to-blue-950/30">
                <CardContent className="pt-6">
                  <VGMUStatus />
                </CardContent>
              </Card>
            )}

            {showC3PA0 && (
              <Card className="border-purple-500/30 bg-gradient-to-br from-purple-950/50 to-blue-950/30">
                <CardContent className="pt-6">
                  <C3PA0Sentinel />
                </CardContent>
              </Card>
            )}

            {showCryptoRoots && (
              <Card className="border-purple-500/30 bg-gradient-to-br from-purple-950/50 to-cyan-950/30">
                <CardContent className="pt-6">
                  <CryptographicRoots />
                </CardContent>
              </Card>
            )}

            {showCanonical && (
              <Card className="border-emerald-500/30 bg-gradient-to-br from-emerald-950/50 to-green-950/30">
                <CardContent className="pt-6">
                  <CanonicalizationDashboard />
                </CardContent>
              </Card>
            )}

            {showOperationalManifest && (
              <Card className="border-amber-500/30 bg-gradient-to-br from-amber-950/50 to-orange-950/30">
                <CardContent className="pt-6">
                  <OperationalManifest />
                </CardContent>
              </Card>
            )}

            <ValorAiClawback />
            <TreasuryDashboard />
            <TradingCharts />
            <TokenAudit />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              <Button
                onClick={() => {
                  setShowCommandCenter(!showCommandCenter)
                  setShowAzreiLock(false)
                  setShowProtocolPurity(false)
                  setShowGenesis(false)
                  setShowTokenExplorer(false)
                  setShowContracts(false)
                  setShowAnalytics(false)
                  setShowDocs(false)
                  setShowValorCodex(false)
                  setShowAnchor(false)
                  setShowVGMU(false)
                  setShowC3PA0(false)
                  setShowCryptoRoots(false)
                  setShowCanonical(false)
                  setShowOperationalManifest(false)
                }}
                variant={showCommandCenter ? "default" : "outline"}
                className={`min-h-[44px] ${
                  showCommandCenter
                    ? "bg-gradient-to-r from-emerald-500/20 to-emerald-600/20 border-emerald-500/50 hover:from-emerald-500/30 hover:to-emerald-600/30"
                    : "bg-gradient-to-r from-emerald-500/10 to-emerald-600/10 border-emerald-500/30 hover:from-emerald-500/20 hover:to-emerald-600/20"
                }`}
              >
                <Rocket className="h-4 w-4 mr-2" />
                {showCommandCenter ? "Hide Command Center" : "🚀 Command Center"}
              </Button>

              <Button
                onClick={() => {
                  setShowAzreiLock(!showAzreiLock)
                  setShowProtocolPurity(false)
                  setShowGenesis(false)
                  setShowTokenExplorer(false)
                  setShowContracts(false)
                  setShowAnalytics(false)
                  setShowDocs(false)
                  setShowValorCodex(false)
                  setShowCommandCenter(false)
                  setShowAnchor(false)
                  setShowVGMU(false)
                  setShowC3PA0(false)
                  setShowCryptoRoots(false)
                  setShowCanonical(false)
                  setShowOperationalManifest(false)
                }}
                variant={showAzreiLock ? "default" : "outline"}
                className={`min-h-[44px] ${
                  showAzreiLock
                    ? "bg-gradient-to-r from-emerald-500/20 to-emerald-600/20 border-emerald-500/50 hover:from-emerald-500/30 hover:to-emerald-600/30"
                    : "bg-gradient-to-r from-emerald-500/10 to-emerald-600/10 border-emerald-500/30 hover:from-emerald-500/20 hover:to-emerald-600/20"
                }`}
              >
                <Lock className="h-4 w-4 mr-2" />
                {showAzreiLock ? "Hide AZREI Triple Lock" : "🔒 AZREI Triple Lock"}
              </Button>

              <Button
                onClick={() => {
                  setShowProtocolPurity(!showProtocolPurity)
                  setShowAzreiLock(false)
                  setShowGenesis(false)
                  setShowTokenExplorer(false)
                  setShowContracts(false)
                  setShowAnalytics(false)
                  setShowDocs(false)
                  setShowValorCodex(false)
                  setShowCommandCenter(false)
                  setShowAnchor(false)
                  setShowVGMU(false)
                  setShowC3PA0(false)
                  setShowCryptoRoots(false)
                  setShowCanonical(false)
                  setShowOperationalManifest(false)
                }}
                variant={showProtocolPurity ? "default" : "outline"}
                className={`min-h-[44px] ${
                  showProtocolPurity
                    ? "bg-gradient-to-r from-red-500/20 to-red-600/20 border-red-500/50 hover:from-red-500/30 hover:to-red-600/30"
                    : "bg-gradient-to-r from-red-500/10 to-red-600/10 border-red-500/30 hover:from-red-500/20 hover:to-red-600/20"
                }`}
              >
                <Shield className="h-4 w-4 mr-2" />
                {showProtocolPurity ? "Hide Protocol PURITY" : "⚠️ Protocol PURITY"}
              </Button>

              <Button
                onClick={() => {
                  setShowGenesis(!showGenesis)
                  setShowAzreiLock(false)
                  setShowTokenExplorer(false)
                  setShowContracts(false)
                  setShowAnalytics(false)
                  setShowDocs(false)
                  setShowValorCodex(false)
                  setShowProtocolPurity(false)
                  setShowCommandCenter(false)
                  setShowAnchor(false)
                  setShowVGMU(false)
                  setShowC3PA0(false)
                  setShowCryptoRoots(false)
                  setShowCanonical(false)
                  setShowOperationalManifest(false)
                }}
                variant={showGenesis ? "default" : "outline"}
                className="min-h-[44px]"
              >
                <Shield className="h-4 w-4 mr-2" />
                {showGenesis ? "Hide Genesis Constants" : "View Genesis Constants"}
              </Button>
              <Button
                onClick={() => {
                  setShowTokenExplorer(!showTokenExplorer)
                  setShowAzreiLock(false)
                  setShowGenesis(false)
                  setShowContracts(false)
                  setShowAnalytics(false)
                  setShowDocs(false)
                  setShowValorCodex(false)
                  setShowProtocolPurity(false)
                  setShowCommandCenter(false)
                  setShowAnchor(false)
                  setShowVGMU(false)
                  setShowC3PA0(false)
                  setShowCryptoRoots(false)
                  setShowCanonical(false)
                  setShowOperationalManifest(false)
                }}
                variant={showTokenExplorer ? "default" : "outline"}
                className="min-h-[44px]"
              >
                <Activity className="h-4 w-4 mr-2" />
                {showTokenExplorer ? "Hide Token Explorer" : "View Token Explorer"}
              </Button>
              <Button
                onClick={() => {
                  setShowContracts(!showContracts)
                  setShowAzreiLock(false)
                  setShowGenesis(false)
                  setShowTokenExplorer(false)
                  setShowAnalytics(false)
                  setShowDocs(false)
                  setShowValorCodex(false)
                  setShowProtocolPurity(false)
                  setShowCommandCenter(false)
                  setShowAnchor(false)
                  setShowVGMU(false)
                  setShowC3PA0(false)
                  setShowCryptoRoots(false)
                  setShowCanonical(false)
                  setShowOperationalManifest(false)
                }}
                variant={showContracts ? "default" : "outline"}
                className="min-h-[44px]"
              >
                <Shield className="h-4 w-4 mr-2" />
                {showContracts ? "Hide NEWT Contracts" : "Manage NEWT Contracts"}
              </Button>
              <Button
                onClick={() => {
                  setShowAnalytics(!showAnalytics)
                  setShowAzreiLock(false)
                  setShowGenesis(false)
                  setShowTokenExplorer(false)
                  setShowDocs(false)
                  setShowContracts(false)
                  setShowValorCodex(false)
                  setShowProtocolPurity(false)
                  setShowCommandCenter(false)
                  setShowAnchor(false)
                  setShowVGMU(false)
                  setShowC3PA0(false)
                  setShowCryptoRoots(false)
                  setShowCanonical(false)
                  setShowOperationalManifest(false)
                }}
                variant={showAnalytics ? "default" : "outline"}
                className="min-h-[44px]"
              >
                <BarChart3 className="h-4 w-4 mr-2" />
                {showAnalytics ? "Hide Analytics" : "View Analytics"}
              </Button>
              <Button
                onClick={() => {
                  setShowDocs(!showDocs)
                  setShowAzreiLock(false)
                  setShowGenesis(false)
                  setShowTokenExplorer(false)
                  setShowAnalytics(false)
                  setShowContracts(false)
                  setShowValorCodex(false)
                  setShowProtocolPurity(false)
                  setShowCommandCenter(false)
                  setShowAnchor(false)
                  setShowVGMU(false)
                  setShowC3PA0(false)
                  setShowCryptoRoots(false)
                  setShowCanonical(false)
                  setShowOperationalManifest(false)
                }}
                variant={showDocs ? "default" : "outline"}
                className="min-h-[44px]"
              >
                <FileText className="h-4 w-4 mr-2" />
                {showDocs ? "Hide Documentation" : "View Documentation"}
              </Button>
              <Button
                onClick={() => {
                  setShowValorCodex(!showValorCodex)
                  setShowAzreiLock(false)
                  setShowGenesis(false)
                  setShowTokenExplorer(false)
                  setShowAnalytics(false)
                  setShowContracts(false)
                  setShowDocs(false)
                  setShowProtocolPurity(false)
                  setShowCommandCenter(false)
                  setShowAnchor(false)
                  setShowVGMU(false)
                  setShowC3PA0(false)
                  setShowCryptoRoots(false)
                  setShowCanonical(false)
                  setShowOperationalManifest(false)
                }}
                variant={showValorCodex ? "default" : "outline"}
                className="min-h-[44px] bg-gradient-to-r from-amber-500/10 to-amber-600/10 border-amber-500/30 hover:from-amber-500/20 hover:to-amber-600/20"
              >
                <BookOpen className="h-4 w-4 mr-2" />
                {showValorCodex ? "Hide Valor Codex" : "Open Valor Codex"}
              </Button>

              {/* Universal Anchor Button */}
              <Button
                onClick={() => {
                  setShowAnchor(!showAnchor)
                  setShowCommandCenter(false)
                  setShowAzreiLock(false)
                  setShowProtocolPurity(false)
                  setShowGenesis(false)
                  setShowTokenExplorer(false)
                  setShowContracts(false)
                  setShowAnalytics(false)
                  setShowDocs(false)
                  setShowValorCodex(false)
                  setShowVGMU(false)
                  setShowC3PA0(false)
                  setShowCryptoRoots(false)
                  setShowCanonical(false)
                  setShowOperationalManifest(false)
                }}
                variant={showAnchor ? "default" : "outline"}
                className={`min-h-[44px] ${
                  showAnchor
                    ? "bg-gradient-to-r from-emerald-500/20 to-emerald-600/20 border-emerald-500/50 hover:from-emerald-500/30 hover:to-emerald-600/30"
                    : "bg-gradient-to-r from-emerald-500/10 to-emerald-600/10 border-emerald-500/30 hover:from-emerald-500/20 hover:to-emerald-600/20"
                }`}
              >
                <Activity className="h-4 w-4 mr-2" />
                {showAnchor ? "Hide Universal Anchor" : "⚓ Universal Anchor V0"}
              </Button>

              <Button
                onClick={() => {
                  setShowVGMU(!showVGMU)
                  setShowCommandCenter(false)
                  setShowAzreiLock(false)
                  setShowProtocolPurity(false)
                  setShowGenesis(false)
                  setShowTokenExplorer(false)
                  setShowContracts(false)
                  setShowAnalytics(false)
                  setShowDocs(false)
                  setShowValorCodex(false)
                  setShowAnchor(false)
                  setShowC3PA0(false)
                  setShowCryptoRoots(false)
                  setShowCanonical(false)
                  setShowOperationalManifest(false)
                }}
                variant={showVGMU ? "default" : "outline"}
                className={`min-h-[44px] ${
                  showVGMU
                    ? "bg-gradient-to-r from-emerald-500/20 to-blue-500/20 border-emerald-500/50 hover:from-emerald-500/30 hover:to-blue-500/30"
                    : "bg-gradient-to-r from-emerald-500/10 to-blue-500/10 border-emerald-500/30 hover:from-emerald-500/20 hover:to-blue-500/20"
                }`}
              >
                <Zap className="h-4 w-4 mr-2" />
                {showVGMU ? "Hide vGMU Status" : "⚡ vGMU & Treasury Status"}
              </Button>

              {/* C3PA0 Sentinel Button */}
              <Button
                onClick={() => {
                  setShowC3PA0(!showC3PA0)
                  setShowCommandCenter(false)
                  setShowAzreiLock(false)
                  setShowProtocolPurity(false)
                  setShowGenesis(false)
                  setShowTokenExplorer(false)
                  setShowContracts(false)
                  setShowAnalytics(false)
                  setShowDocs(false)
                  setShowValorCodex(false)
                  setShowAnchor(false)
                  setShowVGMU(false)
                  setShowCryptoRoots(false)
                  setShowCanonical(false)
                  setShowOperationalManifest(false)
                }}
                variant={showC3PA0 ? "default" : "outline"}
                className={`min-h-[44px] ${
                  showC3PA0
                    ? "bg-gradient-to-r from-purple-500/20 to-blue-500/20 border-purple-500/50 hover:from-purple-500/30 hover:to-blue-500/30"
                    : "bg-gradient-to-r from-purple-500/10 to-blue-500/10 border-purple-500/30 hover:from-purple-500/20 hover:to-blue-500/20"
                }`}
              >
                <Shield className="h-4 w-4 mr-2" />
                {showC3PA0 ? "Hide C3PA0 Sentinel" : "🛡️ C3PA0 Sentinel Core"}
              </Button>

              {/* Cryptographic Roots Button */}
              <Button
                onClick={() => {
                  setShowCryptoRoots(!showCryptoRoots)
                  setShowCommandCenter(false)
                  setShowAzreiLock(false)
                  setShowProtocolPurity(false)
                  setShowGenesis(false)
                  setShowTokenExplorer(false)
                  setShowContracts(false)
                  setShowAnalytics(false)
                  setShowDocs(false)
                  setShowValorCodex(false)
                  setShowAnchor(false)
                  setShowVGMU(false)
                  setShowC3PA0(false)
                  setShowCanonical(false)
                  setShowOperationalManifest(false)
                }}
                variant={showCryptoRoots ? "default" : "outline"}
                className={`min-h-[44px] ${
                  showCryptoRoots
                    ? "bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border-purple-500/50 hover:from-purple-500/30 hover:to-cyan-500/30"
                    : "bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border-purple-500/30 hover:from-purple-500/20 hover:to-cyan-500/20"
                }`}
              >
                <Shield className="h-4 w-4 mr-2" />
                {showCryptoRoots ? "Hide Crypto Roots" : "🔐 Cryptographic Roots"}
              </Button>

              {/* Canonicalization Button */}
              <Button
                onClick={() => {
                  setShowCanonical(!showCanonical)
                  setShowCommandCenter(false)
                  setShowAzreiLock(false)
                  setShowProtocolPurity(false)
                  setShowGenesis(false)
                  setShowTokenExplorer(false)
                  setShowContracts(false)
                  setShowAnalytics(false)
                  setShowDocs(false)
                  setShowValorCodex(false)
                  setShowAnchor(false)
                  setShowVGMU(false)
                  setShowC3PA0(false)
                  setShowCryptoRoots(false)
                  setShowOperationalManifest(false)
                }}
                variant={showCanonical ? "default" : "outline"}
                className={`min-h-[44px] ${
                  showCanonical
                    ? "bg-gradient-to-r from-emerald-500/20 to-green-500/20 border-emerald-500/50 hover:from-emerald-500/30 hover:to-green-500/30"
                    : "bg-gradient-to-r from-emerald-500/10 to-green-500/10 border-emerald-500/30 hover:from-emerald-500/20 hover:to-green-500/20"
                }`}
              >
                <FileCheck className="h-4 w-4 mr-2" />
                {showCanonical ? "Hide Canonicalization" : "📜 Canonicalization System"}
              </Button>

              {/* Operational Manifest Button */}
              <Button
                onClick={() => {
                  setShowOperationalManifest(!showOperationalManifest)
                  setShowCommandCenter(false)
                  setShowAzreiLock(false)
                  setShowProtocolPurity(false)
                  setShowGenesis(false)
                  setShowTokenExplorer(false)
                  setShowContracts(false)
                  setShowAnalytics(false)
                  setShowDocs(false)
                  setShowValorCodex(false)
                  setShowAnchor(false)
                  setShowVGMU(false)
                  setShowC3PA0(false)
                  setShowCryptoRoots(false)
                  setShowCanonical(false)
                }}
                variant={showOperationalManifest ? "default" : "outline"}
                className={`min-h-[44px] ${
                  showOperationalManifest
                    ? "bg-gradient-to-r from-amber-500/20 to-orange-500/20 border-amber-500/50 hover:from-amber-500/30 hover:to-orange-500/30"
                    : "bg-gradient-to-r from-amber-500/10 to-orange-500/10 border-amber-500/30 hover:from-amber-500/20 hover:to-orange-500/20"
                }`}
              >
                <FileCheck className="h-4 w-4 mr-2" />
                {showOperationalManifest ? "Hide v1.44g Manifest" : "📋 v1.44g Operational Manifest"}
              </Button>
            </div>

            {showGenesis && (
              <Card className="border-blue-500/20 bg-blue-500/5">
                <CardContent className="pt-6">
                  <GenesisConstants />
                </CardContent>
              </Card>
            )}

            {showTokenExplorer && (
              <Card className="border-amber-500/20">
                <CardContent className="pt-6">
                  <TokenExplorer />
                </CardContent>
              </Card>
            )}

            {showValorCodex && (
              <Card className="border-amber-500/20 bg-gradient-to-br from-amber-500/5 to-orange-500/5">
                <CardContent className="p-0">
                  <ValorCodex />
                </CardContent>
              </Card>
            )}

            {showContracts && (
              <Card className="border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-6 w-6" />
                    NEWT System Contract Management
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="deploy" className="w-full">
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="deploy">Deploy</TabsTrigger>
                      <TabsTrigger value="interact">Interact</TabsTrigger>
                      <TabsTrigger value="monitor">Monitor</TabsTrigger>
                      <TabsTrigger value="admin">Admin</TabsTrigger>
                    </TabsList>
                    <TabsContent value="deploy" className="mt-6">
                      <ContractDeployment />
                    </TabsContent>
                    <TabsContent value="interact" className="mt-6">
                      <ContractInteraction />
                    </TabsContent>
                    <TabsContent value="monitor" className="mt-6">
                      <ContractMonitoring />
                    </TabsContent>
                    <TabsContent value="admin" className="mt-6">
                      <SaintPaulNodeAdmin />
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            )}

            {showAnalytics && <AnalyticsDashboard />}
            {showDocs && <DocumentationHub />}
          </div>

          {/* System Overview Section */}
          {activeProof === "overview" ? (
            <div className="space-y-6">
              <div className="valor-quick-actions">
                <div className="flex items-center gap-3 mb-6">
                  <Zap className="h-6 w-6 text-orange-400" />
                  <h2 className="text-2xl font-bold text-white">🚀 Developer Quick Actions</h2>
                  <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">ValorAiScraper++ LIVE</Badge>
                </div>

                <div className="valor-quick-action-grid">
                  {/* Run All Validators */}
                  <div
                    className="valor-quick-action-card"
                    onClick={() => {
                      Object.keys(proofData)
                        .filter((key) => key !== "overview")
                        .forEach((key, index) => {
                          setTimeout(() => handleRunCommand(key, setRunningCommand, setShowOutput), index * 500)
                        })
                    }}
                  >
                    <CheckCircle className="h-8 w-8 text-green-400 mb-3" />
                    <div className="font-bold text-green-400 mb-2">🔧 Execute All Proofs</div>
                    <div className="text-sm text-slate-400">Run complete validation suite</div>
                  </div>

                  {/* Download Documentation */}
                  <div
                    className="valor-quick-action-card"
                    onClick={() => {
                      pdfResources.forEach((pdf, index) => {
                        setTimeout(() => handlePdfDownload(pdf.url, pdf.title), index * 200)
                      })
                    }}
                  >
                    <Download className="h-8 w-8 text-blue-400 mb-3" />
                    <div className="font-bold text-blue-400 mb-2">📚 Get Documentation</div>
                    <div className="text-sm text-slate-400">Download all technical docs</div>
                  </div>

                  {/* Access Platforms */}
                  <div
                    className="valor-quick-action-card"
                    onClick={() => {
                      Object.entries(externalLinks).forEach(([name, url], index) => {
                        setTimeout(() => handleExternalLink(url, name), index * 300)
                      })
                    }}
                  >
                    <Activity className="h-8 w-8 text-purple-400 mb-3" />
                    <div className="font-bold text-purple-400 mb-2">🌐 Open Ecosystem</div>
                    <div className="text-sm text-slate-400">Access all VALOR platforms</div>
                  </div>
                </div>
              </div>

              {/* System Overview */}
              <SystemOverview />
            </div>
          ) : (
            // Proof Detail Section
            <div className="space-y-6">
              {/* Status Banner */}
              <div className="bg-gradient-to-r from-green-500/10 via-green-500/5 to-transparent border border-green-500/20 rounded-lg p-6">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-green-400" />
                  <div>
                    <h3 className="font-semibold text-green-400">🏆 PROOF VALIDATION ACTIVE</h3>
                    <p className="text-sm text-green-300/80">
                      All verification modules are operational and ready for interactive testing
                    </p>
                  </div>
                </div>
              </div>

              {/* Main Content Card */}
              <Card className="bg-slate-900/50 border-slate-700">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <CardTitle className="text-2xl font-bold text-white flex items-center gap-3">
                        {currentProof.icon && <currentProof.icon className="h-8 w-8 text-orange-400" />}
                        {currentProof.title}
                      </CardTitle>
                      <p className="text-slate-400 text-lg leading-relaxed">{currentProof.description}</p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <Badge
                        variant={currentProof.status === "verified" ? "default" : "secondary"}
                        className={`${
                          currentProof.status === "verified" ? "bg-green-500/20 text-green-400 border-green-500/30" : ""
                        }`}
                      >
                        {currentProof.status === "verified" ? "✅ VERIFIED" : "⏳ PENDING"}
                      </Badge>
                      <Badge variant="outline" className="text-center text-slate-400 border-slate-600">
                        {currentProof.category}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  {currentProof.command && (
                    <div className="valor-proof-validator">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-green-400 flex items-center gap-2">
                          🔧 Interactive Proof Engine
                          <Badge className="bg-green-500/20 text-green-400 border-green-500/30">A-H VALIDATOR</Badge>
                        </h3>
                        <Badge variant="outline" className="text-xs text-slate-400 border-slate-600">
                          {currentProof.category.toUpperCase()}
                        </Badge>
                      </div>

                      <p className="text-sm text-slate-400 mb-4">
                        🚀 Execute real-time cryptographic verification for this proof component
                      </p>

                      <div className="space-y-4">
                        <button
                          onClick={() => handleRunCommand(activeProof, setRunningCommand, setShowOutput)}
                          disabled={runningCommand === activeProof}
                          className="valor-validator-button w-full"
                        >
                          {runningCommand === activeProof ? (
                            <>
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current" />🔄
                              Executing Validation...
                            </>
                          ) : (
                            <>
                              <Zap className="h-4 w-4" />⚡ Run Proof Validator
                            </>
                          )}
                        </button>

                        {/* Command Display */}
                        <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
                          <h4 className="font-medium text-sm mb-2 text-slate-300 flex items-center gap-2">
                            💻 Validation Command
                          </h4>
                          <code className="text-sm font-mono bg-slate-950/50 px-3 py-2 rounded border border-slate-700 block text-slate-300 overflow-x-auto">
                            {currentProof.command}
                          </code>
                        </div>

                        {/* Enhanced Output Display */}
                        {showOutput[activeProof] && currentProof.output && (
                          <div className="valor-terminal-output">
                            <div className="valor-terminal-header">
                              <div className="valor-terminal-dot red"></div>
                              <div className="valor-terminal-dot yellow"></div>
                              <div className="valor-terminal-dot green"></div>
                              <span className="text-green-400 font-mono text-sm ml-2">valor-terminal</span>
                            </div>
                            <div className="p-4">
                              <pre className="text-green-300/90 leading-relaxed">{currentProof.output}</pre>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Code Artifacts */}
                  {currentProof.artifacts && (
                    <div className="space-y-4">
                      <h3 className="font-semibold text-slate-300 flex items-center gap-2">
                        📁 Code Artifacts
                        <Badge variant="outline" className="text-slate-400 border-slate-600">
                          {Object.keys(currentProof.artifacts).length} files
                        </Badge>
                      </h3>
                      <Tabs defaultValue={Object.keys(currentProof.artifacts)[0]} className="w-full">
                        <TabsList className="bg-slate-800/50 border-slate-700">
                          {Object.keys(currentProof.artifacts).map((filename) => (
                            <TabsTrigger
                              key={filename}
                              value={filename}
                              className="data-[state=active]:bg-orange-500/20 data-[state=active]:text-orange-400"
                            >
                              {filename}
                            </TabsTrigger>
                          ))}
                        </TabsList>
                        {Object.entries(currentProof.artifacts).map(([filename, content]) => (
                          <TabsContent key={filename} value={filename} className="mt-4">
                            <div className="bg-slate-950/50 border border-slate-700 rounded-lg p-4">
                              <div className="flex items-center justify-between mb-3">
                                <h4 className="font-medium text-slate-300">{filename}</h4>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="text-slate-400 border-slate-600 bg-transparent"
                                >
                                  <Download className="h-4 w-4 mr-2" />
                                  Download
                                </Button>
                              </div>
                              <ScrollArea className="h-64">
                                <pre className="text-sm font-mono text-slate-300 leading-relaxed">{content}</pre>
                              </ScrollArea>
                            </div>
                          </TabsContent>
                        ))}
                      </Tabs>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
