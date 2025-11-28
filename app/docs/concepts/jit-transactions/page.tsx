import Navbar from '@/components/Navbar'
import Sidebar from '@/components/docs/Sidebar'
import CodeBlock from '@/components/docs/CodeBlock'
import Diagram from '@/components/docs/Diagram'

export default function JITTransactions() {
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
              <div className="glass rounded-xl p-8">
                <h1 className="text-4xl font-bold text-white mb-4">
                  Just-in-Time (JIT) Transactions
                </h1>
                <p className="text-gray-300 text-lg mb-8">
                  Just-in-Time (JIT) transactions are designed for users who require immediate, 
                  high-priority settlement. JIT is ideal for latency-sensitive activities like 
                  high-frequency trading, DEX arbitrage, and time-critical liquidations where 
                  execution within 1-2 seconds is paramount.
                </p>
                
                <h2 className="text-2xl font-bold text-white mt-8 mb-4">When to Use JIT</h2>
                <p className="text-gray-300 mb-4">
                  Use JIT for urgent actions where every sub-second matters:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-300 mb-8">
                  <li>Liquidations that need to fire instantly</li>
                  <li>Racing bots for an NFT mint</li>
                  <li>High-value swaps that can't afford delays</li>
                  <li>Time-critical arbitrage opportunities</li>
                  <li>Emergency rescue transactions</li>
                </ul>
                
                <h2 className="text-2xl font-bold text-white mt-8 mb-4">How JIT Works</h2>
                <p className="text-gray-300 mb-6">
                  JIT follows a "Put me in the very next slot" approach. When you submit a JIT 
                  transaction intent, Raiku locks space in the next available leader slot, ensuring 
                  immediate execution with deterministic ordering based on your priority fee bid.
                </p>
                
                <Diagram
                  title="JIT Auction Flow"
                  steps={[
                    { icon: 'fileText', label: 'Submit Bid', color: 'bg-neon-purple/20 border-neon-purple' },
                    { icon: 'lock', label: 'Sealed Auction', color: 'bg-neon-cyan/20 border-neon-cyan' },
                    { icon: 'zap', label: 'Next Slot', color: 'bg-neon-green/20 border-neon-green' },
                    { icon: 'check', label: 'Execution', color: 'bg-neon-purple/20 border-neon-purple' },
                  ]}
                />
                
                <h2 className="text-2xl font-bold text-white mt-8 mb-4">Pricing Model</h2>
                <p className="text-gray-300 mb-6">
                  JIT transactions are priced via a first-price sealed-bid auction. The minimum price 
                  is dynamically set at the current priority fee plus a 5% premium, denominated in SOL. 
                  This model is optimized for speed and immediate execution.
                </p>
                
                <CodeBlock
                  code={`// Example: Submit JIT transaction
const jitBid = {
  type: 'JIT',
  priorityFee: 0.0045, // SOL
  minimumBid: currentPriorityFee * 1.05, // 5% premium
  transaction: myTransaction
}

await raikuClient.submitJIT(jitBid)`}
                  language="typescript"
                />
                
                <h2 className="text-2xl font-bold text-white mt-8 mb-4">Key Benefits</h2>
                <ul className="list-disc list-inside space-y-2 text-gray-300">
                  <li>Guaranteed inclusion in the next available slot</li>
                  <li>Sub-second execution timing</li>
                  <li>Protection against dropped transactions during network congestion</li>
                  <li>Transparent, bid-based ordering within the slot</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

