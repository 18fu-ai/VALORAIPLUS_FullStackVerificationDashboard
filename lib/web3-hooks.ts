"use client"

import { useState, useEffect } from "react"
import { getWalletClient } from "./web3-config"
import type { WalletClient } from "viem"

export function useWallet() {
  const [address, setAddress] = useState<string | null>(null)
  const [isConnected, setIsConnected] = useState(false)
  const [walletClient, setWalletClient] = useState<WalletClient | null>(null)

  useEffect(() => {
    checkConnection()
  }, [])

  const checkConnection = async () => {
    if (typeof window !== "undefined" && window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ method: "eth_accounts" })
        if (accounts.length > 0) {
          setAddress(accounts[0])
          setIsConnected(true)
          const client = getWalletClient()
          setWalletClient(client)
        }
      } catch (error) {
        console.log("[ValorAiScraper++] Error checking wallet connection:", error)
      }
    }
  }

  const connect = async () => {
    if (typeof window !== "undefined" && window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ method: "eth_requestAccounts" })
        setAddress(accounts[0])
        setIsConnected(true)
        const client = getWalletClient()
        setWalletClient(client)
        console.log("[ValorAiScraper++] Wallet connected:", accounts[0])
      } catch (error) {
        console.error("[ValorAiScraper++] Error connecting wallet:", error)
        throw error
      }
    } else {
      throw new Error("No Ethereum wallet found. Please install MetaMask.")
    }
  }

  const disconnect = () => {
    setAddress(null)
    setIsConnected(false)
    setWalletClient(null)
  }

  return { address, isConnected, walletClient, connect, disconnect }
}

declare global {
  interface Window {
    ethereum?: any
  }
}
