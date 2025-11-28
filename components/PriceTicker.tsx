'use client'

import { memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useMarketStore } from '@/stores/marketStore'

function PriceTicker() {
  const { currentPrice, priceChange, priceChangePercent } = useMarketStore()
  
  const isPositive = priceChangePercent >= 0
  const colorClass = isPositive ? 'text-trading-green' : 'text-trading-red'
  const sign = isPositive ? '+' : ''
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex items-center space-x-4"
    >
      <div>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPrice}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="text-2xl font-bold text-neon-cyan font-mono"
          >
            {currentPrice.toFixed(5)} SOL
          </motion.div>
        </AnimatePresence>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={`${priceChangePercent}-${isPositive}`}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.2 }}
          className={`text-lg font-semibold ${colorClass}`}
        >
          {sign}{priceChangePercent.toFixed(2)}%
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}

export default memo(PriceTicker)

