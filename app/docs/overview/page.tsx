import Navbar from '@/components/Navbar'
import Sidebar from '@/components/docs/Sidebar'
import CodeBlock from '@/components/docs/CodeBlock'
import Diagram from '@/components/docs/Diagram'

export default function Overview() {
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
                  Raiku Overview
                </h1>
                <p className="text-gray-300 text-lg mb-8">
                  Raiku brings enterprise-grade certainty to Solana infrastructure, 
                  empowering businesses to build and operate on-chain faster, more reliably, 
                  and at higher efficiency than has been previously possible.
                </p>
                
                <h2 className="text-2xl font-bold text-white mt-8 mb-4">What is Raiku?</h2>
                <p className="text-gray-300 mb-6">
                  Raiku establishes a fair and efficient market for blockspace, transforming 
                  it from an unpredictable commodity into a guaranteed, programmable resource. 
                  Through our Slot-Inclusion Quality of Service (siQoS) mechanism, users can 
                  purchase guaranteed transaction inclusion through transparent auction mechanisms.
                </p>
                
                <h2 className="text-2xl font-bold text-white mt-8 mb-4">Key Features</h2>
                <ul className="list-disc list-inside space-y-2 text-gray-300 mb-8">
                  <li><strong>Guaranteed Execution:</strong> Ensures fast and guaranteed transaction inclusion</li>
                  <li><strong>JIT Transactions:</strong> Just-in-Time execution for immediate needs</li>
                  <li><strong>AOT Transactions:</strong> Ahead-of-Time reservations for planned operations</li>
                  <li><strong>MEV Protection:</strong> Mitigate sandwiching and other MEV attacks</li>
                  <li><strong>Transparent Pricing:</strong> Fair value discovery through auction mechanisms</li>
                </ul>
                
                <Diagram
                  title="Blockspace Lifecycle"
                  steps={[
                    { icon: 'zap', label: 'Slot Generation', color: 'bg-neon-purple/20 border-neon-purple' },
                    { icon: 'barChart', label: 'Order Book', color: 'bg-neon-cyan/20 border-neon-cyan' },
                    { icon: 'play', label: 'Execution', color: 'bg-neon-green/20 border-neon-green' },
                    { icon: 'check', label: 'Settlement', color: 'bg-neon-purple/20 border-neon-purple' },
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

