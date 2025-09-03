import { Mail, ExternalLink } from "lucide-react"

export function ValorFooter() {
  return (
    <footer className="border-t border-border bg-card/30 backdrop-blur-sm mt-auto">
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <h3 className="font-semibold text-primary valor-text-glow">VALOR Ai+ Platform</h3>
            <p className="text-sm text-muted-foreground">
              Revolutionary cryptographic verification system powered by mathematical precision and AI innovation.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-secondary valor-text-glow">Enterprise Partners</h3>
            <div className="space-y-1 text-sm text-muted-foreground">
              <div>That's Edutainment LLC</div>
              <div>32D LLC</div>
              <div>Don Adams Productions</div>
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

        <div className="mt-6 pt-6 border-t border-border/50 text-center">
          <p className="text-xs text-muted-foreground">
            © 2024 VALOR Ai+ Stack. Powered by That's Edutainment LLC, 32D LLC & Don Adams Productions. All rights
            reserved. | Enterprise support: donny@18fu.ai
          </p>
        </div>
      </div>
    </footer>
  )
}
