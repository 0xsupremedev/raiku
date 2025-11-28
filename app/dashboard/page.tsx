'use client'

import { useEffect } from 'react'
import Navbar from '@/components/Navbar'
import SlotOrders from '@/components/SlotOrders'
import PriceChart from '@/components/PriceChart'
import SlotTimeline from '@/components/SlotTimeline'
import AnalyticsCards from '@/components/AnalyticsCards'
import TradingPanel from '@/components/TradingPanel'
import SecurityMonitor from '@/components/SecurityMonitor'
import { IS_LIVE_REALTIME } from '@/lib/config/realtime'
import { getMockRealtimeService } from '@/lib/realtime/mockRealtimeService'
import { getAuctionEngine } from '@/lib/auctions/auctionEngine'
import { getSlotStream } from '@/lib/realtime/slotStream'
import { getRPCMonitor } from '@/lib/realtime/rpcMonitor'
import { updateMEVRisk } from '@/lib/mev/riskCalculator'

export default function Dashboard() {
  useEffect(() => {
    let service: ReturnType<typeof getMockRealtimeService> | null = null
    if (!IS_LIVE_REALTIME) {
      service = getMockRealtimeService()
      service.start()
    }
    
    // Start auction engine
    const auctionEngine = getAuctionEngine()
    auctionEngine.start()
    
    // Start slot stream
    const slotStream = getSlotStream()
    slotStream.start()
    
    // Start RPC monitoring
    const rpcMonitor = getRPCMonitor()
    rpcMonitor.start()
    
    // Update MEV risk periodically
    const mevInterval = setInterval(() => {
      updateMEVRisk()
    }, 3000)
    
    // Cleanup on unmount
    return () => {
      if (service) {
        service.stop()
      }
      auctionEngine.stop()
      slotStream.stop()
      rpcMonitor.stop()
      clearInterval(mevInterval)
    }
  }, [])
  
  return (
    <div className="min-h-screen bg-obsidian">
      <Navbar />
      
      <main className="pt-16">
        <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-12 gap-6">
            {/* Left Sidebar - Slot Orders */}
            <div className="col-span-12 lg:col-span-3">
              <SlotOrders />
            </div>

            {/* Main Area */}
            <div className="col-span-12 lg:col-span-6 space-y-6">
              <PriceChart />
              <SlotTimeline />
              <AnalyticsCards />
            </div>

            {/* Right Panel - Trading */}
            <div className="col-span-12 lg:col-span-3 space-y-6">
              <TradingPanel />
              <SecurityMonitor />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

