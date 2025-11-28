import Navbar from '@/components/Navbar'
import Sidebar from '@/components/docs/Sidebar'
import CodeBlock from '@/components/docs/CodeBlock'
import Diagram from '@/components/docs/Diagram'

export default function AOTTransactions() {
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
                  Ahead-of-Time (AOT) Transactions
                </h1>
                <p className="text-gray-300 text-lg mb-8">
                  Ahead-of-Time (AOT) transactions are designed for users who require absolute 
                  certainty for planned operations. AOT allows users to pre-purchase a guaranteed 
                  inclusion slot for a transaction at a future time (35+ slots or &gt;15 seconds ahead). 
                  This is indispensable for institutional settlements, complex DeFi operations like vault 
                  rebalancing, and large-scale batch processing.
                </p>
                
                <h2 className="text-2xl font-bold text-white mt-8 mb-4">When to Use AOT</h2>
                <p className="text-gray-300 mb-4">
                  Use AOT when timing is precise and predictable:
                </p>
                <ul className="list-disc list-inside space-y-2 text-gray-300 mb-8">
                  <li>Repaying loans before specific deadlines (e.g., before 14:03 UTC)</li>
                  <li>Scheduled oracle updates every 30 seconds</li>
                  <li>Institutional settlement windows</li>
                  <li>Vault rebalancing operations</li>
                  <li>Batch processing at optimal times</li>
                  <li>Claiming staking rewards during low-fee windows</li>
                </ul>
                
                <h2 className="text-2xl font-bold text-white mt-8 mb-4">How AOT Works</h2>
                <p className="text-gray-300 mb-6">
                  AOT follows a "Put me in this specific future slot" approach. Users can reserve 
                  blockspace for exact future timing, with execution guaranteed at the pre-determined 
                  slot regardless of network congestion.
                </p>
                
                <Diagram
                  title="AOT Auction Flow"
                  steps={[
                    { icon: 'calendar', label: 'Select Slot', color: 'bg-neon-purple/20 border-neon-purple' },
                    { icon: 'dollar', label: 'Open Auction', color: 'bg-neon-cyan/20 border-neon-cyan' },
                    { icon: 'barChart', label: 'Bid & Compete', color: 'bg-neon-green/20 border-neon-green' },
                    { icon: 'lock', label: 'Reserve Slot', color: 'bg-neon-purple/20 border-neon-purple' },
                    { icon: 'check', label: 'Execute', color: 'bg-neon-cyan/20 border-neon-cyan' },
                  ]}
                />
                
                <h2 className="text-2xl font-bold text-white mt-8 mb-4">Pricing Model</h2>
                <p className="text-gray-300 mb-6">
                  AOT transactions are priced via an open English-style auction, where users can bid 
                  against each other in real time for specific future slots. This allows for more 
                  efficient price discovery for planned blockspace and often rewards users who plan 
                  ahead with potentially lower fees.
                </p>
                
                <CodeBlock
                  code={`// Example: Reserve AOT slot
const aotBid = {
  type: 'AOT',
  slotNumber: currentSlot + 50, // 35+ slots ahead
  bid: 0.0042, // SOL
  transaction: myTransaction
}

await raikuClient.reserveAOTSlot(aotBid)`}
                  language="typescript"
                />
                
                <h2 className="text-2xl font-bold text-white mt-8 mb-4">Key Benefits</h2>
                <ul className="list-disc list-inside space-y-2 text-gray-300">
                  <li>Guaranteed execution at specific future slot</li>
                  <li>Predictable timing for planned operations</li>
                  <li>Often lower fees through advance planning</li>
                  <li>Protection against network congestion</li>
                  <li>Transparent price discovery through open auction</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

