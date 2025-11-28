import Navbar from '@/components/Navbar'
import Sidebar from '@/components/docs/Sidebar'

export default function Background() {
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
                  <p className="text-sm uppercase tracking-wide text-neon-purple">Introduction</p>
                  <h1 className="text-4xl font-bold text-white">Background</h1>
                </header>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-white">Why Raiku Exists</h2>
                  <p className="text-gray-300">
                    Solana delivers unmatched throughput, but enterprises and high-frequency builders still struggle with
                    probabilistic fee markets, MEV volatility, and unpredictable confirmation times. Raiku was born from
                    conversations with validators, infrastructure providers, and teams running latency-critical workloads.
                    The consistent answer was clear: they needed deterministic access to blockspace, predictable cost
                    envelopes, and the ability to express complex execution requirements ahead of time.
                  </p>
                  <p className="text-gray-300">
                    The project began in 2024 as an applied research effort. We collaborated with validator partners,
                    economic researchers, and traders to quantify how much value was lost to revert-heavy bursts and spam.
                    Those findings shaped the Slot-Inclusion Quality of Service (siQoS) model, which formalizes bandwidth
                    reservations as a first-class primitive. Every decision in the stack—from auctions to monitoring—stems
                    from the goal of turning blockspace into an accountable, auditable resource.
                  </p>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-white">Evolution of Block Building</h2>
                  <p className="text-gray-300">
                    Raiku embraces the reality that block building is moving toward specialization. Rather than opposing
                    external builders, we provide them with a structured marketplace and strict guarantees. Validators can
                    opt in without forfeiting sovereignty, while builders gain deterministic slots for novel execution
                    modes such as Ahead-of-Time (AOT) and Just-in-Time (JIT) transactions. This approach keeps Solana’s
                    base layer lean while enabling extensions to handle high-touch logic like MEV protection or custom
                    fee markets.
                  </p>
                  <ul className="list-disc list-inside text-gray-300 space-y-2">
                    <li><strong>Phase 1:</strong> deterministic mock auctions, reliability research, and slot telemetry.</li>
                    <li><strong>Phase 2:</strong> devnet deployment with validator partners to validate siQoS policies.</li>
                    <li><strong>Phase 3:</strong> public testnet and SDK distribution for builders and liquidity partners.</li>
                  </ul>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-white">Principles</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-dark-charcoal rounded-lg border border-gray-700 p-4">
                      <h3 className="text-white font-semibold">Deterministic Access</h3>
                      <p className="text-gray-300 text-sm">
                        Slots, confirmation windows, and execution ordering must be programmable. Every component is
                        designed to make \"when will this land?\" a question you can answer in advance.
                      </p>
                    </div>
                    <div className="bg-dark-charcoal rounded-lg border border-gray-700 p-4">
                      <h3 className="text-white font-semibold">Economic Alignment</h3>
                      <p className="text-gray-300 text-sm">
                        Validators, builders, and applications participate in the same fee streams. Revenue models focus
                        on additive value instead of rent extraction, so healthy activity benefits the entire ecosystem.
                      </p>
                    </div>
                    <div className="bg-dark-charcoal rounded-lg border border-gray-700 p-4">
                      <h3 className="text-white font-semibold">Operational Reliability</h3>
                      <p className="text-gray-300 text-sm">
                        Every service ships with structured monitoring, replay protection, and measurable SLAs. If a slot
                        is reserved, the entire stack—from RPC to execution stream—treats that reservation as a critical
                        contract.
                      </p>
                    </div>
                    <div className="bg-dark-charcoal rounded-lg border border-gray-700 p-4">
                      <h3 className="text-white font-semibold">Builder Empathy</h3>
                      <p className="text-gray-300 text-sm">
                        Documentation, APIs, and tooling are optimized for the realities of on-chain businesses: multiple
                        teams, compliance requirements, and real revenue at risk.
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

