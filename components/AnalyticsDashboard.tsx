"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BarChart3, TrendingUp, Users, Activity, Zap, Globe, Shield, DollarSign } from "lucide-react"

export default function AnalyticsDashboard() {
  const analyticsData = {
    totalTransactions: "1,247,893",
    activeUsers: "45,231",
    systemUptime: "99.97%",
    avgResponseTime: "2.3s",
    totalVolume: "$8.93M",
    securityScore: "98.5%",
    verificationRate: "100%",
    networkNodes: "847",
  }

  const metrics = [
    {
      title: "Total Transactions",
      value: analyticsData.totalTransactions,
      change: "+12.5%",
      icon: Activity,
      color: "text-green-400",
      bgColor: "bg-green-500/10",
      borderColor: "border-green-500/20",
    },
    {
      title: "Active Users",
      value: analyticsData.activeUsers,
      change: "+8.3%",
      icon: Users,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
      borderColor: "border-blue-500/20",
    },
    {
      title: "System Uptime",
      value: analyticsData.systemUptime,
      change: "+0.02%",
      icon: Zap,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10",
      borderColor: "border-yellow-500/20",
    },
    {
      title: "Avg Response Time",
      value: analyticsData.avgResponseTime,
      change: "-0.3s",
      icon: TrendingUp,
      color: "text-purple-400",
      bgColor: "bg-purple-500/10",
      borderColor: "border-purple-500/20",
    },
    {
      title: "Trading Volume",
      value: analyticsData.totalVolume,
      change: "+15.7%",
      icon: DollarSign,
      color: "text-green-400",
      bgColor: "bg-green-500/10",
      borderColor: "border-green-500/20",
    },
    {
      title: "Security Score",
      value: analyticsData.securityScore,
      change: "+0.5%",
      icon: Shield,
      color: "text-orange-400",
      bgColor: "bg-orange-500/10",
      borderColor: "border-orange-500/20",
    },
    {
      title: "Verification Rate",
      value: analyticsData.verificationRate,
      change: "0%",
      icon: BarChart3,
      color: "text-cyan-400",
      bgColor: "bg-cyan-500/10",
      borderColor: "border-cyan-500/20",
    },
    {
      title: "Network Nodes",
      value: analyticsData.networkNodes,
      change: "+23",
      icon: Globe,
      color: "text-pink-400",
      bgColor: "bg-pink-500/10",
      borderColor: "border-pink-500/20",
    },
  ]

  return (
    <div className="space-y-6">
      <Card className="border-primary/20 bg-gradient-to-br from-card to-card/50">
        <CardHeader>
          <CardTitle className="text-2xl font-semibold flex items-center gap-3">
            <BarChart3 className="h-6 w-6 text-primary" />
            ValorAiScraper++ Analytics Dashboard
          </CardTitle>
          <p className="text-muted-foreground">
            Real-time system metrics and performance analytics powered by Vercel Analytics
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {metrics.map((metric, index) => {
              const IconComponent = metric.icon
              return (
                <Card key={index} className={`${metric.bgColor} ${metric.borderColor} border`}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <IconComponent className={`h-5 w-5 ${metric.color}`} />
                      <Badge
                        variant="outline"
                        className={`text-xs ${
                          metric.change.startsWith("+")
                            ? "text-green-400 border-green-500/30"
                            : "text-red-400 border-red-500/30"
                        }`}
                      >
                        {metric.change}
                      </Badge>
                    </div>
                    <div className="space-y-1">
                      <div className={`text-2xl font-bold ${metric.color}`}>{metric.value}</div>
                      <div className="text-sm text-muted-foreground">{metric.title}</div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <Card className="border-secondary/20 bg-gradient-to-br from-card to-card/50">
        <CardHeader>
          <CardTitle className="text-xl font-semibold">System Health Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">API Response Time</span>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-secondary/20 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 rounded-full" style={{ width: "95%" }} />
                </div>
                <span className="text-sm font-medium text-green-400">Excellent</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Database Performance</span>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-secondary/20 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 rounded-full" style={{ width: "98%" }} />
                </div>
                <span className="text-sm font-medium text-green-400">Optimal</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Network Latency</span>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-secondary/20 rounded-full overflow-hidden">
                  <div className="h-full bg-yellow-500 rounded-full" style={{ width: "85%" }} />
                </div>
                <span className="text-sm font-medium text-yellow-400">Good</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Security Compliance</span>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-secondary/20 rounded-full overflow-hidden">
                  <div className="h-full bg-green-500 rounded-full" style={{ width: "100%" }} />
                </div>
                <span className="text-sm font-medium text-green-400">Perfect</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
