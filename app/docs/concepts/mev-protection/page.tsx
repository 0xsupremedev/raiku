import Navbar from '@/components/Navbar'
import Sidebar from '@/components/docs/Sidebar'
import CodeBlock from '@/components/docs/CodeBlock'

export default function MEVProtectionConcept() {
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
                  <h1 className="text-4xl font-bold text-white">MEV Protection</h1>
                  <p className="text-gray-300 mt-3">
                    Raiku’s MEV layer blends auction-level rules, validator attestations, and execution-time heuristics to
                    dramatically reduce sandwiching and priority gas auctions without impacting honest flow.
                  </p>
                </header>

                <section className="space-y-3">
                  <h2 className="text-2xl font-bold text-white">Threats We Mitigate</h2>
                  <ul className="list-disc list-inside space-y-2 text-gray-300">
                    <li><strong>Sandwiching:</strong> malicious actors attempt to bracket user transactions within the same slot.</li>
                    <li><strong>Time-bandit replays:</strong> transactions are replayed across RPC endpoints to infer strategy.</li>
                    <li><strong>Blockspace sniping:</strong> priority fee spikes steal capacity from scheduled flows.</li>
                    <li><strong>Cross-domain leakage:</strong> builders read order flow before inclusion decisions are final.</li>
                  </ul>
                </section>

                <section className="space-y-3">
                  <h2 className="text-2xl font-bold text-white">Controls</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-dark-charcoal rounded-lg border border-gray-700 p-4">
                      <h3 className="text-white font-semibold">Lane Isolation</h3>
                      <p className="text-gray-300 text-sm">
                        Reserved slots can opt into shielded lanes. Transactions are encrypted until the validator’s
                        decision window to prevent cross-venue frontrunning.
                      </p>
                    </div>
                    <div className="bg-dark-charcoal rounded-lg border border-gray-700 p-4">
                      <h3 className="text-white font-semibold">Order Commitments</h3>
                      <p className="text-gray-300 text-sm">
                        Builders submit merkle commitments of the order flow they plan to execute. Divergence triggers
                        slashing or suspension from premium lanes.
                      </p>
                    </div>
                    <div className="bg-dark-charcoal rounded-lg border border-gray-700 p-4">
                      <h3 className="text-white font-semibold">Anomaly Scoring</h3>
                      <p className="text-gray-300 text-sm">
                        Each slot computes a per-transaction risk score using volatility, liquidity depth, and historical
                        behavior. High scores automatically move to shielded settlement.
                      </p>
                    </div>
                    <div className="bg-dark-charcoal rounded-lg border border-gray-700 p-4">
                      <h3 className="text-white font-semibold">Receipt Attestations</h3>
                      <p className="text-gray-300 text-sm">
                        Validators append MEV attestations to reservation receipts, proving the flow was respected.
                        Receipts feed back into analytics, insurance, and compliance reports.
                      </p>
                    </div>
                  </div>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-white">Integration Pattern</h2>
                  <CodeBlock
                    filename="mev-protection.ts"
                    code={`import { initMEVShield } from '@raiku/sdk'

const shield = initMEVShield({
  intentId: reservation.intentId,
  mevPolicy: 'shielded',
  allowedRelayers: ['raiku-default', 'custom-otc'],
})

await shield.register({
  commitment: bundleCommitment,
  expiry: reservation.slot + 2,
})
`}
                  />
                  <p className="text-gray-300">
                    The SDK signs your commitment and forwards it to the Raiku coordination layer. When the slot executes,
                    validators will only admit transactions that match the commitment hash, ensuring pre-trade privacy.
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

