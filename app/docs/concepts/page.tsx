import Navbar from '@/components/Navbar'
import Sidebar from '@/components/docs/Sidebar'
import Diagram from '@/components/docs/Diagram'

export default function CoreConcepts() {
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
                  <p className="text-sm uppercase tracking-wide text-neon-purple">Concepts</p>
                  <h1 className="text-4xl font-bold text-white">Core Concepts</h1>
                  <p className="text-gray-300 mt-3">
                    These concepts show up across every subsystem. Understanding them will make the remaining
                    documentation easier to navigate.
                  </p>
                </header>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-white">Slot Quality of Service (siQoS)</h2>
                  <p className="text-gray-300">
                    siQoS quantifies how scarce blockspace is at any given moment. Each slot carries metadata about its
                    reservation depth, latency budget, and MEV posture. Builders can bid on those qualities instead of
                    guessing fee levels. Under the hood, siQoS is enforced by reservation receipts, validator policies,
                    and a monitoring network that flags any deviation.
                  </p>
                  <ul className="list-disc list-inside text-gray-300 space-y-2">
                    <li><strong>Deterministic:</strong> reservations are cryptographically signed and timestamped.</li>
                    <li><strong>Composable:</strong> lanes can be combined (e.g., MEV-protected + AOT) when capacity allows.</li>
                    <li><strong>Auditable:</strong> every slot publishes inclusion proofs and fee breakdowns.</li>
                  </ul>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-white">Execution Lanes</h2>
                  <p className="text-gray-300">
                    Raiku maintains parallel \"lanes\" for immediate vs. scheduled activity. Lanes are not consensus forks;
                    they are coordination layers that assign priority and enforce commitments before transactions reach
                    validators.
                  </p>
                  <Diagram
                    steps={[
                      { icon: 'zap', label: 'JIT Lane (sub-second)', color: 'bg-neon-purple/20 border-neon-purple' },
                      { icon: 'clock', label: 'AOT Lane (35+ slots ahead)', color: 'bg-neon-cyan/20 border-neon-cyan' },
                      { icon: 'shield', label: 'MEV Shielded Lane', color: 'bg-trading-green/20 border-trading-green' },
                      { icon: 'layers', label: 'Global Account Lane', color: 'bg-neon-purple/20 border-neon-purple' },
                    ]}
                  />
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-white">Receipts & Telemetry</h2>
                  <p className="text-gray-300">
                    Every reservation generates a receipt that includes the slot number, clearing price, latency budget,
                    and MEV policy. Receipt IDs are used throughout the APIs (monitoring, cancellation, settlement) so you
                    always have a single source of truth. Telemetry streams broadcast slot updates, congestions forecasts,
                    and risk alerts so products can adapt automatically.
                  </p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-dark-charcoal rounded-lg border border-gray-700 p-4">
                      <h3 className="text-white font-semibold">Reservation Receipt</h3>
                      <ul className="text-gray-300 text-sm space-y-1">
                        <li>Slot # + target leader</li>
                        <li>Inclusion window + expected latency</li>
                        <li>Fee breakdown (base + priority + premium)</li>
                        <li>MEV preference + replay guard hash</li>
                      </ul>
                    </div>
                    <div className="bg-dark-charcoal rounded-lg border border-gray-700 p-4">
                      <h3 className="text-white font-semibold">Telemetry Topics</h3>
                      <ul className="text-gray-300 text-sm space-y-1">
                        <li><strong>slotStream:</strong> heartbeat of latest slots</li>
                        <li><strong>auctionStream:</strong> live JIT/AOT price signals</li>
                        <li><strong>executionStream:</strong> confirmation + failure events</li>
                        <li><strong>rpcMonitor:</strong> integrity + drift alerts</li>
                      </ul>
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

