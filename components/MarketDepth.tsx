'use client'

import { memo } from 'react'
import { motion } from 'framer-motion'
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer } from 'recharts'
import { useMarketStore } from '@/stores/marketStore'
import { fadeInUp, transition } from '@/lib/animations'

function MarketDepth() {
  const { depth } = useMarketStore()
  
  const chartData = depth.length > 0 
    ? depth.map((d) => ({
        price: d.price.toFixed(4),
        demand: d.demand,
        supply: d.supply,
      }))
    : []
  
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeInUp}
      transition={transition}
      className="glass rounded-xl p-6"
    >
      <h3 className="text-lg font-semibold text-white mb-4">Market Depth</h3>
      <ResponsiveContainer width="100%" height={200}>
        {chartData.length > 0 ? (
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="demandGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.5} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="supplyGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.5} />
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="demand"
              stroke="#22c55e"
              fill="url(#demandGradient)"
              strokeWidth={2}
              isAnimationActive={true}
              animationDuration={300}
            />
            <Area
              type="monotone"
              dataKey="supply"
              stroke="#ef4444"
              fill="url(#supplyGradient)"
              strokeWidth={2}
              isAnimationActive={true}
              animationDuration={300}
            />
            <XAxis tick={{ fill: '#9ca3af', fontSize: 10 }} />
            <YAxis tick={{ fill: '#9ca3af', fontSize: 10 }} />
          </AreaChart>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500">
            Loading depth data...
          </div>
        )}
      </ResponsiveContainer>
      <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-700">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-trading-green rounded"></div>
          <span className="text-sm text-gray-400">Demand</span>
        </div>
        <div className="text-sm text-gray-400">Spread Gap</div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-trading-red rounded"></div>
          <span className="text-sm text-gray-400">Supply</span>
        </div>
      </div>
    </motion.div>
  )
}

export default memo(MarketDepth)

