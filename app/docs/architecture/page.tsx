import Navbar from '@/components/Navbar'
import Sidebar from '@/components/docs/Sidebar'
import Diagram from '@/components/docs/Diagram'

export default function ArchitectureOverview() {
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
              <div className="glass rounded-xl p-8 space-y-8">
                <header>
                  <p className="text-sm uppercase tracking-wide text-neon-purple">Architecture</p>
                  <h1 className="text-4xl font-bold text-white">System Overview</h1>
                  <p className="text-gray-300 mt-3">
                    Raiku is a collection of services that sit between builders and Solana validators. The design favors
                    modularity: if you only need deterministic auctions you can use them without enabling MEV shielding,
                    and vice versa.
                  </p>
                </header>

                <Diagram
                  title="High-Level Flow"
                  steps={[
                    { icon: 'activity', label: 'Clients & SDKs', color: 'bg-neon-purple/20 border-neon-purple' },
                    { icon: 'radio', label: 'Coordination Network', color: 'bg-neon-cyan/20 border-neon-cyan' },
                    { icon: 'shield', label: 'Policy & MEV Layer', color: 'bg-trading-green/20 border-trading-green' },
                    { icon: 'server', label: 'Validator + Slot Marketplace', color: 'bg-neon-purple/20 border-neon-purple' },
                  ]}
                />

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-white">Core Services</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-dark-charcoal rounded-lg border border-gray-700 p-4">
                      <h3 className="text-white font-semibold">Auction Engine</h3>
                      <p className="text-gray-300 text-sm">
                        Manages concurrent JIT (sealed bid) and AOT (English) auctions. Responsible for anti-sniping
                        extensions, clearing price publication, and reservation issuance.
                      </p>
                    </div>
                    <div className="bg-dark-charcoal rounded-lg border border-gray-700 p-4">
                      <h3 className="text-white font-semibold">Reservation Registry</h3>
                      <p className="text-gray-300 text-sm">
                        Stores attested receipts, monitors expirations, and acts as the source of truth for downstream
                        services (MEV layer, RFQ rails, monitoring dashboards).
                      </p>
                    </div>
                    <div className="bg-dark-charcoal rounded-lg border border-gray-700 p-4">
                      <h3 className="text-white font-semibold">Telemetry Mesh</h3>
                      <p className="text-gray-300 text-sm">
                        Fan-out network that streams slot updates, priority fee curves, congestion alerts, and RPC health
                        to interested clients. Backed by Kafka-compatible topics for reliability.
                      </p>
                    </div>
                    <div className="bg-dark-charcoal rounded-lg border border-gray-700 p-4">
                      <h3 className="text-white font-semibold">Validator Plugins</h3>
                      <p className="text-gray-300 text-sm">
                        Lightweight sidecars that read reservation receipts, enforce ordering, and forward execution logs
                        back to Raiku. They keep the validator stateless while providing deterministic guarantees.
                      </p>
                    </div>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

