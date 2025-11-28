import Navbar from '@/components/Navbar'
import Sidebar from '@/components/docs/Sidebar'

export default function Vision() {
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
                  <p className="text-sm uppercase tracking-wide text-neon-purple">Introduction</p>
                  <h1 className="text-4xl font-bold text-white">Vision</h1>
                  <p className="text-gray-300 mt-3">
                    Raiku’s long-term vision is to turn Solana blockspace into a programmable commodity. We want builders
                    to treat compute, ordering, and inclusion guarantees the same way they treat bandwidth or cloud
                    credits: explicit, auditable, and composable across teams.
                  </p>
                </header>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-white">Product Pillars</h2>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-dark-charcoal rounded-lg border border-gray-700 p-4">
                      <h3 className="text-white font-semibold">Deterministic Markets</h3>
                      <p className="text-gray-300 text-sm">
                        Slot reservations, auction clearing, and execution receipts form a verifiable supply chain for
                        blockspace. Every participant can prove when, why, and how their transaction was admitted.
                      </p>
                    </div>
                    <div className="bg-dark-charcoal rounded-lg border border-gray-700 p-4">
                      <h3 className="text-white font-semibold">Programmable Execution</h3>
                      <p className="text-gray-300 text-sm">
                        Builders express latency budgets, MEV preferences, failover logic, and bundle composition through
                        a declarative API. The system compiles those preferences into slot allocations and enforcement
                        policies.
                      </p>
                    </div>
                    <div className="bg-dark-charcoal rounded-lg border border-gray-700 p-4">
                      <h3 className="text-white font-semibold">Operational Intelligence</h3>
                      <p className="text-gray-300 text-sm">
                        Real-time monitoring, slot drift detection, and historical traces give teams the same
                        instrumentation you expect from mission-critical SaaS. Reliability metrics are exported as first
                        class data products.
                      </p>
                    </div>
                  </div>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-white">Multi-Horizon Roadmap</h2>
                  <ol className="list-decimal list-inside space-y-3 text-gray-300">
                    <li>
                      <strong>Short Term (Now → Public Testnet):</strong> deliver feature-complete dashboards, finalize
                      auction engines, ship SDKs in TypeScript and Rust, and keep mock + real data sources interchangeable.
                    </li>
                    <li>
                      <strong>Medium Term (Public Testnet → Mainnet):</strong> expand the slot marketplace with RFQ
                      liquidity, implement account-level quotas, support chained reservations, and integrate watchdogs for
                      MEV anomalies.
                    </li>
                    <li>
                      <strong>Long Term:</strong> enable external execution environments (extensions) to plug into Raiku
                      using a shared security envelope. Block builders become service providers that compete on latency,
                      privacy, and custom risk controls.
                    </li>
                  </ol>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-white">North-Star Metrics</h2>
                  <table className="w-full text-left text-sm text-gray-300 border border-gray-700 rounded-lg overflow-hidden">
                    <thead className="bg-dark-charcoal text-gray-400 uppercase text-xs tracking-wide">
                      <tr>
                        <th className="px-4 py-2">Metric</th>
                        <th className="px-4 py-2">Target</th>
                        <th className="px-4 py-2">Why it Matters</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t border-gray-800">
                        <td className="px-4 py-3 font-semibold text-white">Deterministic inclusion rate</td>
                        <td className="px-4 py-3">99.95% of reserved slots execute within promised window</td>
                        <td className="px-4 py-3">Proves siQoS is delivering real reliability</td>
                      </tr>
                      <tr className="border-t border-gray-800">
                        <td className="px-4 py-3 font-semibold text-white">Slot marketplace liquidity</td>
                        <td className="px-4 py-3">Depth across 60s horizon with &lt; 2 bps spread</td>
                        <td className="px-4 py-3">Lets builders plan large operations without slippage</td>
                      </tr>
                      <tr className="border-t border-gray-800">
                        <td className="px-4 py-3 font-semibold text-white">MEV risk mitigation</td>
                        <td className="px-4 py-3">90% reduction in sandwich attempts on Raiku lanes</td>
                        <td className="px-4 py-3">Demonstrates tangible user protection</td>
                      </tr>
                    </tbody>
                  </table>
                </section>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

