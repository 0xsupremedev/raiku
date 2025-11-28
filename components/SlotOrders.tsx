'use client'

import { memo } from 'react'
import { motion } from 'framer-motion'
import { useMarketStore } from '@/stores/marketStore'
import { fadeInUp, transition } from '@/lib/animations'

function SlotOrders() {
  const { orderbook } = useMarketStore()
  const { bids, asks, spread } = orderbook
  
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeInUp}
      transition={transition}
      className="glass rounded-xl p-6 h-full"
    >
      <h2 className="text-xl font-bold text-white mb-4">Live Slot Orders</h2>
      
      <div className="grid grid-cols-2 gap-4 mb-4">
        {/* Buy Orders */}
        <div>
          <h3 className="text-trading-green font-semibold mb-2">Buy Orders</h3>
          <div className="space-y-1">
            {bids.length > 0 ? (
              bids.map((order, idx) => (
                <div
                  key={`bid-${idx}-${order.price}`}
                  className="flex justify-between text-sm py-1 px-2 rounded hover:bg-trading-green/10 transition-colors"
                >
                  <span className="text-trading-green font-mono">{order.price} SOL</span>
                  <span className="text-gray-400 font-mono">{order.depth}</span>
                  <span className="text-gray-500 font-mono">{order.slotNumber}</span>
                </div>
              ))
            ) : (
              <div className="text-gray-500 text-sm py-2">Loading...</div>
            )}
          </div>
        </div>

        {/* Sell Orders */}
        <div>
          <h3 className="text-trading-red font-semibold mb-2">Sell Orders</h3>
          <div className="space-y-1">
            {asks.length > 0 ? (
              asks.map((order, idx) => (
                <div
                  key={`ask-${idx}-${order.price}`}
                  className="flex justify-between text-sm py-1 px-2 rounded hover:bg-trading-red/10 transition-colors"
                >
                  <span className="text-trading-red font-mono">{order.price} SOL</span>
                  <span className="text-gray-400 font-mono">{order.depth}</span>
                  <span className="text-gray-500 font-mono">{order.slotNumber}</span>
                </div>
              ))
            ) : (
              <div className="text-gray-500 text-sm py-2">Loading...</div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-700">
        <div className="flex justify-between items-center">
          <span className="text-gray-400 text-sm">Spread:</span>
          <span className="text-neon-cyan font-mono font-semibold">{spread.toFixed(2)}%</span>
        </div>
      </div>
    </motion.div>
  )
}

export default memo(SlotOrders)

