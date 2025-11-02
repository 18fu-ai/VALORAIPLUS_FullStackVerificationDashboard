"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Lock, CheckCircle2 } from "lucide-react"
import Image from "next/image"

export function AzreiTripleLock() {
  const [showDetails, setShowDetails] = useState(false)

  const locks = [
    {
      name: "Saint Paul Node Covenant Ring",
      status: "ACTIVE",
      description: "Outer security perimeter with covenant-based access control",
      color: "text-emerald-400",
    },
    {
      name: "ValorAi2e Exchange Core",
      status: "ACTIVE",
      description: "Middle layer exchange protocol with real-time validation",
      color: "text-emerald-400",
    },
    {
      name: "Azrei Seed / GillsonRoot Seal",
      status: "ACTIVE",
      description: "Inner cryptographic seal with GillsonRoot verification",
      color: "text-emerald-400",
    },
  ]

  return (
    <Card className="border-emerald-500/30 bg-gradient-to-br from-emerald-950/50 to-black">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="h-6 w-6 text-emerald-400" />
            <CardTitle className="text-emerald-400">AZREI TRIPLE LOCK</CardTitle>
          </div>
          <Badge variant="outline" className="border-emerald-400 text-emerald-400">
            <CheckCircle2 className="mr-1 h-3 w-3" />
            ALL LOCKS ACTIVE
          </Badge>
        </div>
        <CardDescription className="text-emerald-300/70">
          Three-layer security architecture protecting the VALORAI2E system
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Security Seal */}
        <div className="flex justify-center">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="relative group cursor-pointer transition-transform hover:scale-105"
            aria-label="Toggle AZREI Triple Lock details"
          >
            <Image
              src="/images/azrei-triple-lock.svg"
              alt="AZREI Triple Lock Security Seal"
              width={300}
              height={300}
              className="rounded-lg"
            />
            <div className="absolute inset-0 bg-emerald-400/0 group-hover:bg-emerald-400/10 rounded-lg transition-colors" />
          </button>
        </div>

        {/* Lock Status Details */}
        {showDetails && (
          <div className="space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
            {locks.map((lock, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-3 rounded-lg bg-emerald-950/30 border border-emerald-500/20"
              >
                <Lock className={`h-5 w-5 mt-0.5 ${lock.color}`} />
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-sm text-emerald-300">
                      Lock {index + 1}: {lock.name}
                    </h4>
                    <Badge variant="outline" className="border-emerald-400 text-emerald-400 text-xs">
                      {lock.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-emerald-300/60">{lock.description}</p>
                </div>
              </div>
            ))}

            {/* Module ID */}
            <div className="pt-3 border-t border-emerald-500/20">
              <p className="text-xs font-mono text-emerald-300/50 text-center">
                VALORAI2E_MODULE_ID: valorai2e_core_v2_1
              </p>
            </div>
          </div>
        )}

        {/* Security Metrics */}
        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-emerald-500/20">
          <div className="text-center">
            <div className="text-2xl font-bold text-emerald-400">3/3</div>
            <div className="text-xs text-emerald-300/60">Locks Active</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-emerald-400">100%</div>
            <div className="text-xs text-emerald-300/60">Security Level</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-emerald-400">0</div>
            <div className="text-xs text-emerald-300/60">Breaches</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
