"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { useWallet } from "@/lib/web3-hooks"
import { useToast } from "@/hooks/use-toast"
import { Shield, Key, Users, Database, AlertTriangle, CheckCircle2 } from "lucide-react"

export function SaintPaulNodeAdmin() {
  const { address, isConnected } = useWallet()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  // Role management state
  const [roleAddress, setRoleAddress] = useState("")
  const [selectedRole, setSelectedRole] = useState<"MINTER" | "SAINT_PAUL_NODE">("MINTER")

  // Merkle root state
  const [assetId, setAssetId] = useState("")
  const [merkleRoot, setMerkleRoot] = useState("")
  const [ownerAddress, setOwnerAddress] = useState("")

  // System control state
  const [isSaintPaulNode, setIsSaintPaulNode] = useState(true)

  const handleGrantRole = async () => {
    if (!isConnected) {
      toast({ title: "Wallet not connected", variant: "destructive" })
      return
    }

    setIsLoading(true)
    console.log("[ValorAiScraper++] Granting role:", selectedRole, "to", roleAddress)

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))

      toast({
        title: "Role Granted",
        description: `${selectedRole} role granted to ${roleAddress.slice(0, 6)}...`,
      })
      setRoleAddress("")
    } catch (error: any) {
      toast({ title: "Grant Failed", description: error.message, variant: "destructive" })
    } finally {
      setIsLoading(false)
    }
  }

  const handleRevokeRole = async () => {
    if (!isConnected) {
      toast({ title: "Wallet not connected", variant: "destructive" })
      return
    }

    setIsLoading(true)
    console.log("[ValorAiScraper++] Revoking role:", selectedRole, "from", roleAddress)

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))

      toast({
        title: "Role Revoked",
        description: `${selectedRole} role revoked from ${roleAddress.slice(0, 6)}...`,
      })
      setRoleAddress("")
    } catch (error: any) {
      toast({ title: "Revoke Failed", description: error.message, variant: "destructive" })
    } finally {
      setIsLoading(false)
    }
  }

  const handleRegisterAsset = async () => {
    if (!isConnected) {
      toast({ title: "Wallet not connected", variant: "destructive" })
      return
    }

    setIsLoading(true)
    console.log("[ValorAiScraper++] Registering asset:", { assetId, ownerAddress, merkleRoot })

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))

      toast({
        title: "Asset Registered",
        description: `Asset ${assetId} registered in VALORCHAIN_G`,
      })
      setAssetId("")
      setMerkleRoot("")
      setOwnerAddress("")
    } catch (error: any) {
      toast({ title: "Registration Failed", description: error.message, variant: "destructive" })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {isSaintPaulNode ? (
        <Alert className="border-green-500/50 bg-green-500/10">
          <CheckCircle2 className="h-4 w-4 text-green-500" />
          <AlertDescription>
            Saint Paul Node access confirmed. You have full administrative privileges.
          </AlertDescription>
        </Alert>
      ) : (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>Saint Paul Node access required. Connect with authorized wallet.</AlertDescription>
        </Alert>
      )}

      <Tabs defaultValue="roles" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="roles">Role Management</TabsTrigger>
          <TabsTrigger value="registry">Asset Registry</TabsTrigger>
          <TabsTrigger value="system">System Control</TabsTrigger>
        </TabsList>

        <TabsContent value="roles" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Access Control Management
              </CardTitle>
              <CardDescription>Grant or revoke roles for NEWT system contracts</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Select Role</Label>
                  <div className="flex gap-2">
                    <Button
                      variant={selectedRole === "MINTER" ? "default" : "outline"}
                      onClick={() => setSelectedRole("MINTER")}
                      className="flex-1"
                    >
                      MINTER_ROLE
                    </Button>
                    <Button
                      variant={selectedRole === "SAINT_PAUL_NODE" ? "default" : "outline"}
                      onClick={() => setSelectedRole("SAINT_PAUL_NODE")}
                      className="flex-1"
                    >
                      SAINT_PAUL_NODE
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="role-address">Address</Label>
                  <Input
                    id="role-address"
                    placeholder="0x..."
                    value={roleAddress}
                    onChange={(e) => setRoleAddress(e.target.value)}
                    disabled={!isConnected || isLoading || !isSaintPaulNode}
                  />
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={handleGrantRole}
                    disabled={!isConnected || isLoading || !roleAddress || !isSaintPaulNode}
                    className="flex-1"
                  >
                    <Key className="mr-2 h-4 w-4" />
                    Grant Role
                  </Button>
                  <Button
                    onClick={handleRevokeRole}
                    disabled={!isConnected || isLoading || !roleAddress || !isSaintPaulNode}
                    variant="destructive"
                    className="flex-1"
                  >
                    <AlertTriangle className="mr-2 h-4 w-4" />
                    Revoke Role
                  </Button>
                </div>
              </div>

              <div className="border-t pt-6">
                <h4 className="font-semibold text-sm mb-3">Current Role Holders</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 bg-muted rounded">
                    <span className="text-sm font-mono">
                      {address?.slice(0, 10)}...{address?.slice(-8)}
                    </span>
                    <Badge>SAINT_PAUL_NODE</Badge>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-muted rounded">
                    <span className="text-sm font-mono">0x1234...5678</span>
                    <Badge variant="secondary">MINTER_ROLE</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="registry" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                VALORCHAIN_G Asset Registry
              </CardTitle>
              <CardDescription>Register assets with merkle root verification</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="space-y-2">
                  <Label htmlFor="asset-id">Asset ID (bytes32)</Label>
                  <Input
                    id="asset-id"
                    placeholder="0x..."
                    value={assetId}
                    onChange={(e) => setAssetId(e.target.value)}
                    disabled={!isConnected || isLoading || !isSaintPaulNode}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="owner-address">Owner Address</Label>
                  <Input
                    id="owner-address"
                    placeholder="0x..."
                    value={ownerAddress}
                    onChange={(e) => setOwnerAddress(e.target.value)}
                    disabled={!isConnected || isLoading || !isSaintPaulNode}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="merkle-root">Merkle Root (bytes32)</Label>
                  <Input
                    id="merkle-root"
                    placeholder="0x..."
                    value={merkleRoot}
                    onChange={(e) => setMerkleRoot(e.target.value)}
                    disabled={!isConnected || isLoading || !isSaintPaulNode}
                  />
                </div>

                <Button
                  onClick={handleRegisterAsset}
                  disabled={!isConnected || isLoading || !assetId || !ownerAddress || !merkleRoot || !isSaintPaulNode}
                  className="w-full"
                >
                  <Database className="mr-2 h-4 w-4" />
                  Register Asset
                </Button>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-semibold text-sm mb-3">Recent Registrations</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between p-2 bg-muted rounded">
                    <span className="font-mono">0xabcd...1234</span>
                    <span className="text-muted-foreground">2 hours ago</span>
                  </div>
                  <div className="flex justify-between p-2 bg-muted rounded">
                    <span className="font-mono">0xef56...7890</span>
                    <span className="text-muted-foreground">5 hours ago</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="system" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                System Control Panel
              </CardTitle>
              <CardDescription>Monitor and control NEWT system operations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-muted rounded-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">System Status</span>
                    <Badge className="bg-green-500">OPERATIONAL</Badge>
                  </div>
                  <div className="text-xs text-muted-foreground">All contracts functioning normally</div>
                </div>

                <div className="p-4 bg-muted rounded-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Trimble Trap</span>
                    <Badge variant="secondary">ACTIVE</Badge>
                  </div>
                  <div className="text-xs text-muted-foreground">Evidence node minting enabled</div>
                </div>

                <div className="p-4 bg-muted rounded-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Total Supply</span>
                    <span className="font-mono text-sm">1,520,418.11</span>
                  </div>
                  <div className="text-xs text-muted-foreground">GILLBTC in circulation</div>
                </div>

                <div className="p-4 bg-muted rounded-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Vault TVL</span>
                    <span className="font-mono text-sm">15,420.18</span>
                  </div>
                  <div className="text-xs text-muted-foreground">GILLBTC staked in ValueGuard</div>
                </div>
              </div>

              <div className="border-t pt-4">
                <h4 className="font-semibold text-sm mb-3">Emergency Controls</h4>
                <div className="space-y-2">
                  <Button variant="outline" className="w-full bg-transparent" disabled={!isSaintPaulNode}>
                    Pause All Contracts
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent" disabled={!isSaintPaulNode}>
                    Emergency Withdraw
                  </Button>
                  <Button variant="destructive" className="w-full" disabled={!isSaintPaulNode}>
                    Trigger Trimble Trap
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
