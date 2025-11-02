import { createPublicClient, createWalletClient, custom, http } from "viem"
import { sepolia } from "viem/chains"

// Contract ABIs (simplified for key functions)
export const GILLBTC_ABI = [
  {
    inputs: [
      { name: "to", type: "address" },
      { name: "amount", type: "uint256" },
    ],
    name: "mint",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [{ name: "account", type: "address" }],
    name: "balanceOf",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
] as const

export const VLPX_ABI = [
  {
    inputs: [
      { name: "to", type: "address" },
      { name: "amount", type: "uint256" },
    ],
    name: "mint",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [{ name: "account", type: "address" }],
    name: "balanceOf",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
] as const

export const NEWT_CONTROLLER_ABI = [
  {
    inputs: [],
    name: "trimbleTrapState",
    outputs: [{ name: "", type: "uint8" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ name: "newState", type: "uint8" }],
    name: "updateTrimbleTrapState",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      { name: "recipient", type: "address" },
      { name: "gillbtcAmount", type: "uint256" },
      { name: "vlpxAmount", type: "uint256" },
    ],
    name: "mintEvidenceNode",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
] as const

export const VALUE_GUARD_ABI = [
  {
    inputs: [{ name: "amount", type: "uint256" }],
    name: "stake",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [{ name: "amount", type: "uint256" }],
    name: "withdraw",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [{ name: "user", type: "address" }],
    name: "stakedBalances",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
] as const

export const SYSTEM_LOADER_ABI = [
  {
    inputs: [],
    name: "deploySystem",
    outputs: [
      { name: "", type: "address" },
      { name: "", type: "address" },
      { name: "", type: "address" },
      { name: "", type: "address" },
      { name: "", type: "address" },
    ],
    stateMutability: "nonpayable",
    type: "function",
  },
] as const

// Create public client for reading blockchain data
export const publicClient = createPublicClient({
  chain: sepolia, // Use sepolia for testing, mainnet for production
  transport: http(),
})

// Create wallet client for writing transactions
export function getWalletClient() {
  if (typeof window !== "undefined" && window.ethereum) {
    return createWalletClient({
      chain: sepolia,
      transport: custom(window.ethereum),
    })
  }
  return null
}

// Contract addresses (to be set after deployment)
export const CONTRACT_ADDRESSES = {
  SYSTEM_LOADER: process.env.NEXT_PUBLIC_SYSTEM_LOADER_ADDRESS || "",
  GILLBTC: process.env.NEXT_PUBLIC_GILLBTC_ADDRESS || "",
  VLPX: process.env.NEXT_PUBLIC_VLPX_ADDRESS || "",
  REGISTRY: process.env.NEXT_PUBLIC_REGISTRY_ADDRESS || "",
  CONTROLLER: process.env.NEXT_PUBLIC_CONTROLLER_ADDRESS || "",
  VALUE_GUARD: process.env.NEXT_PUBLIC_VALUE_GUARD_ADDRESS || "",
}
