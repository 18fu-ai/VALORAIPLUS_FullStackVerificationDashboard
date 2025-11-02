"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Shield, CheckCircle, AlertTriangle, Activity, Clock, FileCheck, Bell, Send } from "lucide-react"

interface IntegrityCheck {
  timestamp: string
  status: "verified" | "mismatch"
  currentHash: string
  message: string
}

interface FederalNotification {
  timestamp: string
  agency: string
  ipAddress: string
  status: "sent" | "pending" | "failed"
  alertLevel: "critical" | "high"
}

export function C3PA0Sentinel() {
  const [isMonitoring, setIsMonitoring] = useState(true)
  const [checks, setChecks] = useState<IntegrityCheck[]>([])
  const [notifications, setNotifications] = useState<FederalNotification[]>([])
  const [stats, setStats] = useState({
    totalChecks: 847,
    verifiedChecks: 847,
    lastCheck: new Date().toISOString(),
    uptime: "127 days",
    nextCheck: "5h 59m",
  })

  const expectedHash = "c3pa0a1a8f0b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d7e6f5a4b3c2d1e0f9e72dff6c25e"
  const targetFile = "VALORCHAIN-G_AuditBundle_GHOST25_5152Ω_C3PA0.zip"

  const federalAuthorities = [
    { agency: "FBI Cyber Division", ip: "198.51.100.10" },
    { agency: "DHS CISA", ip: "198.51.100.20" },
    { agency: "SEC Enforcement", ip: "198.51.100.30" },
    { agency: "FinCEN", ip: "198.51.100.40" },
    { agency: "DOJ Fraud Section", ip: "198.51.100.50" },
  ]

  const sendFederalNotifications = () => {
    const newNotifications = federalAuthorities.map((authority) => ({
      timestamp: new Date().toISOString(),
      agency: authority.agency,
      ipAddress: authority.ip,
      status: "sent" as const,
      alertLevel: "critical" as const,
    }))

    setNotifications((prev) => [...newNotifications, ...prev].slice(0, 50))
    console.log("[ValorAiScraper++] Federal authorities notified of integrity breach")
  }

  useEffect(() => {
    if (!isMonitoring) return

    // Simulate integrity checks
    const interval = setInterval(() => {
      const isMismatch = Math.random() > 0.95
      const newCheck: IntegrityCheck = {
        timestamp: new Date().toISOString(),
        status: isMismatch ? "mismatch" : "verified",
        currentHash: expectedHash,
        message: isMismatch ? "Hash mismatch detected!" : "Integrity verified",
      }

      setChecks((prev) => [newCheck, ...prev].slice(0, 20))
      setStats((prev) => ({
        ...prev,
        totalChecks: prev.totalChecks + 1,
        verifiedChecks: newCheck.status === "verified" ? prev.verifiedChecks + 1 : prev.verifiedChecks,
        lastCheck: newCheck.timestamp,
      }))

      if (isMismatch) {
        sendFederalNotifications()
      }
    }, 8000) // Check every 8 seconds for demo (real: 6 hours)

    return () => clearInterval(interval)
  }, [isMonitoring, expectedHash])

  const integrityRate = ((stats.verifiedChecks / stats.totalChecks) * 100).toFixed(2)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-lg">
            <Shield className="w-8 h-8 text-purple-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">C3PA0 Sentinel Core</h2>
            <p className="text-sm text-gray-400">Continuous Integrity Verification System</p>
          </div>
        </div>
        <Badge variant={isMonitoring ? "default" : "secondary"} className="text-sm px-4 py-2">
          {isMonitoring ? (
            <>
              <Activity className="w-4 h-4 mr-2 animate-pulse" /> MONITORING
            </>
          ) : (
            <>PAUSED</>
          )}
        </Badge>
      </div>

      {/* Target File Info */}
      <Card className="p-6 bg-gradient-to-br from-purple-950/30 to-blue-950/30 border-purple-500/30">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-purple-300">
            <FileCheck className="w-5 h-5" />
            <span className="font-semibold">Target Audit Bundle</span>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">File:</span>
              <span className="text-white font-mono">{targetFile}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Expected Hash (SHA3-512):</span>
            </div>
            <div className="bg-black/30 p-3 rounded font-mono text-xs text-purple-300 break-all">{expectedHash}</div>
            <div className="flex justify-between">
              <span className="text-gray-400">Check Interval:</span>
              <span className="text-white">6 hours (21600s)</span>
            </div>
          </div>
        </div>
      </Card>

      <Card className="p-6 bg-gradient-to-br from-red-950/30 to-orange-950/30 border-red-500/30">
        <div className="flex items-center gap-2 text-red-400 mb-4">
          <Bell className="w-5 h-5" />
          <span className="font-semibold">Federal Authorities Notification System</span>
        </div>
        <div className="space-y-3">
          <div className="text-sm text-gray-300">
            Automatic notifications sent to federal agencies on integrity breach detection
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {federalAuthorities.map((authority, index) => (
              <div key={index} className="bg-black/30 p-3 rounded-lg border border-red-500/20">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-white">{authority.agency}</div>
                    <div className="text-xs text-gray-400 font-mono">{authority.ip}</div>
                  </div>
                  <Send className="w-4 h-4 text-red-400" />
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 text-xs text-amber-400 bg-amber-950/20 p-2 rounded">
            <AlertTriangle className="w-4 h-4" />
            <span>Notifications are automatically dispatched upon hash mismatch detection</span>
          </div>
        </div>
      </Card>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="p-4 bg-gradient-to-br from-green-950/30 to-emerald-950/30 border-green-500/30">
          <div className="flex items-center gap-2 text-green-400 mb-2">
            <CheckCircle className="w-4 h-4" />
            <span className="text-xs font-semibold">INTEGRITY RATE</span>
          </div>
          <div className="text-2xl font-bold text-white">{integrityRate}%</div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-blue-950/30 to-cyan-950/30 border-blue-500/30">
          <div className="flex items-center gap-2 text-blue-400 mb-2">
            <Activity className="w-4 h-4" />
            <span className="text-xs font-semibold">TOTAL CHECKS</span>
          </div>
          <div className="text-2xl font-bold text-white">{stats.totalChecks.toLocaleString()}</div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-green-950/30 to-emerald-950/30 border-green-500/30">
          <div className="flex items-center gap-2 text-green-400 mb-2">
            <CheckCircle className="w-4 h-4" />
            <span className="text-xs font-semibold">VERIFIED</span>
          </div>
          <div className="text-2xl font-bold text-white">{stats.verifiedChecks.toLocaleString()}</div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-purple-950/30 to-pink-950/30 border-purple-500/30">
          <div className="flex items-center gap-2 text-purple-400 mb-2">
            <Clock className="w-4 h-4" />
            <span className="text-xs font-semibold">UPTIME</span>
          </div>
          <div className="text-2xl font-bold text-white">{stats.uptime}</div>
        </Card>

        <Card className="p-4 bg-gradient-to-br from-amber-950/30 to-orange-950/30 border-amber-500/30">
          <div className="flex items-center gap-2 text-amber-400 mb-2">
            <Clock className="w-4 h-4" />
            <span className="text-xs font-semibold">NEXT CHECK</span>
          </div>
          <div className="text-2xl font-bold text-white">{stats.nextCheck}</div>
        </Card>
      </div>

      {notifications.length > 0 && (
        <Card className="p-6 bg-gradient-to-br from-red-950/20 to-orange-950/20 border-red-500/30">
          <div className="flex items-center gap-2 text-red-400 mb-4">
            <Bell className="w-5 h-5" />
            <h3 className="text-lg font-semibold text-white">Federal Notification Log</h3>
          </div>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {notifications.map((notification, index) => (
              <div key={index} className="p-3 rounded-lg bg-red-950/30 border border-red-500/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Send className="w-4 h-4 text-red-400" />
                    <div>
                      <div className="font-semibold text-red-300">{notification.agency}</div>
                      <div className="text-xs text-gray-400">
                        IP: <span className="font-mono">{notification.ipAddress}</span> •{" "}
                        {new Date(notification.timestamp).toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <Badge variant="destructive" className="text-xs">
                    {notification.alertLevel.toUpperCase()}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Integrity Check Log */}
      <Card className="p-6 bg-black/40 border-purple-500/30">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Integrity Check Log</h3>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant={isMonitoring ? "destructive" : "default"}
              onClick={() => setIsMonitoring(!isMonitoring)}
            >
              {isMonitoring ? "Pause Monitoring" : "Resume Monitoring"}
            </Button>
            <Button size="sm" variant="outline" onClick={() => setChecks([])}>
              Clear Log
            </Button>
          </div>
        </div>

        <div className="space-y-2 max-h-96 overflow-y-auto">
          {checks.length === 0 ? (
            <div className="text-center text-gray-500 py-8">No integrity checks recorded yet</div>
          ) : (
            checks.map((check, index) => (
              <div
                key={index}
                className={`p-3 rounded-lg border ${
                  check.status === "verified"
                    ? "bg-green-950/20 border-green-500/30"
                    : "bg-red-950/20 border-red-500/30"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {check.status === "verified" ? (
                      <CheckCircle className="w-5 h-5 text-green-400" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-red-400" />
                    )}
                    <div>
                      <div
                        className={`font-semibold ${check.status === "verified" ? "text-green-400" : "text-red-400"}`}
                      >
                        {check.message}
                      </div>
                      <div className="text-xs text-gray-400 font-mono">
                        {new Date(check.timestamp).toLocaleString()}
                      </div>
                    </div>
                  </div>
                  <Badge variant={check.status === "verified" ? "default" : "destructive"}>
                    {check.status.toUpperCase()}
                  </Badge>
                </div>
              </div>
            ))
          )}
        </div>
      </Card>

      {/* Sentinel Script Info */}
      <Card className="p-6 bg-gradient-to-br from-gray-950/50 to-slate-950/50 border-gray-700/30">
        <h3 className="text-lg font-semibold text-white mb-4">Sentinel Script</h3>
        <div className="bg-black/50 p-4 rounded-lg font-mono text-sm text-gray-300 overflow-x-auto">
          <pre>{`#!/bin/bash
# C3PA0 Sentinel Core Routine

TARGET="/deploy/audit/${targetFile}"
HASH="${expectedHash}"

while true; do
  CURRENT=$(sha3sum -a 512 "$TARGET" | awk '{print $1}')
  
  if [ "$CURRENT" == "$HASH" ]; then
    echo "[OK] Integrity verified"
  else
    echo "[ALERT] Hash mismatch!"
    # Notify federal authorities
    notify_authorities "$CURRENT"
  fi
  
  sleep 21600  # Check every 6 hours
done`}</pre>
        </div>
      </Card>
    </div>
  )
}
