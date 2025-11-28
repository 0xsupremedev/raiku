import Navbar from '@/components/Navbar'
import Sidebar from '@/components/docs/Sidebar'
import CodeBlock from '@/components/docs/CodeBlock'

export default function AuctionArchitecture() {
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
                  <h1 className="text-4xl font-bold text-white">Auctions</h1>
                  <p className="text-gray-300 mt-3">
                    The auction service runs independent loops for JIT and AOT markets. Each loop is deterministic,
                    replayable, and exposes the exact rules we use to select winners.
                  </p>
                </header>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-white">JIT Loop</h2>
                  <ol className="list-decimal list-inside text-gray-300 space-y-2">
                    <li>Collect sealed bids for 2 seconds.</li>
                    <li>Validate priority fee &ge; minBid (currentPriorityFee * 1.05).</li>
                    <li>Sort by amount; highest bid wins first-price allocation.</li>
                    <li>Emit reservation receipt + unlock lane for MEV shield.</li>
                  </ol>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-white">AOT Loop</h2>
                  <ol className="list-decimal list-inside text-gray-300 space-y-2">
                    <li>Initialize slot auctions 35–120 slots ahead.</li>
                    <li>Accept incremental bids until closing time.</li>
                    <li>Anti-sniping: if bid &lt; 30s before close, extend close by 30s.</li>
                    <li>Clearing price becomes the winning bid; we emit a reservation + schedule.</li>
                  </ol>
                </section>

                <section className="space-y-4">
                  <h2 className="text-2xl font-bold text-white">API Surface</h2>
                  <CodeBlock
                    filename="auction.ts"
                    code={`import { useAuctionStore } from '@/stores/auctionStore'

const { createJITAuction, submitJITBid } = useAuctionStore.getState()

const auction = createJITAuction(minBid)
submitJITBid(auction.auctionId, {
  bidId: crypto.randomUUID(),
  amount: 0.006,
  priorityFee: 0.0045,
  account: walletAddress,
  timestamp: Date.now(),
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

