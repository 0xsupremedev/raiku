import Navbar from '@/components/Navbar'
import Sidebar from '@/components/docs/Sidebar'

export default function GlobalAccounts() {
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
                  <p className="text-sm uppercase tracking-wide text-neon-purple">Concepts</p>
                  <h1 className="text-4xl font-bold text-white">Global Accounts</h1>
                  <p className="text-gray-300 mt-3">
                    Global Accounts unify state between Solana-native programs and external execution environments. They
                    allow builders to keep a single canonical ledger while running custom logic (EVM, SVM extensions, or
                    domain-specific runtimes) without juggling multiple wallets and derivation paths.
                  </p>
                </header>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-white">Structure</h2>
                  <p className="text-gray-300">
                    Each Global Account is a composite object that references Solana accounts, extension metadata, and
                    role-based policies. The account carries its own capability graph so you can grant execution
                    permissions to RFQ partners, custodians, or off-chain automation services without sharing private
                    keys.
                  </p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-dark-charcoal rounded-lg border border-gray-700 p-4">
                      <h3 className="text-white font-semibold">State Payload</h3>
                      <ul className="text-gray-300 text-sm space-y-1">
                        <li>Owner + delegate public keys</li>
                        <li>Linked Solana accounts (ATA, PDAs, system accounts)</li>
                        <li>Extension manifests (EVM slot, WASM runtime, etc.)</li>
                        <li>Compliance tags + audit references</li>
                      </ul>
                    </div>
                    <div className="bg-dark-charcoal rounded-lg border border-gray-700 p-4">
                      <h3 className="text-white font-semibold">Policy Matrix</h3>
                      <ul className="text-gray-300 text-sm space-y-1">
                        <li>Action-based permissions (reserveSlot, submitRFQ, cancel)</li>
                        <li>Rate limits and per-lane budgets</li>
                        <li>Geographic or compliance restrictions</li>
                        <li>Expiration + revocation hooks</li>
                      </ul>
                    </div>
                  </div>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-white">Why It Matters</h2>
                  <ul className="list-disc list-inside text-gray-300 space-y-2">
                    <li>Eliminates state fragmentation across RFQs, MEV relays, and liquidity partners.</li>
                    <li>Supports multi-team operations where trading desks, risk, and compliance need separate keys.</li>
                    <li>Enables audit-ready history because every Reservation or execution references the same account ID.</li>
                    <li>Improves security by scoping permissions instead of sharing hot wallets.</li>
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

