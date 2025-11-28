import Navbar from '@/components/Navbar'
import Sidebar from '@/components/docs/Sidebar'

export default function SiqosPage() {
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
                  <p className="text-sm uppercase tracking-wide text-neon-purple">Architecture</p>
                  <h1 className="text-4xl font-bold text-white">Slot-Inclusion QoS (siQoS)</h1>
                  <p className="text-gray-300 mt-3">
                    siQoS is the policy framework that controls how slots are allocated between JIT, AOT, institutional
                    reservations, and public overflow. Think of it as quality-of-service for blockspace.
                  </p>
                </header>

                <section className="space-y-3">
                  <h2 className="text-2xl font-bold text-white">Inputs</h2>
                  <ul className="list-disc list-inside text-gray-300 space-y-2">
                    <li>Historical slot utilization and revert rate.</li>
                    <li>Current auction demand curves.</li>
                    <li>Risk posture (MEV shielded vs. public lanes).</li>
                    <li>Validator availability + stake weight.</li>
                  </ul>
                </section>

                <section className="space-y-3">
                  <h2 className="text-2xl font-bold text-white">Outputs</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-dark-charcoal rounded-lg border border-gray-700 p-4">
                      <h3 className="text-white font-semibold">Lane Allocation</h3>
                      <p className="text-gray-300 text-sm">
                        Tells the reservation engine how many slots per minute to dedicate to each lane. Automatically
                        rebalances to avoid starving priority segments.
                      </p>
                    </div>
                    <div className="bg-dark-charcoal rounded-lg border border-gray-700 p-4">
                      <h3 className="text-white font-semibold">Pricing Guidance</h3>
                      <p className="text-gray-300 text-sm">
                        Publishes suggested floor/ceiling bids so teams can plan budgets without monitoring raw mempool
                        noise 24/7.
                      </p>
                    </div>
                  </div>
                </section>

                <section className="space-y-3">
                  <h2 className="text-2xl font-bold text-white">Governance Hooks</h2>
                  <p className="text-gray-300">
                    siQoS parameters (lane caps, fairness coefficients, validator incentives) can be adjusted through the
                    Raiku governance module. Validators stake reputation and share in the marketplace revenue, so they are
                    incentivized to maintain high-quality service.
                  </p>
                </section>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

