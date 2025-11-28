import Navbar from '@/components/Navbar'
import Sidebar from '@/components/docs/Sidebar'
import CodeBlock from '@/components/docs/CodeBlock'

export default function GettingStarted() {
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
                  <p className="text-sm uppercase tracking-wide text-neon-purple">Tutorials</p>
                  <h1 className="text-4xl font-bold text-white">Getting Started</h1>
                  <p className="text-gray-300 mt-3">
                    This guide walks you through setting up the SDK, connecting a wallet, reserving slots, and rendering
                    data in the dashboard.
                  </p>
                </header>

                <section id="dashboard" className="space-y-3">
                  <h2 className="text-2xl font-bold text-white">1. Install & Initialize</h2>
                  <CodeBlock
                    filename="install.sh"
                    code={`npm install @raiku/sdk @solana/web3.js zustand`}
                  />
                  <CodeBlock
                    filename="raiku.ts"
                    code={`import { initRaiku } from '@raiku/sdk'

export const raiku = initRaiku({
  apiKey: process.env.NEXT_PUBLIC_RAIKU_KEY!,
  rpcUrls: [process.env.NEXT_PUBLIC_SOLANA_RPC!],
})`}
                  />
                </section>

                <section id="aot" className="space-y-3">
                  <h2 className="text-2xl font-bold text-white">2. Reserve an AOT Slot</h2>
                  <CodeBlock
                    filename="reserve-slot.ts"
                    code={`const reservation = await raiku.reserveAOT({
  slotNumber: latestSlot + 50,
  bid: 0.0042,
  transaction,
})`}
                  />
                  <p className="text-gray-300">
                    Store the <code className="font-mono">reservationId</code>. You will use it to monitor execution or to cancel if needed.
                  </p>
                </section>

                <section id="mev" className="space-y-3">
                  <h2 className="text-2xl font-bold text-white">3. Enable MEV Shield</h2>
                  <CodeBlock
                    filename="shield.ts"
                    code={`await raiku.mev.createCommitment({
  reservationId: reservation.reservationId,
  mevPolicy: 'shielded',
  bundleHash,
})`}
                  />
                  <p className="text-gray-300">
                    MEV shield commitments guarantee that builders cannot reorder or leak your transactions before the
                    slot executes.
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

