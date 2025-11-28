import Navbar from '@/components/Navbar'
import Sidebar from '@/components/docs/Sidebar'
import CodeBlock from '@/components/docs/CodeBlock'

export default function WithSolana() {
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
                  <h1 className="text-4xl font-bold text-white">Solana Integration</h1>
                  <p className="text-gray-300 mt-3">
                    Raiku is network-native. Reservations ultimately produce standard Solana transactions that reference
                    program IDs you already use today.
                  </p>
                </header>

                <section className="space-y-3">
                  <h2 className="text-2xl font-bold text-white">Connecting</h2>
                  <CodeBlock
                    filename="connection.ts"
                    code={`import { Connection } from '@solana/web3.js'

const connection = new Connection(process.env.NEXT_PUBLIC_SOLANA_RPC!, 'confirmed')
`}
                  />
                  <p className="text-gray-300">
                    Use multiple RPC endpoints for redundancy. The Raiku SDK can take an array of endpoints and manage
                    failover for you.
                  </p>
                </section>

                <section className="space-y-3">
                  <h2 className="text-2xl font-bold text-white">Submitting Reservations</h2>
                  <CodeBlock
                    filename="reserve.ts"
                    code={`import { getRaikuClient } from '@/lib/api/raikuClient'

const client = getRaikuClient()
await client.reserveAOTSlot({
  slotNumber: latestSlot + 45,
  bid: 0.0045,
  transaction,
})
`}
                  />
                </section>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

