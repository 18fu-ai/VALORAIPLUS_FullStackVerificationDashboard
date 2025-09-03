import { Mail, ExternalLink } from "lucide-react"

export function ValorFooter() {
  return (
    <footer className="border-t border-border bg-card/30 backdrop-blur-sm mt-auto">
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="space-y-2">
            <h3 className="font-semibold text-primary valor-text-glow">VALOR Ai+ Platform</h3>
            <p className="text-sm text-muted-foreground">
              Revolutionary cryptographic verification system powered by mathematical precision and AI innovation.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-secondary valor-text-glow">Platform Domains</h3>
            <div className="space-y-1 text-sm text-muted-foreground">
              <a href="https://valoraiplus.com" className="block hover:text-primary transition-colors">
                valoraiplus.com
              </a>
              <a href="https://scrollkeeper-codex.org" className="block hover:text-secondary transition-colors">
                scrollkeeper-codex.org
              </a>
              <a href="https://skrollkeeper.org" className="block hover:text-accent transition-colors">
                skrollkeeper.org
              </a>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-secondary valor-text-glow">Enterprise Partners</h3>
            <div className="space-y-1 text-sm text-muted-foreground">
              <div>That's Edutainment LLC™</div>
              <div>32D LLC™</div>
              <div>Don Adams Productions™</div>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-accent valor-text-glow">Connect & Support</h3>
            <div className="space-y-2">
              <a
                href="mailto:donny@18fu.ai"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="h-4 w-4" />
                donny@18fu.ai
              </a>
              <a
                href="https://18fu.ai"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-secondary transition-colors"
              >
                <ExternalLink className="h-4 w-4" />
                18fu.ai Platform
              </a>
              <a
                href="https://18fu.cash"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors"
              >
                <ExternalLink className="h-4 w-4" />
                18fu.cash Finance
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-border/50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-muted-foreground">
            <div>
              <p className="font-semibold mb-2 text-primary valor-text-glow">Legal Protection</p>
              <p>© 2024 VALOR Ai+ Stack - All Rights Reserved</p>
              <p>Patents Pending on All Core Technologies</p>
              <p>Trademarks™ Registered & Protected</p>
              <p>IUP Copyrights: Full Code Registry Protection</p>
            </div>
            <div>
              <p className="font-semibold mb-2 text-secondary valor-text-glow">Enterprise Support</p>
              <p>Powered by That's Edutainment LLC™, 32D LLC™ & Don Adams Productions™</p>
              <p>Code Registry: VALOR-2024-001 | IP Classification: Proprietary</p>
              <p>Enterprise Licensing: donny@18fu.ai</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
