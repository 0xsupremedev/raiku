import Navbar from '@/components/Navbar'
import Sidebar from '@/components/docs/Sidebar'

export default function SecurityOverview() {
  return (
    <div className="min-h-screen bg-obsidian">
      <Navbar />

      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1">
              <Sidebar />
            </div>

            <div className="lg:col-span-3">
              <div className="glass rounded-xl p-8 space-y-6">
                <header>
                  <p className="text-sm uppercase tracking-wide text-neon-purple">Security</p>
                  <h1 className="text-4xl font-bold text-white">Program Overview</h1>
                  <p className="text-gray-300 mt-3">
                    Raiku’s security program spans threat modeling, transaction vetting, infrastructure hardening, and
                    ongoing monitoring. The goal is to make deterministic blockspace safe enough for mission-critical
                    transactions.
                  </p>
                </header>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-white">Domains</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-dark-charcoal rounded-lg border border-gray-700 p-4">
                      <h3 className="text-white font-semibold">Infrastructure</h3>
                      <p className="text-gray-300 text-sm">
                        Hardens RPC endpoints, WebSocket gateways, and validator sidecars. Includes TLS mutual auth,
                        replay protection, and continuous drift detection.
                      </p>
                    </div>
                    <div className="bg-dark-charcoal rounded-lg border border-gray-700 p-4">
                      <h3 className="text-white font-semibold">User Safety</h3>
                      <p className="text-gray-300 text-sm">
                        Transaction preview, risk scoring, wallet consent flows, and audit logs ensure humans always know
                        what they are signing.
                      </p>
                    </div>
                  </div>
                </section>

                <section className="space-y-3">
                  <h2 className="text-2xl font-bold text-white">Controls Checklist</h2>
                  <ul className="list-disc list-inside text-gray-300 space-y-2">
                    <li>Threat models for auctions, reservations, slot drift, and wallet UI.</li>
                    <li>Security store tracking MEV status, RPC integrity, and signing state.</li>
                    <li>Structured logging (auditLogger, performanceLogger) for every critical action.</li>
                    <li>Monitoring dashboards with alerting hooks for PagerDuty/Slack.</li>
                  </ul>
                </section>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

