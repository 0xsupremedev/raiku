'use client'

import { memo } from 'react'
import { motion } from 'framer-motion'
import { useSlotMarketplaceStore } from '@/stores/slotMarketplaceStore'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

function SlotPricing() {
  const { stats } = useSlotMarketplaceStore()
  
  const priceChange = 0.0001 // Mock price change
  const priceChangePercent = (priceChange / stats.averagePrice) * 100
  const isPositive = priceChange >= 0
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="glass rounded-xl p-6"
    >
      <h3 className="text-lg font-semibold text-white mb-4">Slot Pricing</h3>
      
      <div className="space-y-4">
        <div>
          <div className="text-gray-400 text-sm mb-1">Average Price</div>
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-neon-cyan font-mono">
              {stats.averagePrice.toFixed(6)} SOL
            </span>
            <div className={`flex items-center space-x-1 ${isPositive ? 'text-trading-green' : 'text-trading-red'}`}>
              {isPositive ? (
                <TrendingUp className="w-4 h-4" />
              ) : (
                <TrendingDown className="w-4 h-4" />
              )}
              <span className="text-sm font-semibold">
                {isPositive ? '+' : ''}{priceChangePercent.toFixed(2)}%
              </span>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-gray-400 text-sm mb-1">JIT Average</div>
            <div className="text-lg font-semibold text-trading-green font-mono">
              {stats.jitAveragePrice.toFixed(6)} SOL
            </div>
          </div>
          <div>
            <div className="text-gray-400 text-sm mb-1">AOT Average</div>
            <div className="text-lg font-semibold text-neon-purple font-mono">
              {stats.aotAveragePrice.toFixed(6)} SOL
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default memo(SlotPricing)

