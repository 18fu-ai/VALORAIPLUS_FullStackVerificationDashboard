"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import {
  Shield,
  Lock,
  Thermometer,
  FileText,
  Link,
  DollarSign,
  Eye,
  Code,
  Activity,
  CheckCircle,
  BarChart3,
  Zap,
  Globe,
  Database,
} from "lucide-react"
import AnalyticsDashboard from "@/components/AnalyticsDashboard"

const systemMetrics = [
  {
    title: "System Uptime",
    value: "99.97%",
    description: "Last 30 days",
    icon: Activity,
    color: "text-green-500",
  },
  {
    title: "Verification Speed",
    value: "< 2.3s",
    description: "Average proof time",
    icon: Zap,
    color: "text-yellow-500",
  },
  {
    title: "Security Level",
    value: "Quantum Safe",
    description: "Post-quantum ready",
    icon: Shield,
    color: "text-blue-500",
  },
  {
    title: "Network Status",
    value: "Operational",
    description: "All systems green",
    icon: Globe,
    color: "text-green-500",
  },
]

const coreComponents = [
  {
    id: "pqCrypto",
    title: "🛡️ A. PQ Cryptography",
    description: "🔐 Dual-signature quantum resistance",
    icon: Shield,
    status: "verified",
    category: "Cryptography",
  },
  {
    id: "e2eCommitment",
    title: "🔒 B. End-to-End Commitment",
    description: "⚓ Four-Anchor verification protocol",
    icon: Lock,
    status: "verified",
    category: "Integrity",
  },
  {
    id: "thermalStability",
    title: "🌡️ C. Thermal Stability",
    description: "🎛️ Lyapunov control system",
    icon: Thermometer,
    status: "verified",
    category: "Stability",
  },
  {
    id: "tlaSpec",
    title: "📋 D. TLA+ Specification",
    description: "🔬 Formal verification models",
    icon: FileText,
    status: "verified",
    category: "Formal Methods",
  },
  {
    id: "onchainConsistency",
    title: "🔗 E. On-Chain Consistency",
    description: "⛓️ Blockchain state verification",
    icon: Link,
    status: "verified",
    category: "Blockchain",
  },
  {
    id: "collateralSafety",
    title: "💰 F. Collateral Safety",
    description: "⚖️ Risk assessment framework",
    icon: DollarSign,
    status: "verified",
    category: "Financial",
  },
  {
    id: "zkBlueprint",
    title: "👁️ final G.DG77.77X.sol",
    description: "🔐 Zero-knowledge proofs",
    icon: Eye,
    status: "verified",
    category: "Privacy",
  },
  {
    id: "verificationScripts",
    title: "💻 H. Verification Scripts",
    description: "⚙️ Automated proof execution",
    icon: Code,
    status: "verified",
    category: "Automation",
  },
]

const getStatusBadge = (status: string) => {
  const variants = {
    verified: "bg-green-500/20 text-green-500 border-green-500/30",
    pending: "bg-yellow-500/20 text-yellow-500 border-yellow-500/30",
    error: "bg-red-500/20 text-red-500 border-red-500/30",
  }

  return (
    <Badge variant="outline" className={variants[status as keyof typeof variants]}>
      <CheckCircle className="h-3 w-3 mr-1" />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  )
}

export default function SystemOverview() {
  const [showAnalytics, setShowAnalytics] = useState(false)

  return (
    <div className="space-y-8">
      {/* System Status Header */}
      <Card className="border-primary/20 bg-gradient-to-br from-card to-card/50 valor-neural-shadow">
        <CardHeader>
          <CardTitle className="text-3xl font-bold valor-fractal-text flex items-center gap-3">
            <Activity className="h-8 w-8 valor-hologram text-primary" />
            Valor Ai+//e Proof Stack Overview
          </CardTitle>
          <p className="text-muted-foreground text-lg">
            Comprehensive verification system ensuring end-to-end security, integrity, and stability through eight
            interconnected proof components.
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {systemMetrics.map((metric, index) => {
              const IconComponent = metric.icon
              return (
                <div key={index} className="text-center space-y-2">
                  <div className="flex justify-center">
                    <IconComponent className={`h-8 w-8 ${metric.color} valor-hologram`} />
                  </div>
                  <div className="space-y-1">
                    <div className="text-2xl font-bold valor-text-glow">{metric.value}</div>
                    <div className="text-sm font-medium text-foreground">{metric.title}</div>
                    <div className="text-xs text-muted-foreground">{metric.description}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Architecture Diagram */}
      <Card className="border-secondary/20 bg-gradient-to-br from-card to-card/50 valor-neural-shadow">
        <CardHeader>
          <CardTitle className="text-2xl font-semibold valor-fractal-text flex items-center gap-3">
            <BarChart3 className="h-6 w-6 valor-hologram text-secondary" />
            System Architecture
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-lg">
                <Database className="h-5 w-5 text-primary" />
                <span className="font-semibold text-primary">VALOR Ai+ Core Engine</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {coreComponents.map((component, index) => {
                const IconComponent = component.icon
                return (
                  <Card
                    key={component.id}
                    className="border-accent/20 hover:border-accent/40 transition-all duration-300 cursor-pointer valor-card"
                  >
                    <CardContent className="p-4">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between">
                          <IconComponent className="h-6 w-6 text-accent valor-hologram flex-shrink-0" />
                          {getStatusBadge(component.status)}
                        </div>
                        <div className="space-y-2">
                          <h3 className="font-semibold text-sm leading-tight valor-text-glow">{component.title}</h3>
                          <p className="text-xs text-muted-foreground leading-relaxed">{component.description}</p>
                          <div className="flex items-center gap-2">
                            <Badge variant="secondary" className="text-xs">
                              {component.category}
                            </Badge>
                            <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-xs">
                              ✅ ACTIVE
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Features */}
      <Card className="border-accent/20 bg-gradient-to-br from-card to-card/50 valor-neural-shadow">
        <CardHeader>
          <CardTitle className="text-2xl font-semibold valor-fractal-text flex items-center gap-3">
            <Zap className="h-6 w-6 valor-hologram text-accent" />
            Key Features & Benefits
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-3">
              <h3 className="font-semibold text-primary valor-text-glow">Security First</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Post-quantum cryptographic protection</li>
                <li>• Zero-knowledge proof systems</li>
                <li>• Multi-layer verification protocols</li>
                <li>• Formal mathematical guarantees</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold text-secondary valor-text-glow">Performance Optimized</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Sub-3 second verification times</li>
                <li>• Thermal stability monitoring</li>
                <li>• Automated proof generation</li>
                <li>• Real-time system diagnostics</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold text-accent valor-text-glow">Enterprise Ready</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• 99.97% system uptime</li>
                <li>• Comprehensive audit trails</li>
                <li>• Regulatory compliance support</li>
                <li>• 24/7 monitoring & alerts</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card className="border-primary/20 bg-gradient-to-br from-card to-card/50 valor-neural-shadow">
        <CardHeader>
          <CardTitle className="text-xl font-semibold valor-fractal-text">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <Button className="valor-button valor-focus-ring" size="sm">
              <Shield className="h-4 w-4 mr-2" />
              Run Full Verification
            </Button>
            <Button variant="outline" className="valor-focus-ring bg-transparent" size="sm">
              <FileText className="h-4 w-4 mr-2" />
              Generate Report
            </Button>
            <Button
              variant="outline"
              className="valor-focus-ring bg-transparent"
              size="sm"
              onClick={() => setShowAnalytics(!showAnalytics)}
            >
              <BarChart3 className="h-4 w-4 mr-2" />
              {showAnalytics ? "Hide Analytics" : "View Analytics"}
            </Button>
            <Button variant="outline" className="valor-focus-ring bg-transparent" size="sm">
              <Database className="h-4 w-4 mr-2" />
              Export Data
            </Button>
          </div>
        </CardContent>
      </Card>

      {showAnalytics && <AnalyticsDashboard />}
    </div>
  )
}
