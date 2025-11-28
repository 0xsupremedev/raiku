import Navbar from '@/components/Navbar'
import Sidebar from '@/components/docs/Sidebar'

export default function IntegrationOverview() {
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
                  <p className="text-sm uppercase tracking-wide text-neon-purple">Integration</p>
                  <h1 className="text-4xl font-bold text-white">Developer Overview</h1>
                  <p className="text-gray-300 mt-3">
                    The Raiku SDK helps you connect wallets, subscribe to real-time data, place reservations, and monitor
                    execution. Each client chooses how deep they go—some teams only consume telemetry while others run the
                    full auction stack.
                  </p>
                </header>

                <section className="space-y-3">
                  <h2 className="text-2xl font-bold text-white">SDK Packages</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-dark-charcoal rounded-lg border border-gray-700 p-4">
                      <h3 className="text-white font-semibold">@raiku/sdk</h3>
                      <p className="text-gray-300 text-sm">
                        Browser + Node-compatible TypeScript client. Includes wallet helpers, hooks for Zustand stores,
                        and typed APIs for reservations / telemetry.
                      </p>
                    </div>
                    <div className="bg-dark-charcoal rounded-lg border border-gray-700 p-4">
                      <h3 className="text-white font-semibold">raiku-rs</h3>
                      <p className="text-gray-300 text-sm">
                        Rust crate for bots or validators integrating directly with the coordination network. Exposes
                        async streams and signing utilities.
                      </p>
                    </div>
                  </div>
                </section>

                <section className="space-y-3">
                  <h2 className="text-2xl font-bold text-white">Required Credentials</h2>
                  <ul className="list-disc list-inside text-gray-300 space-y-2">
                    <li>Raiku API key (rate limits + audit trail).</li>
                    <li>Wallet private key or custodian approval for reservations.</li>
                    <li>Optional: Builder certificate for premium MEV-protected lanes.</li>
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

