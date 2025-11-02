export class ValorAiPlusAnchorV0 {
  private module_id: string
  private btc_txid: string
  private merkle_root: string
  private signature: string
  private endpoint: string
  private entropy: string
  private chain: any[]
  private intervalId: NodeJS.Timeout | null = null

  constructor({
    module_id = "valoraiplus_universal_anchor_v0",
    btc_txid = "VALORAIPLUS_BTC_TX_V0",
    merkle_root = "VALORCHAIN-G-ROOT-777Ξ",
    gillson_root_signature = "DG77.77X-Ξ",
    endpoint = "/api/anchor",
    update = 10000,
  }: {
    module_id?: string
    btc_txid?: string
    merkle_root?: string
    gillson_root_signature?: string
    endpoint?: string
    update?: number
  }) {
    this.module_id = module_id
    this.btc_txid = btc_txid
    this.merkle_root = merkle_root
    this.signature = gillson_root_signature
    this.endpoint = endpoint
    this.entropy = (Math.random() * 7.77e12).toFixed(12)
    this.chain = []
    this._ignite(update)
  }

  private _ignite(interval: number) {
    this.intervalId = setInterval(() => this._broadcast(), interval)
  }

  private async _broadcast() {
    const ts = new Date().toISOString()
    const digest = await this._digest(ts + this.entropy)

    const payload = {
      timestamp: ts,
      valoraiplus_module_id: this.module_id,
      valoraiplus_btc_txid: this.btc_txid,
      merkle_root: this.merkle_root,
      gillson_root_signature: this.signature,
      entropy: this.entropy,
      digest,
    }

    this.chain.push(payload)

    try {
      await fetch(this.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      console.log(`[ValorAiScraper++] ANCHOR Broadcasted → ${payload.digest.slice(0, 16)}…`)
    } catch (error) {
      console.warn("[ValorAiScraper++] ANCHOR Transmission failed", error)
    }
  }

  private async _digest(data: string): Promise<string> {
    const encoder = new TextEncoder()
    const buffer = await crypto.subtle.digest("SHA-512", encoder.encode(data))
    return Array.from(new Uint8Array(buffer))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("")
  }

  public getChain() {
    return this.chain
  }

  public stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId)
      this.intervalId = null
    }
  }
}
