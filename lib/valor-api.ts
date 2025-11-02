// Valor Ai+//e API Client Library

export interface ValorAPIResponse<T> {
  success: boolean
  data?: T
  error?: string
  timestamp: string
}

class ValorAPI {
  private baseUrl: string

  constructor() {
    this.baseUrl = "/api/valor"
  }

  private async request<T>(endpoint: string, options?: RequestInit): Promise<ValorAPIResponse<T>> {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        ...options,
        headers: {
          "Content-Type": "application/json",
          ...options?.headers,
        },
      })

      const data = await response.json()
      return data
    } catch (error) {
      console.error("[ValorAiScraper++] Valor API Error:", error)
      return {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error",
        timestamp: new Date().toISOString(),
      }
    }
  }

  // Treasury API
  async getTreasury() {
    return this.request("/treasury", { method: "GET" })
  }

  async updateTreasury(action: string, asset: string, amount?: number) {
    return this.request("/treasury", {
      method: "POST",
      body: JSON.stringify({ action, asset, amount }),
    })
  }

  // Trading API
  async getTradingData(symbol?: string) {
    const query = symbol ? `?symbol=${symbol}` : ""
    return this.request(`/trading${query}`, { method: "GET" })
  }

  // Audit API
  async getAuditData() {
    return this.request("/audit", { method: "GET" })
  }

  async initiateAudit(token: string, action: string) {
    return this.request("/audit", {
      method: "POST",
      body: JSON.stringify({ action, token }),
    })
  }

  // Security API
  async getSecurityData() {
    return this.request("/security", { method: "GET" })
  }

  async executeSecurityAction(action: string, params?: Record<string, any>) {
    return this.request("/security", {
      method: "POST",
      body: JSON.stringify({ action, ...params }),
    })
  }
}

export const valorAPI = new ValorAPI()
