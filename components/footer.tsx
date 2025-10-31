import { Mail, ExternalLink } from "lucide-react"
import { Badge } from "components/ui/badge"

export function ValorFooter() {
  return (
    <footer className="border-t border-border bg-card/30 backdrop-blur-sm mt-auto">
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="space-y-2">
            <h3 className="font-semibold text-primary valor-text-glow">Valor Ai+//e Token Exchange Network ™️ ®️ ©️</h3>
            <p className="text-sm text-muted-foreground">
              Revolutionary cryptographic verification system powered by mathematical precision and AI innovation.
            </p>
            <div className="pt-2">
              <Badge className="bg-primary/20 text-primary border-primary/30 valor-neural-shadow">
                Enterprise Grade Security
              </Badge>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-secondary valor-text-glow">Platform Ecosystem</h3>
            <div className="space-y-1 text-sm text-muted-foreground">
              <a href="https://valoraiplus.com" className="block hover:text-primary transition-colors valor-focus-ring">
                🏛️ valoraiplus.com - Main Platform
              </a>
              <a href="https://18fu.ai" className="block hover:text-secondary transition-colors valor-focus-ring">
                🤖 18fu.ai - AI Development
              </a>
              <a href="https://18fu.cash" className="block hover:text-accent transition-colors valor-focus-ring">
                💰 18fu.cash - Financial Systems
              </a>
              <a
                href="https://scrollkeeper-codex.org"
                className="block hover:text-primary transition-colors valor-focus-ring"
              >
                📜 scrollkeeper-codex.org - Documentation
              </a>
              <a
                href="https://skrollkeeper.org"
                className="block hover:text-secondary transition-colors valor-focus-ring"
              >
                🔒 skrollkeeper.org - Security Archive
              </a>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-secondary valor-text-glow">Enterprise Partners</h3>
            <div className="space-y-1 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  ™
                </Badge>
                That's Edutainment LLC
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  ™
                </Badge>
                32D LLC
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  ™
                </Badge>
                Don Adams Productions
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-accent valor-text-glow">Connect & Support</h3>
            <div className="space-y-2">
              <a
                href="mailto:donny@18fu.ai"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors valor-focus-ring"
              >
                <Mail className="h-4 w-4" />
                donny@18fu.ai
              </a>
              <a
                href="https://18fu.ai"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-secondary transition-colors valor-focus-ring"
              >
                <ExternalLink className="h-4 w-4" />
                Developer Portal
              </a>
              <div className="pt-1">
                <Badge className="bg-accent/20 text-accent border-accent/30 text-xs">24/7 Enterprise Support</Badge>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-border/50">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-muted-foreground">
            <div>
              <p className="font-semibold mb-2 text-primary valor-text-glow">Intellectual Property</p>
              <p>© 2025 Valor Ai+//e Token Exchange Network ™️ ®️ ©️ - All Rights Reserved</p>
              <p>⚖️ Patents Pending on All Core Technologies</p>
              <p>™ Trademarks Registered & Protected</p>
              <p>🔐 Code Registry: VALOR-2024-001</p>
            </div>
            <div>
              <p className="font-semibold mb-2 text-secondary valor-text-glow">Legal Framework</p>
              <p>📋 IUP Copyrights: Full Code Registry Protection</p>
              <p>🏛️ IP Classification: Proprietary Enterprise</p>
              <p>⚡ Real-time Legal Monitoring Active</p>
              <p>🔒 Trade Secret Protection Enforced</p>
            </div>
            <div>
              <p className="font-semibold mb-2 text-accent valor-text-glow">Enterprise Licensing</p>
              <p>Powered by That's Edutainment LLC™, 32D LLC™ & Don Adams Productions™</p>
              <p>Enterprise Licensing: donny@18fu.ai</p>
              <p>🌐 Global Distribution Rights Available</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
