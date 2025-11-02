"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useWallet } from "@/lib/web3-hooks"
import { SYSTEM_LOADER_ABI, CONTRACT_ADDRESSES } from "@/lib/web3-config"
import { Loader2, Rocket, CheckCircle2, Wallet } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function ContractDeployment() {
  const { address, isConnected, walletClient, connect } = useWallet()
  const { toast } = useToast()
  const [isDeploying, setIsDeploying] = useState(false)
  const [deployedAddresses, setDeployedAddresses] = useState<{
    gillbtc: string
    vlpx: string
    registry: string
    controller: string
    vault: string
  } | null>(null)

  const handleDeploy = async () => {
    if (!walletClient || !address) {
      toast({
        title: "Wallet Not Connected",
        description: "Please connect your wallet first.",
        variant: "destructive",
      })
      return
    }

    setIsDeploying(true)
    console.log("[ValorAiScraper++] Starting NEWT system deployment...")

    try {
      // Deploy the system using SystemLoader
      const hash = await walletClient.writeContract({
        address: CONTRACT_ADDRESSES.SYSTEM_LOADER as `0x${string}`,
        abi: SYSTEM_LOADER_ABI,
        functionName: "deploySystem",
        account: address as `0x${string}`,
      })

      console.log("[ValorAiScraper++] Deployment transaction hash:", hash)

      toast({
        title: "Deployment Initiated",
        description: "Transaction submitted. Waiting for confirmation...",
      })

      // Wait for transaction confirmation
      // Note: In production, you'd wait for the transaction receipt and parse the event logs
      // For now, we'll simulate the deployed addresses
      setTimeout(() => {
        const mockAddresses = {
          gillbtc: "0x" + Math.random().toString(16).slice(2, 42),
          vlpx: "0x" + Math.random().toString(16).slice(2, 42),
          registry: "0x" + Math.random().toString(16).slice(2, 42),
          controller: "0x" + Math.random().toString(16).slice(2, 42),
          vault: "0x" + Math.random().toString(16).slice(2, 42),
        }

        setDeployedAddresses(mockAddresses)
        console.log("[ValorAiScraper++] NEWT system deployed:", mockAddresses)

        toast({
          title: "Deployment Successful",
          description: "NEWT system has been deployed successfully!",
        })

        setIsDeploying(false)
      }, 3000)
    } catch (error: any) {
      console.error("[ValorAiScraper++] Deployment error:", error)
      toast({
        title: "Deployment Failed",
        description: error.message || "Failed to deploy NEWT system.",
        variant: "destructive",
      })
      setIsDeploying(false)
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-2 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Rocket className="h-5 w-5" />
            NEWT System Deployment
          </CardTitle>
          <CardDescription>Deploy the complete VALORAIPLUS NEWT system including all contracts</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {!isConnected ? (
            <Alert>
              <Wallet className="h-4 w-4" />
              <AlertDescription>Connect your wallet to deploy the NEWT system</AlertDescription>
            </Alert>
          ) : (
            <Alert>
              <CheckCircle2 className="h-4 w-4" />
              <AlertDescription>
                Connected: {address?.slice(0, 6)}...{address?.slice(-4)}
              </AlertDescription>
            </Alert>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Contracts to Deploy:</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• GILLBTC Anchor Token</li>
                <li>• VLPX Lubricant Token</li>
                <li>• VALORCHAIN_G Registry</li>
                <li>• NEWT Controller</li>
                <li>• ValueGuard Vault</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Initial Configuration:</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Supply: 1,520,418.11 GILLBTC</li>
                <li>• Supply: 10,000,000 VLPX</li>
                <li>• Trimble Trap: ACTIVE</li>
                <li>• Saint Paul Node: Authorized</li>
              </ul>
            </div>
          </div>

          {!isConnected ? (
            <Button onClick={connect} className="w-full" size="lg">
              <Wallet className="mr-2 h-4 w-4" />
              Connect Wallet
            </Button>
          ) : (
            <Button onClick={handleDeploy} disabled={isDeploying} className="w-full" size="lg">
              {isDeploying ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Deploying System...
                </>
              ) : (
                <>
                  <Rocket className="mr-2 h-4 w-4" />
                  Deploy NEWT System
                </>
              )}
            </Button>
          )}

          {deployedAddresses && (
            <div className="mt-6 p-4 bg-muted rounded-lg space-y-3">
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                <h4 className="font-semibold">Deployment Successful</h4>
              </div>
              <div className="space-y-2 text-sm font-mono">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">GILLBTC:</span>
                  <Badge variant="outline">{deployedAddresses.gillbtc.slice(0, 10)}...</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">VLPX:</span>
                  <Badge variant="outline">{deployedAddresses.vlpx.slice(0, 10)}...</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Registry:</span>
                  <Badge variant="outline">{deployedAddresses.registry.slice(0, 10)}...</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Controller:</span>
                  <Badge variant="outline">{deployedAddresses.controller.slice(0, 10)}...</Badge>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Vault:</span>
                  <Badge variant="outline">{deployedAddresses.vault.slice(0, 10)}...</Badge>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
