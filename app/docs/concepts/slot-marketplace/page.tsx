import Navbar from '@/components/Navbar'
import Sidebar from '@/components/docs/Sidebar'
import CodeBlock from '@/components/docs/CodeBlock'

export default function SlotMarketplace() {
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
                  Slot Marketplace (siQoS)
                </h1>
                <p className="text-gray-300 text-lg mb-8">
                  The Raiku Slot Marketplace implements our Slot-Inclusion Quality of Service (siQoS) 
                  mechanism. It is a marketplace for Compute Units (CUs) that turns blockspace into a 
                  guaranteed, programmable resource. Rather than relying on Solana's standard probabilistic 
                  fee market, users can purchase guaranteed transaction inclusion through transparent auction 
                  mechanisms.
                </p>
                
                <h2 className="text-2xl font-bold text-white mt-8 mb-4">How It Works</h2>
                <p className="text-gray-300 mb-6">
                  The marketplace allows users to reserve blockspace deterministically at a known price 
                  for a known time. This creates certainty that applications and businesses can plan around, 
                  eliminating the guesswork of traditional transaction submission.
                </p>
                
                <h2 className="text-2xl font-bold text-white mt-8 mb-4">Key Features</h2>
                <ul className="list-disc list-inside space-y-2 text-gray-300 mb-8">
                  <li><strong>Guaranteed inclusion:</strong> No more dropped or failed transactions during congestion</li>
                  <li><strong>Transparent pricing:</strong> Fair value discovery through auction mechanisms</li>
                  <li><strong>Flexible timing:</strong> Choose immediate execution (JIT) or schedule for future slots (AOT)</li>
                  <li><strong>Enterprise reliability:</strong> 99.9%+ expected inclusion rate</li>
                </ul>
                
                <h2 className="text-2xl font-bold text-white mt-8 mb-4">Auction Models</h2>
                
                <h3 className="text-xl font-bold text-white mt-6 mb-3">JIT Auctions</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-300 mb-6">
                  <li>First-price sealed-bid auction model</li>
                  <li>Minimum price set at current priority fee plus 5% premium</li>
                  <li>Optimized for speed and immediate execution</li>
                  <li>Ideal for time-sensitive operations</li>
                </ul>
                
                <h3 className="text-xl font-bold text-white mt-6 mb-3">AOT Auctions</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-300 mb-6">
                  <li>Open English-style auction format</li>
                  <li>Users bid against each other for specific future slots</li>
                  <li>More efficient price discovery for planned blockspace</li>
                  <li>Often rewards advance planning with lower fees</li>
                </ul>
                
                <h2 className="text-2xl font-bold text-white mt-8 mb-4">Dynamic Slot Allocation</h2>
                <p className="text-gray-300 mb-6">
                  The marketplace intelligently balances capacity between JIT and AOT transactions to 
                  prevent starvation of either path. Allocation adjusts dynamically based on real-time 
                  demand while maintaining fairness through transparent ordering rules.
                </p>
                
                <CodeBlock
                  code={`// Example: Query available slots
const availableSlots = await raikuClient.getAvailableSlots({
  type: 'AOT',
  minSlotsAhead: 35,
  limit: 10
})

// Reserve a slot
const reservation = await raikuClient.reserveSlot({
  slotNumber: availableSlots[0].slotNumber,
  bid: 0.0045,
  transaction: myTransaction
})`}
                  language="typescript"
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

