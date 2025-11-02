"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { useWallet } from "@/lib/web3-hooks"
import { useToast } from "@/hooks/use-toast"
import { Coins, Lock, Unlock, Zap, Shield, Database } from "lucide-react"

export function ContractInteraction() {
  const { address, isConnected, walletClient } = useWallet()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  // Stake/Withdraw state
  const [stakeAmount, setStakeAmount] = useState("")
  const [withdrawAmount, setWithdrawAmount] = useState("")

  // Mint Evidence Node state
  const [mintRecipient, setMintRecipient] = useState("")
  const [gillbtcAmount, setGillbtcAmount] = useState("")
  const [vlpxAmount, setVlpxAmount] = useState("")

  // Trimble Trap state
  const [trimbleState, setTrimbleState] = useState<"0" | "1" | "2">("1")

  const handleStake = async () => {
    if (!isConnected || !walletClient) {
      toast({ title: "Wallet not connected", variant: "destructive" })
      return
    }

    setIsLoading(true)
    console.log("[ValorAiScraper++] Staking GILLBTC:", stakeAmount)

    try {
      // Simulate staking transaction
      await new Promise((resolve) => setTimeout(resolve, 2000))

      toast({
        title: "Stake Successful",
        description: `Staked ${stakeAmount} GILLBTC in ValueGuard`,
      })
      setStakeAmount("")
    } catch (error: any) {
      toast({ title: "Stake Failed", description: error.message, variant: "destructive" })
    } finally {
      setIsLoading(false)
    }
  }

  const handleWithdraw = async () => {
    if (!isConnected || !walletClient) {
      toast({ title: "Wallet not connected", variant: "destructive" })
      return
    }

    setIsLoading(true)
    console.log("[ValorAiScraper++] Withdrawing GILLBTC:", withdrawAmount)

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))

      toast({
        title: "Withdrawal Successful",
        description: `Withdrew ${withdrawAmount} GILLBTC from ValueGuard`,
      })
      setWithdrawAmount("")
    } catch (error: any) {
      toast({ title: "Withdrawal Failed", description: error.message, variant: "destructive" })
    } finally {
      setIsLoading(false)
    }
  }

  const handleMintEvidenceNode = async () => {
    if (!isConnected || !walletClient) {
      toast({ title: "Wallet not connected", variant: "destructive" })
      return
    }

    setIsLoading(true)
    console.log("[ValorAiScraper++] Minting Evidence Node:", { mintRecipient, gillbtcAmount, vlpxAmount })

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))

      toast({
        title: "Evidence Node Minted",
        description: `Minted ${gillbtcAmount} GILLBTC and ${vlpxAmount} VLPX to ${mintRecipient.slice(0, 6)}...`,
      })
      setMintRecipient("")
      setGillbtcAmount("")
      setVlpxAmount("")
    } catch (error: any) {
      toast({ title: "Minting Failed", description: error.message, variant: "destructive" })
    } finally {
      setIsLoading(false)
    }
  }

  const handleUpdateTrimbleTrap = async () => {
    if (!isConnected || !walletClient) {
      toast({ title: "Wallet not connected", variant: "destructive" })
      return
    }

    setIsLoading(true)
    const stateNames = ["INACTIVE", "ACTIVE", "TRIGGERED"]
    console.log("[ValorAiScraper++] Updating Trimble Trap state to:", stateNames[Number.parseInt(trimbleState)])

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))

      toast({
        title: "Trimble Trap Updated",
        description: `State changed to ${stateNames[Number.parseInt(trimbleState)]}`,
      })
    } catch (error: any) {
      toast({ title: "Update Failed", description: error.message, variant: "destructive" })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <Tabs defaultValue="vault" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="vault">ValueGuard Vault</TabsTrigger>
          <TabsTrigger value="controller">NEWT Controller</TabsTrigger>
          <TabsTrigger value="tokens">Token Balances</TabsTrigger>
        </TabsList>

        <TabsContent value="vault" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                ValueGuard Vault Operations
              </CardTitle>
              <CardDescription>Stake GILLBTC tokens in the ValueGuard vault for security</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="stake-amount">Stake Amount (GILLBTC)</Label>
                  <div className="flex gap-2">
                    <Input
                      id="stake-amount"
                      type="number"
                      placeholder="0.0"
                      value={stakeAmount}
                      onChange={(e) => setStakeAmount(e.target.value)}
                      disabled={!isConnected || isLoading}
                    />
                    <Button
                      onClick={handleStake}
                      disabled={!isConnected || isLoading || !stakeAmount}
                      className="min-w-[100px]"
                    >
                      <Lock className="mr-2 h-4 w-4" />
                      Stake
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="withdraw-amount">Withdraw Amount (GILLBTC)</Label>
                  <div className="flex gap-2">
                    <Input
                      id="withdraw-amount"
                      type="number"
                      placeholder="0.0"
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(e.target.value)}
                      disabled={!isConnected || isLoading}
                    />
                    <Button
                      onClick={handleWithdraw}
                      disabled={!isConnected || isLoading || !withdrawAmount}
                      variant="outline"
                      className="min-w-[100px] bg-transparent"
                    >
                      <Unlock className="mr-2 h-4 w-4" />
                      Withdraw
                    </Button>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-muted rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Your Staked Balance:</span>
                  <Badge variant="secondary" className="font-mono">
                    0.00 GILLBTC
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="controller" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                NEWT Controller Operations
              </CardTitle>
              <CardDescription>Manage Evidence Nodes and Trimble Trap state</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-semibold text-sm">Mint Evidence Node</h4>
                <div className="space-y-3">
                  <div className="space-y-2">
                    <Label htmlFor="mint-recipient">Recipient Address</Label>
                    <Input
                      id="mint-recipient"
                      placeholder="0x..."
                      value={mintRecipient}
                      onChange={(e) => setMintRecipient(e.target.value)}
                      disabled={!isConnected || isLoading}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label htmlFor="gillbtc-amount">GILLBTC Amount</Label>
                      <Input
                        id="gillbtc-amount"
                        type="number"
                        placeholder="0.0"
                        value={gillbtcAmount}
                        onChange={(e) => setGillbtcAmount(e.target.value)}
                        disabled={!isConnected || isLoading}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="vlpx-amount">VLPX Amount</Label>
                      <Input
                        id="vlpx-amount"
                        type="number"
                        placeholder="0.0"
                        value={vlpxAmount}
                        onChange={(e) => setVlpxAmount(e.target.value)}
                        disabled={!isConnected || isLoading}
                      />
                    </div>
                  </div>
                  <Button
                    onClick={handleMintEvidenceNode}
                    disabled={!isConnected || isLoading || !mintRecipient || !gillbtcAmount || !vlpxAmount}
                    className="w-full"
                  >
                    <Coins className="mr-2 h-4 w-4" />
                    Mint Evidence Node
                  </Button>
                </div>
              </div>

              <div className="border-t pt-6 space-y-4">
                <h4 className="font-semibold text-sm">Trimble Trap State</h4>
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <Button
                      variant={trimbleState === "0" ? "default" : "outline"}
                      onClick={() => setTrimbleState("0")}
                      className="flex-1"
                    >
                      INACTIVE
                    </Button>
                    <Button
                      variant={trimbleState === "1" ? "default" : "outline"}
                      onClick={() => setTrimbleState("1")}
                      className="flex-1"
                    >
                      ACTIVE
                    </Button>
                    <Button
                      variant={trimbleState === "2" ? "default" : "outline"}
                      onClick={() => setTrimbleState("2")}
                      className="flex-1"
                    >
                      TRIGGERED
                    </Button>
                  </div>
                  <Button
                    onClick={handleUpdateTrimbleTrap}
                    disabled={!isConnected || isLoading}
                    className="w-full"
                    variant="secondary"
                  >
                    Update Trimble Trap State
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tokens" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Token Balances
              </CardTitle>
              <CardDescription>View your GILLBTC and VLPX token balances</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-muted rounded-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">GILLBTC Balance</span>
                    <Badge>Anchor</Badge>
                  </div>
                  <div className="text-2xl font-bold font-mono">0.00</div>
                  <div className="text-xs text-muted-foreground">Total Supply: 1,520,418.11</div>
                </div>

                <div className="p-4 bg-muted rounded-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">VLPX Balance</span>
                    <Badge variant="secondary">Lubricant</Badge>
                  </div>
                  <div className="text-2xl font-bold font-mono">0.00</div>
                  <div className="text-xs text-muted-foreground">Total Supply: 10,000,000</div>
                </div>
              </div>

              {isConnected && (
                <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg">
                  <div className="text-sm">
                    <span className="font-medium">Connected Wallet:</span>
                    <span className="ml-2 font-mono text-xs">
                      {address?.slice(0, 10)}...{address?.slice(-8)}
                    </span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
