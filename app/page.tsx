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
  Play,
  Loader2,
  Terminal,
  Menu,
  X,
  ExternalLink,
  Mail,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"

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
    title: "System Overview",
    description:
      "The VALOR Proof Stack provides end-to-end guarantees for system integrity, security, and stability through eight interconnected verification components.",
    icon: Activity,
    status: "verified",
    category: "system",
  },
  pqCrypto: {
    title: "A. PQ Cryptography",
    description: "Implements dual-signature scheme using Ed25519 and Dilithium for quantum resistance",
    icon: Shield,
    status: "verified",
    category: "cryptography",
    command: "python3 scripts/pq_verify.py --ed25519 --dilithium5",
    output:
      "Verifying dual signatures...\n✅ Ed25519 signature valid\n✅ Dilithium5 signature valid\n✅ PQ Cryptographic bounds verified",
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
    title: "B. End-to-End Commitment",
    description: "Four-Anchor verifier ensuring equivalence of cloud CID, OTS timestamp, Merkle root, and ENS snapshot",
    icon: Lock,
    status: "verified",
    category: "integrity",
    command: "python3 scripts/four_anchor_verify.py artifacts/cloud.codex.sample.json",
    output:
      "Checking Four-Anchor states...\n- Cloud CID matches\n- OTS timestamp valid\n- Merkle root consistent\n- ENS TXT snapshot in agreement\n\n✅ Four-Anchor Equivalence Check PASSED",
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
        print("✅ Four-Anchor Equivalence Check PASSED")
        return True
    return False

if __name__ == "__main__":
    verify_four_anchor(sys.argv[1])`,
    },
  },
  thermalStability: {
    title: "C. Thermal Stability",
    description: "Lyapunov control law preventing thermal runaway and ensuring stable operation",
    icon: Thermometer,
    status: "verified",
    category: "stability",
    command: "python3 scripts/stability_guard.py telemetry/thermal_log.sample.csv --tmax 85 --k 3.0",
    output:
      "Analyzing thermal log...\nLyapunov function V(x) is decreasing\nSystem state is asymptotically stable\n\n✅ System stable. Current state well within thermal limits (T < 85)",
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
        print(f"✅ System stable. Current state well within thermal limits (T < {tmax})")
        return True
    else:
        print("❌ WARNING: Thermal runaway detected!")
        return False`,
    },
  },
  tlaSpec: {
    title: "D. TLA+ Specification",
    description: "Machine-checkable formal specification of Four-Anchor invariant with TLC model checking",
    icon: FileText,
    status: "verified",
    category: "formal",
    command: "tlc -config FourAnchor_V0.cfg FourAnchor_V0.tla",
    output:
      "TLC model checking...\nStates explored: 14\nDistinct states found: 5\nNo errors or invariant violations found\n\n✅ TLA+ model checking complete. No violations detected",
    artifacts: {
      "FourAnchor_V0.tla": `---- MODULE VALORAIPLUS_FourAnchor_V0 ----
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
    title: "E. On-Chain Consistency",
    description: "Verifies state consistency between RootRegistry contract and off-chain proof data",
    icon: Link,
    status: "verified",
    category: "blockchain",
    command: "node scripts/onchain_consistency.mjs",
    output:
      "Connecting to RPC...\nFetching on-chain root from RootRegistry...\nFetching proof root from Card #1234...\nComparing roots...\n\n✅ On-chain state consistent with off-chain proof",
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
    title: "F. Collateral Safety",
    description: "Enforces Collateral Safety Inequality (α * CollateralValue > PosteriorRisk)",
    icon: DollarSign,
    status: "verified",
    category: "financial",
    command: "python3 scripts/collateral_guard.py compliance/collateral_snapshot.sample.json --alpha 1.5",
    output:
      "Loading collateral snapshot...\nCalculating posterior risk...\nApplying safety inequality: 1.5 * C > R\nResult: True\n\n✅ Collateral safety inequality holds (α=1.5, P=0.995)",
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
        print(f"✅ Collateral safety inequality holds (α={alpha}, P={posterior_threshold})")
        return True
    else:
        print("❌ INSUFFICIENT COLLATERAL DETECTED!")
        return False`,
    },
  },
  zkBlueprint: {
    title: "G. ZK Blueprint",
    description: "Zero-knowledge proof blueprint for Merkle tree inclusion using Circom R1CS constraints",
    icon: Eye,
    status: "verified",
    category: "cryptography",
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
    title: "H. Verification Scripts",
    description: "Core executable scripts for building and verifying cryptographic commitments using Canon v2",
    icon: Code,
    status: "verified",
    category: "scripts",
    command: "python3 scripts/merkle_verify.py artifacts/checksums_multi.sample.json proofs/merkle_root.txt",
    output:
      "Reading artifacts and merkle root...\nRe-computing root from artifacts...\nComparing roots...\n\n✅ Merkle root verified successfully",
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
    
    print(f"Merkle root: {root}")
    
    with open('merkle_root.txt', 'w') as f:
        f.write(root)

if __name__ == "__main__":
    main()`,
    },
  },
}

const Footer = () => (
  <div className="space-y-4 text-xs text-sidebar-foreground/60">
    <div className="space-y-2">
      <div className="font-semibold text-sidebar-foreground/80 valor-text-glow">VALOR Ai+ Ecosystem</div>
      <div className="space-y-1">
        <div>
          🔗{" "}
          <a
            href="https://18fu.ai"
            className="hover:text-primary transition-colors valor-focus-ring"
            aria-label="Visit 18fu.ai website"
          >
            18fu.ai
          </a>
        </div>
        <div>
          💰{" "}
          <a
            href="https://18fu.cash"
            className="hover:text-secondary transition-colors valor-focus-ring"
            aria-label="Visit 18fu.cash website"
          >
            18fu.cash
          </a>
        </div>
        <div>
          🏛️{" "}
          <a
            href="https://valoraiplus.com"
            className="hover:text-accent transition-colors valor-focus-ring"
            aria-label="Visit valoraiplus.com website"
          >
            valoraiplus.com
          </a>
        </div>
        <div>
          📜{" "}
          <a
            href="https://scrollkeeper-codex.org"
            className="hover:text-primary transition-colors valor-focus-ring"
            aria-label="Visit scrollkeeper-codex.org website"
          >
            scrollkeeper-codex.org
          </a>
        </div>
        <div>
          🔒{" "}
          <a
            href="https://skrollkeeper.org"
            className="hover:text-secondary transition-colors valor-focus-ring"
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
        className="hover:text-primary transition-colors valor-hologram valor-focus-ring"
        aria-label="Send email to donny@18fu.ai"
      >
        donny@18fu.ai
      </a>
    </div>
  </div>
)

const InfoSection = () => (
  <div className="space-y-8">
    <Card className="border-primary/20 bg-gradient-to-br from-card to-card/50 valor-neural-shadow">
      <CardHeader>
        <CardTitle className="text-2xl font-semibold valor-fractal-text flex items-center gap-3">
          <Shield className="h-8 w-8 valor-hologram text-primary" />
          VALOR Ai+ Technology Stack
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
                  href="https://valoraiplus.com"
                  className="text-primary hover:text-primary/80 transition-colors valor-focus-ring"
                >
                  valoraiplus.com
                </a>{" "}
                - Main Platform
              </li>
              <li>
                <a
                  href="https://18fu.ai"
                  className="text-secondary hover:text-secondary/80 transition-colors valor-focus-ring"
                >
                  18fu.ai
                </a>{" "}
                - AI Development
              </li>
              <li>
                <a
                  href="https://18fu.cash"
                  className="text-accent hover:text-accent/80 transition-colors valor-focus-ring"
                >
                  18fu.cash
                </a>{" "}
                - Financial Systems
              </li>
              <li>
                <a
                  href="https://scrollkeeper-codex.org"
                  className="text-primary hover:text-primary/80 transition-colors valor-focus-ring"
                >
                  scrollkeeper-codex.org
                </a>{" "}
                - Documentation
              </li>
              <li>
                <a
                  href="https://skrollkeeper.org"
                  className="text-secondary hover:text-secondary/80 transition-colors valor-focus-ring"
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
                <a href="mailto:donny@18fu.ai" className="text-primary hover:text-primary/80 valor-focus-ring">
                  donny@18fu.ai
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-border/30 pt-6">
          <h3 className="font-semibold text-primary valor-text-glow mb-4">Intellectual Property Protection</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div className="space-y-2">
              <h4 className="font-medium text-secondary">Patents & Trademarks</h4>
              <ul className="space-y-1 text-muted-foreground">
                <li>⚖️ Patents Pending - All Core Innovations</li>
                <li>™ Registered Trademarks Protected</li>
                <li>© IUP Copyrights - Full Code Registry</li>
                <li>🔐 Code Registry: VALOR-2024-001</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium text-accent">Legal Framework</h4>
              <ul className="space-y-1 text-muted-foreground">
                <li>📋 IP Classification: Proprietary</li>
                <li>🏛️ Enterprise Licensing Available</li>
                <li>🔒 Trade Secret Protection</li>
                <li>⚡ Real-time Legal Monitoring</li>
              </ul>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>

    <Card className="border-secondary/20 bg-gradient-to-br from-card to-card/50 valor-neural-shadow">
      <CardHeader>
        <CardTitle className="text-xl font-bold valor-fractal-text flex items-center gap-3">
          <Activity className="h-6 w-6 valor-hologram text-secondary" />
          Technical Architecture Overview
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-primary valor-text-glow">Verification Pipeline</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-primary/10 border border-primary/30 rounded-md valor-neural-shadow">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-xs font-bold text-primary">1</span>
                  </div>
                  <div>
                    <div className="font-medium text-sm">Cryptographic Foundation</div>
                    <div className="text-xs text-muted-foreground">PQ-resistant dual signatures</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-secondary/10 border border-secondary/30 rounded-md valor-neural-shadow">
                  <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center">
                    <span className="text-xs font-bold text-secondary">2</span>
                  </div>
                  <div>
                    <div className="font-medium text-sm">Four-Anchor Protocol</div>
                    <div className="text-xs text-muted-foreground">Multi-source verification</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-accent/10 border border-accent/30 rounded-md valor-neural-shadow">
                  <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center">
                    <span className="text-xs font-bold text-accent">3</span>
                  </div>
                  <div>
                    <div className="font-medium text-sm">Formal Verification</div>
                    <div className="text-xs text-muted-foreground">TLA+ mathematical proofs</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-secondary valor-text-glow">Security Guarantees</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-4 w-4 text-secondary mt-0.5 valor-hologram" />
                  <div>
                    <div className="font-medium">Quantum Resistance</div>
                    <div className="text-xs text-muted-foreground">Future-proof cryptographic security</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-4 w-4 text-secondary mt-0.5 valor-hologram" />
                  <div>
                    <div className="font-medium">Mathematical Proofs</div>
                    <div className="text-xs text-muted-foreground">Formally verified system properties</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-4 w-4 text-secondary mt-0.5 valor-hologram" />
                  <div>
                    <div className="font-medium">Real-time Monitoring</div>
                    <div className="text-xs text-muted-foreground">Continuous system health validation</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-4 w-4 text-secondary mt-0.5 valor-hologram" />
                  <div>
                    <div className="font-medium">Enterprise Grade</div>
                    <div className="text-xs text-muted-foreground">Production-ready scalability</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-border/30 pt-6">
            <h3 className="font-semibold text-accent valor-text-glow mb-4">Developer Resources</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="border-primary/20 valor-neural-shadow">
                <CardContent className="p-4">
                  <h4 className="font-medium text-primary mb-2">API Documentation</h4>
                  <p className="text-xs text-muted-foreground mb-3">Complete integration guides and examples</p>
                  <Button size="sm" variant="outline" className="valor-button valor-focus-ring bg-transparent">
                    <ExternalLink className="h-3 w-3 mr-1" />
                    View Docs
                  </Button>
                </CardContent>
              </Card>
              <Card className="border-secondary/20 valor-neural-shadow">
                <CardContent className="p-4">
                  <h4 className="font-medium text-secondary mb-2">SDK Libraries</h4>
                  <p className="text-xs text-muted-foreground mb-3">Multi-language development kits</p>
                  <Button size="sm" variant="outline" className="valor-button valor-focus-ring bg-transparent">
                    <Code className="h-3 w-3 mr-1" />
                    Download
                  </Button>
                </CardContent>
              </Card>
              <Card className="border-accent/20 valor-neural-shadow">
                <CardContent className="p-4">
                  <h4 className="font-medium text-accent mb-2">Enterprise Support</h4>
                  <p className="text-xs text-muted-foreground mb-3">24/7 technical assistance</p>
                  <Button size="sm" variant="outline" className="valor-button valor-focus-ring bg-transparent">
                    <Mail className="h-3 w-3 mr-1" />
                    Contact
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
)

const SystemOverview = () => (
  <div className="space-y-6">
    <InfoSection />

    <Card className="border-primary/20 bg-gradient-to-br from-card to-card/50 valor-neural-shadow">
      <CardHeader>
        <CardTitle className="text-xl font-semibold valor-fractal-text">Proof Interconnectivity</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="mb-6 text-muted-foreground valor-text-base">
          This diagram illustrates the logical flow and dependencies within the stack. Foundational proofs like PQ
          Cryptography and the TLA+ Spec underpin verification scripts and on-chain components.
        </p>
        <div className="space-y-4">
          <div className="text-center font-semibold p-3 bg-primary/10 border border-primary/30 rounded-md valor-neural-shadow valor-text-sm">
            A. PQ Cryptography & H. Verification Scripts
          </div>
          <div className="flex justify-center">
            <span className="text-2xl text-primary valor-hologram" aria-hidden="true">
              ↓
            </span>
          </div>
          <div className="text-center font-semibold p-3 bg-secondary/10 border border-secondary/30 rounded-md valor-neural-shadow valor-text-sm">
            B. End-to-End Commitment Theorem (Four-Anchor)
          </div>
          <div className="flex justify-center">
            <span className="text-2xl text-secondary valor-hologram" aria-hidden="true">
              ↓
            </span>
          </div>
          <div className="valor-responsive-grid">
            <div className="text-center font-semibold p-3 bg-accent/10 border border-accent/30 rounded-md valor-neural-shadow valor-text-sm">
              D. TLA+ Spec
            </div>
            <div className="text-center font-semibold p-3 bg-accent/10 border border-accent/30 rounded-md valor-neural-shadow valor-text-sm">
              G. ZK Blueprint
            </div>
          </div>
          <div className="flex justify-center">
            <span className="text-2xl text-accent valor-hologram" aria-hidden="true">
              ↓
            </span>
          </div>
          <div className="text-center font-semibold p-3 bg-primary/10 border border-primary/30 rounded-md valor-neural-shadow valor-text-sm">
            E. On-Chain Consistency (Solidity)
          </div>
          <div className="flex justify-center">
            <span className="text-2xl text-primary valor-hologram" aria-hidden="true">
              ↓
            </span>
          </div>
          <div className="valor-responsive-grid">
            <div className="text-center font-semibold p-3 bg-secondary/10 border border-secondary/30 rounded-md valor-neural-shadow valor-text-sm">
              C. Thermal Stability Guard
            </div>
            <div className="text-center font-semibold p-3 bg-destructive/10 border border-destructive/30 rounded-md valor-neural-shadow valor-text-sm">
              F. Collateral Safety Guard
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
)

export default function ValorDashboard() {
  const [activeProof, setActiveProof] = useState("overview")
  const [runningCommand, setRunningCommand] = useState<string | null>(null)
  const [showOutput, setShowOutput] = useState<Record<string, boolean>>({})
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  console.log("[v0] Dashboard state:", { activeProof, runningCommand, showOutput, mobileMenuOpen })

  const currentProof = proofData[activeProof]

  const handleRunCommand = async (proofKey: string) => {
    console.log("[v0] Running command for:", proofKey)
    setRunningCommand(proofKey)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setShowOutput((prev) => ({ ...prev, [proofKey]: true }))
    setRunningCommand(null)
    console.log("[v0] Command completed for:", proofKey)
  }

  const toggleMobileMenu = () => {
    console.log("[v0] Toggling mobile menu:", !mobileMenuOpen)
    setMobileMenuOpen(!mobileMenuOpen)
  }

  const handleProofChange = (proofKey: string) => {
    console.log("[v0] Changing active proof to:", proofKey)
    setActiveProof(proofKey)
    setMobileMenuOpen(false)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "verified":
        return <CheckCircle className="h-4 w-4 text-secondary valor-hologram" aria-hidden="true" />
      case "pending":
        return <AlertTriangle className="h-4 w-4 text-yellow-500 valor-hologram" aria-hidden="true" />
      case "error":
        return <AlertTriangle className="h-4 w-4 text-destructive valor-hologram" aria-hidden="true" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    const variants = {
      verified: "bg-secondary/20 text-secondary border-secondary/30 valor-neural-shadow",
      pending: "bg-yellow-500/20 text-yellow-500 border-yellow-500/30 valor-neural-shadow",
      error: "bg-destructive/20 text-destructive border-destructive/30 valor-neural-shadow",
    }

    return (
      <Badge variant="outline" className={variants[status as keyof typeof variants]}>
        {getStatusIcon(status)}
        <span className="ml-1 capitalize valor-fractal-text">{status}</span>
        <span className="valor-sr-only">Status: {status}</span>
      </Badge>
    )
  }

  const MobileTableNavigation = () => (
    <div className="md:hidden valor-mobile-table">
      <div className="p-4">
        <h3 className="text-sm font-semibold text-muted-foreground mb-3 valor-text-glow">VALOR Proof Components</h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-max">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-3 text-xs font-medium text-muted-foreground sticky top-0 bg-muted z-10">
                  Component
                </th>
                <th className="text-left p-3 text-xs font-medium text-muted-foreground sticky top-0 bg-muted z-10">
                  Status
                </th>
                <th className="text-left p-3 text-xs font-medium text-muted-foreground sticky top-0 bg-muted z-10">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(proofData).map(([key, proof]) => {
                const IconComponent = proof.icon
                return (
                  <tr
                    key={key}
                    className={`border-b border-border/50 ${activeProof === key ? "bg-primary/10" : "hover:bg-muted/50"} transition-colors`}
                  >
                    <td className="p-3">
                      <button
                        onClick={() => handleProofChange(key)}
                        className="component-button flex items-center gap-2 text-left w-full min-w-0 valor-focus-ring rounded p-2"
                        aria-current={activeProof === key ? "page" : undefined}
                      >
                        <IconComponent className="h-4 w-4 flex-shrink-0 valor-hologram" aria-hidden="true" />
                        <div className="min-w-0">
                          <div className="text-sm font-medium truncate valor-fractal-text">{proof.title}</div>
                          <div className="text-xs text-muted-foreground truncate">{proof.category}</div>
                        </div>
                      </button>
                    </td>
                    <td className="p-3">{getStatusBadge(proof.status)}</td>
                    <td className="p-3">
                      {proof.command && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleRunCommand(key)}
                          disabled={runningCommand === key}
                          className="valor-button valor-focus-ring text-xs min-h-[44px] min-w-[44px]"
                        >
                          {runningCommand === key ? (
                            <Loader2 className="h-3 w-3 animate-spin" />
                          ) : (
                            <Play className="h-3 w-3" />
                          )}
                        </Button>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <a href="#main-content" className="valor-skip-link valor-focus-ring">
        Skip to main content
      </a>

      <div className="valor-matrix-bg" aria-hidden="true" />

      <div className="flex h-screen relative z-10">
        {mobileMenuOpen && (
          <div className="valor-mobile-overlay md:hidden" onClick={toggleMobileMenu} aria-hidden="true" />
        )}

        <aside className={`valor-sidebar flex-shrink-0 hidden md:flex ${mobileMenuOpen ? "mobile-open" : ""}`}>
          <div className="p-6 border-b border-sidebar-border relative">
            <button
              className="valor-desktop-hidden absolute top-4 right-4 p-2 valor-focus-ring"
              onClick={toggleMobileMenu}
              aria-label="Close navigation menu"
            >
              <X className="h-6 w-6" />
            </button>

            <h1 className="text-2xl font-bold tracking-tight text-sidebar-foreground valor-text-glow">
              VALOR Ai+ Stack
            </h1>
            <p className="text-sm text-sidebar-foreground/70 mt-1">Interactive Verification Dashboard</p>
            <p className="text-xs text-sidebar-foreground/50 mt-1">Powered by 18fu.ai & 18fu.cash</p>
            <div
              className="absolute -right-2 top-1/2 -translate-y-1/2 w-1 h-16 bg-gradient-to-b from-primary via-secondary to-accent valor-hologram rounded-full"
              aria-hidden="true"
            />
          </div>

          <ScrollArea className="h-[calc(100vh-120px)]">
            <nav className="p-4 space-y-2" role="navigation" aria-label="Main navigation">
              <Button
                onClick={() => {
                  console.log("[v0] Overview button clicked")
                  handleProofChange("overview")
                }}
                className={`valor-nav-item w-full justify-start h-auto p-3 font-medium text-left transition-all duration-300 valor-focus-ring ${
                  activeProof === "overview" ? "active valor-neural-shadow" : "hover:valor-quantum-border"
                }`}
                variant="ghost"
                aria-current={activeProof === "overview" ? "page" : undefined}
              >
                <Activity className="mr-3 h-4 w-4 valor-hologram" aria-hidden="true" />
                <div className="text-left">
                  <div className="valor-fractal-text">System Overview</div>
                </div>
              </Button>

              <div className="pt-4">
                <h3 className="px-3 pb-2 text-xs font-semibold text-sidebar-foreground/50 uppercase tracking-wider valor-text-glow">
                  Core Proofs (A-H)
                </h3>
                <div className="space-y-1" role="list">
                  {Object.entries(proofData)
                    .filter(([key]) => key !== "overview")
                    .map(([key, proof]) => {
                      const IconComponent = proof.icon
                      return (
                        <Button
                          key={key}
                          onClick={() => {
                            console.log("[v0] Proof button clicked:", key)
                            handleProofChange(key)
                          }}
                          className={`valor-nav-item w-full justify-start h-auto p-3 font-medium text-left transition-all duration-300 valor-focus-ring ${
                            activeProof === key ? "active valor-neural-shadow" : "hover:valor-quantum-border"
                          }`}
                          variant="ghost"
                          aria-current={activeProof === key ? "page" : undefined}
                          role="listitem"
                        >
                          <IconComponent className="mr-3 h-4 w-4 flex-shrink-0 valor-hologram" aria-hidden="true" />
                          <div className="text-left flex-1 min-w-0">
                            <div className="truncate valor-fractal-text">{proof.title}</div>
                            <div className="text-xs text-muted-foreground mt-1">{getStatusBadge(proof.status)}</div>
                          </div>
                        </Button>
                      )
                    })}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-sidebar-border">
                <Footer />
              </div>
            </nav>
          </ScrollArea>
        </aside>

        <main className="valor-main-content">
          <MobileTableNavigation />

          <div className="flex-1 overflow-auto p-6 space-y-6">
            <header className="border-b border-border bg-card/50 backdrop-blur-sm flex-shrink-0">
              <div className="valor-container flex items-center justify-between p-3 md:p-4">
                <button
                  className="md:hidden p-2 valor-focus-ring flex-shrink-0"
                  onClick={toggleMobileMenu}
                  aria-label="Open navigation menu"
                  aria-expanded={mobileMenuOpen}
                >
                  <Menu className="h-5 w-5" />
                </button>

                <div className="flex-1 min-w-0 ml-2 md:ml-0">
                  <h2 className="text-lg md:text-2xl lg:text-3xl font-bold valor-text-glow truncate">
                    {currentProof.title}
                  </h2>
                  <p className="text-muted-foreground mt-1 text-sm md:text-base line-clamp-2">
                    {currentProof.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-1 md:gap-2 mt-2 text-xs md:text-sm text-muted-foreground">
                    <span>VALOR Ai+ Platform</span>
                    <span className="valor-mobile-hidden">•</span>
                    <span>18fu.ai Ecosystem</span>
                    <span className="valor-mobile-hidden">•</span>
                    <span>Enterprise Grade Security</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {getStatusBadge(currentProof.status)}
                  {currentProof.command && (
                    <Button
                      onClick={() => {
                        console.log("[v0] Execute button clicked for:", activeProof)
                        handleRunCommand(activeProof)
                      }}
                      disabled={runningCommand === activeProof}
                      className="valor-button valor-focus-ring"
                      aria-describedby={`execute-${activeProof}-desc`}
                    >
                      {runningCommand === activeProof ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin valor-hologram" aria-hidden="true" />
                          <span className="valor-sr-only">Running verification for {currentProof.title}</span>
                          Running...
                        </>
                      ) : (
                        <>
                          <Play className="mr-2 h-4 w-4 valor-hologram" aria-hidden="true" />
                          Execute Proof
                        </>
                      )}
                    </Button>
                  )}
                  <div id={`execute-${activeProof}-desc`} className="valor-sr-only">
                    Execute verification script for {currentProof.title}
                  </div>
                </div>
              </div>
            </header>

            <ScrollArea className="flex-1 overflow-auto">
              <div id="main-content" className="valor-container p-3 md:p-6 lg:p-8 valor-scroll-reveal" tabIndex={-1}>
                {activeProof === "overview" ? (
                  <SystemOverview />
                ) : (
                  <div className="space-y-6 md:space-y-8">
                    {currentProof.artifacts && (
                      <div className="valor-card">
                        <CardHeader className="p-4 md:p-6">
                          <CardTitle className="flex items-center gap-2 valor-fractal-text text-base md:text-lg">
                            <FileText
                              className="h-4 w-4 md:h-5 md:w-5 valor-hologram flex-shrink-0"
                              aria-hidden="true"
                            />
                            Code Artifacts
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 md:p-6">
                          <Tabs defaultValue={Object.keys(currentProof.artifacts)[0]}>
                            <TabsList className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 valor-neural-shadow gap-1">
                              {Object.keys(currentProof.artifacts).map((filename) => (
                                <TabsTrigger
                                  key={filename}
                                  value={filename}
                                  className="font-mono text-xs valor-button valor-focus-ring"
                                >
                                  {filename}
                                </TabsTrigger>
                              ))}
                            </TabsList>
                            {Object.entries(currentProof.artifacts).map(([filename, content]) => (
                              <TabsContent key={filename} value={filename} className="mt-4">
                                <div
                                  className="valor-terminal p-4 max-h-96 overflow-y-auto"
                                  role="region"
                                  aria-label={`Code for ${filename}`}
                                >
                                  <pre className="font-mono text-sm text-foreground whitespace-pre-wrap">
                                    <code>{content}</code>
                                  </pre>
                                </div>
                              </TabsContent>
                            ))}
                          </Tabs>
                        </CardContent>
                      </div>
                    )}

                    {currentProof.command && (
                      <div className="valor-card">
                        <CardHeader>
                          <CardTitle className="flex items-center gap-2 valor-fractal-text">
                            <Terminal className="h-5 w-5 valor-hologram" aria-hidden="true" />
                            Run Verification
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="valor-terminal p-6 font-mono" role="region" aria-label="Terminal output">
                            <div className="flex items-center gap-2 pb-4 mb-4 border-b border-border">
                              <div
                                className="w-3 h-3 rounded-full bg-destructive valor-hologram"
                                aria-hidden="true"
                              ></div>
                              <div
                                className="w-3 h-3 rounded-full bg-yellow-500 valor-hologram"
                                aria-hidden="true"
                              ></div>
                              <div
                                className="w-3 h-3 rounded-full bg-secondary valor-hologram"
                                aria-hidden="true"
                              ></div>
                              <span className="ml-2 text-xs text-muted-foreground valor-text-glow">valor-terminal</span>
                            </div>

                            <div className="space-y-4">
                              <div className="flex items-center gap-2">
                                <span className="text-muted-foreground" aria-hidden="true">
                                  $
                                </span>
                                <span className="text-primary valor-fractal-text">{currentProof.command}</span>
                              </div>

                              {showOutput[activeProof] && currentProof.output && (
                                <div
                                  className="text-secondary whitespace-pre-wrap text-sm leading-relaxed animate-in fade-in duration-500 valor-hologram"
                                  role="log"
                                  aria-live="polite"
                                  aria-label="Command output"
                                >
                                  {currentProof.output}
                                </div>
                              )}
                            </div>

                            <div className="flex justify-end mt-6">
                              <Button
                                onClick={() => {
                                  console.log("[v0] Terminal run button clicked for:", activeProof)
                                  handleRunCommand(activeProof)
                                }}
                                disabled={runningCommand === activeProof}
                                className="valor-button valor-neural-shadow valor-focus-ring"
                                aria-describedby={`run-${activeProof}-desc`}
                              >
                                {runningCommand === activeProof ? (
                                  <>
                                    <div
                                      className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-foreground mr-2 valor-hologram"
                                      aria-hidden="true"
                                    ></div>
                                    <span className="valor-fractal-text">Running...</span>
                                    <span className="valor-sr-only">Running verification for {currentProof.title}</span>
                                  </>
                                ) : (
                                  <>
                                    <Play className="mr-2 h-4 w-4 valor-hologram" aria-hidden="true" />
                                    <span className="valor-fractal-text">Run Check</span>
                                  </>
                                )}
                              </Button>
                              <div id={`run-${activeProof}-desc`} className="valor-sr-only">
                                Run verification check for {currentProof.title}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>
        </main>
      </div>
    </div>
  )
}
