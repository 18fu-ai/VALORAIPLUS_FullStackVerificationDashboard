"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileText, Download, ExternalLink, BookOpen, Code, Shield } from "lucide-react"

const documentationResources = [
  {
    title: "VALOR Ai+ Technical Whitepaper",
    description: "Complete technical specification and architecture overview",
    category: "Technical Documentation",
    icon: FileText,
    type: "PDF",
    size: "2.4 MB",
  },
  {
    title: "Four-Anchor Verification Protocol",
    description: "Detailed protocol specification and implementation guide",
    category: "Protocol Specification",
    icon: Shield,
    type: "PDF",
    size: "1.8 MB",
  },
  {
    title: "Post-Quantum Cryptography Implementation",
    description: "Ed25519 + Dilithium dual-signature scheme documentation",
    category: "Cryptography",
    icon: Code,
    type: "PDF",
    size: "3.1 MB",
  },
  {
    title: "API Reference Guide",
    description: "Complete API documentation and integration examples",
    category: "Developer Resources",
    icon: BookOpen,
    type: "PDF",
    size: "1.5 MB",
  },
]

const externalDocs = [
  {
    title: "ScrollKeeper Documentation",
    url: "https://scrollkeeper-codex.org",
    description: "Comprehensive documentation platform",
  },
  {
    title: "SkrollKeeper Security Archive",
    url: "https://skrollkeeper.org",
    description: "Security documentation and audit reports",
  },
  {
    title: "18fu.ai Developer Portal",
    url: "https://18fu.ai",
    description: "AI development resources and guides",
  },
]

export default function DocumentationHub() {
  const handleDownload = (title: string) => {
    console.log(`[ValorAiScraper++] Downloading: ${title}`)

    const toast = document.createElement("div")
    toast.className =
      "fixed top-4 right-4 bg-green-500/20 border border-green-500/30 text-green-400 px-4 py-2 rounded-lg z-50"
    toast.textContent = `✅ ${title} download started`
    document.body.appendChild(toast)

    setTimeout(() => {
      if (document.body.contains(toast)) {
        document.body.removeChild(toast)
      }
    }, 3000)
  }

  const handleExternalLink = (url: string, title: string) => {
    console.log(`[ValorAiScraper++] Opening: ${title}`)

    const link = document.createElement("a")
    link.href = url
    link.target = "_blank"
    link.rel = "noopener noreferrer"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="space-y-6">
      <Card className="border-primary/20 bg-gradient-to-br from-card to-card/50">
        <CardHeader>
          <CardTitle className="text-2xl font-semibold flex items-center gap-3">
            <FileText className="h-6 w-6 text-primary" />
            Documentation Hub
          </CardTitle>
          <p className="text-muted-foreground">Access comprehensive technical documentation, guides, and resources</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {documentationResources.map((doc, index) => {
              const IconComponent = doc.icon
              return (
                <Card key={index} className="border-secondary/20 hover:border-secondary/40 transition-colors">
                  <CardContent className="p-4">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <IconComponent className="h-5 w-5 text-accent flex-shrink-0" />
                        <div className="flex gap-2">
                          <Badge variant="outline" className="text-xs">
                            {doc.type}
                          </Badge>
                          <Badge variant="secondary" className="text-xs">
                            {doc.size}
                          </Badge>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-semibold text-sm leading-tight">{doc.title}</h3>
                        <p className="text-xs text-muted-foreground leading-relaxed">{doc.description}</p>
                        <Badge variant="outline" className="text-xs">
                          {doc.category}
                        </Badge>
                      </div>
                      <Button
                        size="sm"
                        className="w-full min-h-[44px]"
                        onClick={() => handleDownload(doc.title)}
                        aria-label={`Download ${doc.title}`}
                      >
                        <Download className="h-3 w-3 mr-2" />
                        Download
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <Card className="border-secondary/20 bg-gradient-to-br from-card to-card/50">
        <CardHeader>
          <CardTitle className="text-xl font-semibold flex items-center gap-3">
            <ExternalLink className="h-5 w-5 text-secondary" />
            External Documentation
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {externalDocs.map((doc, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 border border-border/50 rounded-lg hover:border-border transition-colors"
              >
                <div className="space-y-1">
                  <h4 className="font-medium text-sm">{doc.title}</h4>
                  <p className="text-xs text-muted-foreground">{doc.description}</p>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  className="min-h-[44px] bg-transparent"
                  onClick={() => handleExternalLink(doc.url, doc.title)}
                  aria-label={`Visit ${doc.title}`}
                >
                  <ExternalLink className="h-3 w-3 mr-2" />
                  Visit
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
