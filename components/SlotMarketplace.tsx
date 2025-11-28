'use client'

import { memo } from 'react'
import { motion } from 'framer-motion'
import { useSlotMarketplaceStore } from '@/stores/slotMarketplaceStore'
import SlotAuctionCard from './SlotAuctionCard'
import { fadeInUp, transition } from '@/lib/animations'

function SlotMarketplace() {
  const { listings, stats, upcomingSlots } = useSlotMarketplaceStore()
  
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeInUp}
      transition={transition}
      className="glass rounded-xl p-6"
    >
      <h2 className="text-xl font-bold text-white mb-6">Slot Marketplace</h2>
      
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-dark-charcoal rounded-lg p-4">
          <div className="text-gray-400 text-sm mb-1">Total Available</div>
          <div className="text-2xl font-bold text-neon-cyan font-mono">
            {stats.totalAvailable}
          </div>
        </div>
        <div className="bg-dark-charcoal rounded-lg p-4">
          <div className="text-gray-400 text-sm mb-1">JIT Available</div>
          <div className="text-2xl font-bold text-trading-green font-mono">
            {stats.jitAvailable}
          </div>
        </div>
        <div className="bg-dark-charcoal rounded-lg p-4">
          <div className="text-gray-400 text-sm mb-1">AOT Available</div>
          <div className="text-2xl font-bold text-neon-purple font-mono">
            {stats.aotAvailable}
          </div>
        </div>
      </div>
      
      {/* Upcoming Slots */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">Upcoming AOT Slots</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {upcomingSlots.slice(0, 6).map((slot) => (
            <div
              key={slot.slotNumber}
              className="bg-dark-charcoal rounded-lg p-4 border border-gray-700"
            >
              <div className="font-mono text-white font-semibold mb-2">
                #{slot.slotNumber.toLocaleString()}
              </div>
              <div className="text-neon-cyan font-mono font-semibold mb-1">
                {slot.price.toFixed(6)} SOL
              </div>
              <div className="text-xs text-gray-400">
                ETA: {slot.eta.toFixed(1)}s
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default memo(SlotMarketplace)

