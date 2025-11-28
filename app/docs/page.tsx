import Navbar from '@/components/Navbar'
import Sidebar from '@/components/docs/Sidebar'
import Link from 'next/link'
import Diagram from '@/components/docs/Diagram'
import { Copy } from 'lucide-react'

export default function Docs() {
  return (
    <div className="min-h-screen bg-obsidian">
      <Navbar />
      
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <Sidebar />
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              <div className="glass rounded-xl p-8">
                <div className="mb-6">
                  <h4 className="text-gray-400 text-sm mb-2">Raiku Documentation</h4>
                  <h1 className="text-4xl font-bold text-white mb-4">
                    Overview of the Blockspace Market Protocol
                  </h1>
                  <p className="text-gray-300 text-lg">
                    Welcome to Raiku, the premier platform for trading future Solana execution slots. 
                    Blockspace is now a financial asset. This documentation covers the protocol, 
                    trading mechanisms, and API integration.
                  </p>
                </div>

                {/* Code Block */}
                <div className="bg-dark-charcoal rounded-lg border border-neon-purple/50 p-4 mb-8 relative">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex space-x-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                    <button className="text-gray-400 hover:text-white">
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                  <pre className="text-sm font-mono text-gray-300 overflow-x-auto">
                    <code>{`GET /api/v1/slots/available?limit=10

{
  "set": {
    "slotctdata": 10
  }
}`}</code>
                  </pre>
                </div>

                {/* Lifecycle Diagram */}
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-white mb-6">Blockspace Lifecycle</h2>
                  <Diagram
                    steps={[
                      { icon: 'zap', label: 'Slot Generation', color: 'bg-neon-purple/20 border-neon-purple' },
                      { icon: 'barChart', label: 'Order Book', color: 'bg-neon-cyan/20 border-neon-cyan' },
                      { icon: 'play', label: 'Execution', color: 'bg-neon-green/20 border-neon-green' },
                      { icon: 'check', label: 'Settlement', color: 'bg-neon-purple/20 border-neon-purple' },
                    ]}
                  />
                </div>

                {/* CTA Button */}
                <Link
                  href="/docs/getting-started"
                  className="inline-block bg-neon-gradient px-8 py-3 rounded-lg font-semibold text-white hover:opacity-90 transition-opacity"
                >
                  Next: Getting Started
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

