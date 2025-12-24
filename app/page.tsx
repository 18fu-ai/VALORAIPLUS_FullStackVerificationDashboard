// app/page.tsx - Sovereign Home Page (Next.js 16 App Router)

import { GeistSans } from 'geist/font/next';

export default function HomePage() {
  return (
    <main className={`min-h-screen bg-[#1a1a1a] ${GeistSans.className}`}>
      <div className="container mx-auto px-6 py-20 text-center">
        <h1 className="text-6xl font-bold text-[#00ff88] mb-8">
          VALORAIPLUS®️ FullStack Verification Dashboard
        </h1>
        <p className="text-2xl text-white mb-12">
          Sovereign Analytics Fortress — Donny Gillson SGAU
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-[#2d2d2d] p-8 rounded-xl border border-[#00ff88]/30">
            <h2 className="text-3xl font-semibold text-[#00ff88] mb-4">
              Real-Time Metrics
            </h2>
            <p className="text-gray-300">
              Live KPIs, Chart.js powered analytics, and activity feed.
            </p>
          </div>
          <div className="bg-[#2d2d2d] p-8 rounded-xl border border-[#00ff88]/30">
            <h2 className="text-3xl font-semibold text-[#00ff88] mb-4">
              Brand Integrity
            </h2>
            <p className="text-gray-300">
              Fraud detection, market presence monitoring, and architecture shield.
            </p>
          </div>
          <div className="bg-[#2d2d2d] p-8 rounded-xl border border-[#00ff88]/30">
            <h2 className="text-3xl font-semibold text-[#00ff88] mb-4">
              Forensic Dossier
            </h2>
            <p className="text-gray-300">
              Immutable veteran ledger and multi-victim pattern anchors.
            </p>
          </div>
        </div>
        <p className="mt-20 text-gray-500">
          © 2025 Donny Gillson SGAU — All Rights Reserved | Patents Pending
        </p>
      </div>
    </main>
  );
}
