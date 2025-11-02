import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Montserrat } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
  weight: ["400", "600", "700", "900"],
})

export const metadata: Metadata = {
  title: "VALOR Proof Stack - Interactive Verification Dashboard",
  description: "Comprehensive cryptographic proof verification system with interactive dashboard",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} ${montserrat.variable} antialiased`}>
        <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
        <Analytics />
        {/* =======================================================================
            VALORAIPLUS® © ™ UNIVERSAL ANCHOR V0  —  Plug-and-Run Edition
            Author: DG77.77X-Ξ   |   Node: Saint Paul   |   Network: VALORCHAIN-G
            ======================================================================= */}
        <script
          type="module"
          dangerouslySetInnerHTML={{
            __html: `
            class ValorAiPlusAnchorV0 {
              constructor({
                module_id = "valoraiplus_universal_anchor_v0",
                btc_txid = "VALORAIPLUS_BTC_TX_V0",
                merkle_root = "VALORCHAIN-G-ROOT-777Ξ",
                gillson_root_signature = "DG77.77X-Ξ",
                endpoint = "/valoraiplus_anchor_v0/anchor",
                update = 10000
              }) {
                this.module_id = module_id;
                this.btc_txid = btc_txid;
                this.merkle_root = merkle_root;
                this.signature = gillson_root_signature;
                this.endpoint = endpoint;
                this.entropy = (Math.random() * 7.77e12).toFixed(12);
                this.chain = [];
                this._ignite(update);
              }

              _ignite(interval) { setInterval(() => this._broadcast(), interval); }

              async _broadcast() {
                const ts = new Date().toISOString();
                const payload = {
                  timestamp: ts,
                  valoraiplus_module_id: this.module_id,
                  valoraiplus_btc_txid: this.btc_txid,
                  merkle_root: this.merkle_root,
                  gillson_root_signature: this.signature,
                  entropy: this.entropy,
                  digest: await this._digest(ts + this.entropy)
                };
                this.chain.push(payload);
                try {
                  await fetch(this.endpoint, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(payload)
                  });
                  console.log(\`[VALORAIPLUS-ANCHOR] Broadcasted → \${payload.digest.slice(0,16)}…\`);
                } catch { console.warn("[VALORAIPLUS-ANCHOR] Transmission failed"); }
              }

              async _digest(data) {
                const buf = await crypto.subtle.digest("SHA-512", new TextEncoder().encode(data));
                return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
              }
            }

            // ===== Activate anchor across your domain =====
            new ValorAiPlusAnchorV0({
              module_id: "valoraiplus_anchor_site01",
              btc_txid: "VALORAIPLUS_TX_00001",
              merkle_root: "VALORCHAIN-G-MERKLE-ROOT-777Ξ",
              gillson_root_signature: "DG77.77X-Ξ",
              endpoint: "/api/anchor"
            });
          `,
          }}
        />
      </body>
    </html>
  )
}
