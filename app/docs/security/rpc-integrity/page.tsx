import Navbar from '@/components/Navbar'
import Sidebar from '@/components/docs/Sidebar'
import CodeBlock from '@/components/docs/CodeBlock'

export default function RPCIntegrity() {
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
                  <p className="text-sm uppercase tracking-wide text-neon-purple">Security</p>
                  <h1 className="text-4xl font-bold text-white">RPC Integrity</h1>
                  <p className="text-gray-300 mt-3">
                    Reliable RPC connectivity is essential for deterministic execution. Raiku continuously measures slot
                    drift, endpoint health, and WebSocket fidelity, then surfaces that data in the UI and telemetry.
                  </p>
                </header>

                <section className="space-y-3">
                  <h2 className="text-2xl font-bold text-white">Monitoring</h2>
                  <ul className="list-disc list-inside text-gray-300 space-y-2">
                    <li>Multi-endpoint Connection objects with automatic failover.</li>
                    <li>Slot drift detection compares RPC slot timestamps against reference clocks.</li>
                    <li>WebSocket stall detection triggers fallback to REST polling.</li>
                    <li>Status piped into securityStore and UI components (e.g., SecurityMonitor).</li>
                  </ul>
                </section>

                <section className="space-y-3">
                  <h2 className="text-2xl font-bold text-white">Sample Monitor</h2>
                  <CodeBlock
                    filename="rpcMonitor.ts"
                    code={`import { getRPCMonitor } from '@/lib/realtime/rpcMonitor'

const monitor = getRPCMonitor([
  'https://api.mainnet-beta.solana.com',
  'https://ssc-dao.genesysgo.net',
])

monitor.start()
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

