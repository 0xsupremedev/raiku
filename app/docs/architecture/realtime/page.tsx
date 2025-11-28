import Navbar from '@/components/Navbar'
import Sidebar from '@/components/docs/Sidebar'
import CodeBlock from '@/components/docs/CodeBlock'

export default function RealtimeArchitecture() {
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
                  <h1 className="text-4xl font-bold text-white">Real-time Layer</h1>
                  <p className="text-gray-300 mt-3">
                    The real-time layer ensures dashboards, traders, and automated strategies see the same data the
                    coordination network sees. It is optimized for sub-second updates and degrades gracefully if a single
                    source of truth fails.
                  </p>
                </header>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-white">Streams</h2>
                  <ul className="list-disc list-inside text-gray-300 space-y-2">
                    <li><strong>slotStream:</strong> emits every new Solana slot plus reservation metadata.</li>
                    <li><strong>auctionStream:</strong> pushes bid/ask changes, clearing events, and anti-sniping extensions.</li>
                    <li><strong>executionStream:</strong> surfaces confirmations, failures, and latency measurements.</li>
                    <li><strong>rpcMonitor:</strong> distributes drift metrics, endpoint failover decisions, and alerts.</li>
                  </ul>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-white">Subscription Example</h2>
                  <CodeBlock
                    filename="slotStream.ts"
                    code={`import { getSlotStream } from '@/lib/realtime/slotStream'

const stream = getSlotStream()

stream.on('data', (slot) => {
  console.log('latest slot', slot.slotNumber)
})

stream.start()
`}
                  />
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-white">Failover Policy</h2>
                  <p className="text-gray-300">
                    Streams run in multiple regions. If a WebSocket disconnects, the SDK automatically falls back to REST
                    polling and marks integrity status as degraded. Observability dashboards display slot drift and
                    WebSocket stalls so operations teams can respond instantly.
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

