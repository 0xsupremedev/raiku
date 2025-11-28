'use client'

import { useState, useEffect } from 'react'
import Navbar from '@/components/Navbar'
import { ArrowUpRight, ArrowDownRight, Activity, Zap, Clock, Filter, ArrowUpDown } from 'lucide-react'
import { MarketService, Market } from '@/lib/api/marketService'

export default function Markets() {
  const [markets, setMarkets] = useState<Market[]>([])
  const [filter, setFilter] = useState<'All' | 'Active' | 'Upcoming'>('All')
  const [sort, setSort] = useState<'Slot' | 'Price' | 'Volume'>('Slot')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadMarkets = async () => {
      setIsLoading(true)
      const data = await MarketService.getMarkets()
      setMarkets(data)
      setIsLoading(false)
    }
    loadMarkets()
  }, [])

  const filteredMarkets = markets
    .filter(m => filter === 'All' || m.status === filter)
    .sort((a, b) => {
      if (sort === 'Price') return b.price - a.price
      if (sort === 'Volume') return parseFloat(b.volume) - parseFloat(a.volume) // Rough sort for mock strings
      return a.id - b.id
    })

  return (
    <div className="min-h-screen bg-obsidian">
      <Navbar />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">Markets</h1>
              <p className="text-gray-400">Trade execution slots across the Solana network</p>
            </div>

            <div className="flex flex-wrap gap-4">
              {/* Stats */}
              <div className="bg-dark-charcoal border border-gray-800 rounded-lg px-4 py-2 flex items-center gap-2">
                <Activity className="w-4 h-4 text-neon-purple" />
                <span className="text-gray-300 text-sm">24h Vol: <span className="text-white font-mono">$42.5M</span></span>
              </div>
              <div className="bg-dark-charcoal border border-gray-800 rounded-lg px-4 py-2 flex items-center gap-2">
                <Zap className="w-4 h-4 text-neon-cyan" />
                <span className="text-gray-300 text-sm">Active Slots: <span className="text-white font-mono">1,240</span></span>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap gap-4 mb-8">
            <div className="flex items-center gap-2 bg-dark-charcoal p-1 rounded-lg border border-gray-800">
              <Filter className="w-4 h-4 text-gray-400 ml-2" />
              {['All', 'Active', 'Upcoming'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f as any)}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${filter === f
                    ? 'bg-gray-700 text-white shadow-sm'
                    : 'text-gray-400 hover:text-white'
                    }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 bg-dark-charcoal p-1 rounded-lg border border-gray-800">
              <ArrowUpDown className="w-4 h-4 text-gray-400 ml-2" />
              {['Slot', 'Price', 'Volume'].map((s) => (
                <button
                  key={s}
                  onClick={() => setSort(s as any)}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${sort === s
                    ? 'bg-gray-700 text-white shadow-sm'
                    : 'text-gray-400 hover:text-white'
                    }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {isLoading ? (
            <div className="text-center py-20">
              <div className="animate-spin w-8 h-8 border-2 border-neon-purple border-t-transparent rounded-full mx-auto mb-4"></div>
              <p className="text-gray-400">Loading markets...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredMarkets.map((market) => (
                <div key={market.id} className="glass rounded-xl p-6 hover:border-neon-purple/50 transition-all cursor-pointer group">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-white group-hover:text-neon-purple transition-colors">
                        {market.name}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`text-xs px-2 py-0.5 rounded-full ${market.status === 'Active'
                          ? 'bg-green-500/10 text-green-400 border border-green-500/20'
                          : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                          }`}>
                          {market.status}
                        </span>
                        <span className="text-gray-500 text-xs flex items-center gap-1">
                          <Clock className="w-3 h-3" /> 1.2s
                        </span>
                      </div>
                    </div>
                    <div className={`flex items-center gap-1 text-sm font-medium ${market.change >= 0 ? 'text-trading-green' : 'text-trading-red'
                      }`}>
                      {market.change >= 0 ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                      {Math.abs(market.change)}%
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-end">
                      <span className="text-gray-400 text-sm">Last Price</span>
                      <span className="text-xl font-mono text-white">{market.price} SOL</span>
                    </div>
                    <div className="flex justify-between items-end">
                      <span className="text-gray-400 text-sm">24h Volume</span>
                      <span className="text-sm font-mono text-gray-300">{market.volume}</span>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-800 flex justify-between items-center">
                    <span className="text-xs text-gray-500">Validator: Coinbase Cloud</span>
                    <button className="text-neon-cyan text-sm font-medium hover:text-white transition-colors">
                      Trade Now →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

