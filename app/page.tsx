'use client'

import { useEffect } from 'react'
import dynamic from 'next/dynamic'
import Navbar from '@/components/Navbar'
import LiveSlotCounter from '@/components/LiveSlotCounter'
import Link from 'next/link'
import { Zap, BarChart3, Cpu } from 'lucide-react'
import { IS_LIVE_REALTIME } from '@/lib/config/realtime'
import { getMockRealtimeService } from '@/lib/realtime/mockRealtimeService'

const HeroGraphics = dynamic(() => import('@/components/HeroGraphics'), { ssr: false })

export default function Home() {
  useEffect(() => {
    if (!IS_LIVE_REALTIME) {
      const service = getMockRealtimeService()
      service.start()
    }
  }, [])

  return (
    <div className="min-h-screen bg-obsidian">
      <Navbar />
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left: Text Content */}
              <div className="space-y-8">
                <div>
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
                    <span className="text-neon-cyan">The Future of Blockspace Trading.</span>
                    <br />
                    <span className="text-white">
                      Trade Solana Execution Slots Like Financial Assets.
                    </span>
                  </h1>
                  <p className="text-gray-300 text-lg lg:text-xl max-w-2xl">
                    Secure priority, optimize execution, and speculate on network demand. 
                    The institutional-grade terminal for blockspace.
                  </p>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/dashboard"
                    className="bg-neon-gradient px-8 py-4 rounded-lg font-semibold text-white text-center hover:opacity-90 transition-opacity"
                  >
                    Launch App
                  </Link>
                  <Link
                    href="/docs"
                    className="border-2 border-neon-cyan px-8 py-4 rounded-lg font-semibold text-neon-cyan text-center hover:bg-neon-cyan/10 transition-colors"
                  >
                    Read Docs
                  </Link>
                </div>
              </div>

              {/* Right: Graphics */}
              <div className="relative h-96 lg:h-[500px]">
                <HeroGraphics />
              </div>
            </div>
          </div>
        </section>

        {/* Feature Cards */}
        <section className="py-20 bg-dark-charcoal/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="glass rounded-xl p-8 hover:border-neon-purple/50 transition-all">
                <div className="w-16 h-16 bg-neon-purple/20 rounded-lg flex items-center justify-center mb-6">
                  <Cpu className="w-8 h-8 text-neon-purple" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Trade Blockspace</h3>
                <p className="text-gray-400">
                  Buy, sell, and reserve future slots with precision.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="glass rounded-xl p-8 hover:border-neon-cyan/50 transition-all">
                <div className="w-16 h-16 bg-neon-cyan/20 rounded-lg flex items-center justify-center mb-6">
                  <Zap className="w-8 h-8 text-neon-cyan" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">High-Frequency Execution</h3>
                <p className="text-gray-400">
                  Leverage JIT & AOT strategies for maximum efficiency.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="glass rounded-xl p-8 hover:border-neon-green/50 transition-all">
                <div className="w-16 h-16 bg-neon-green/20 rounded-lg flex items-center justify-center mb-6">
                  <BarChart3 className="w-8 h-8 text-neon-green" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Deep Analytics</h3>
                <p className="text-gray-400">
                  Access institutional-grade charts, order books, and MEV risk scores.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Preview Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Slot Price Trend */}
              <div className="glass rounded-xl p-8">
                <h3 className="text-xl font-semibold text-white mb-4">Slot Price Trend</h3>
                <div className="h-48 bg-gradient-to-t from-neon-green/20 to-transparent rounded-lg flex items-end justify-center">
                  <div className="text-4xl font-bold text-neon-green">
                    ↗ +5.5%
                  </div>
                </div>
              </div>

              {/* Live Available Slots */}
              <LiveSlotCounter />
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
