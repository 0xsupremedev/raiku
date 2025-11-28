'use client'

import { memo, useMemo } from 'react'
import { motion } from 'framer-motion'
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts'
import { useMarketStore } from '@/stores/marketStore'
import { fadeInUp, transition } from '@/lib/animations'

function PriceChart() {
  const { priceHistory, currentPrice, priceChangePercent, volume } = useMarketStore()

  const chartData = useMemo(() => {
    return priceHistory.map((data, index) => ({
      date: new Date(data.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      price: data.price,
      volume: data.volume,
    }))
  }, [priceHistory])

  const displayPrice = currentPrice.toFixed(5)
  const displayVolume = volume >= 1000000
    ? `${(volume / 1000000).toFixed(1)}M`
    : `${(volume / 1000).toFixed(0)}K`
  const priceChangeColor = priceChangePercent >= 0 ? 'text-trading-green' : 'text-trading-red'
  const priceChangeSign = priceChangePercent >= 0 ? '+' : ''

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeInUp}
      transition={transition as any}
      className="glass rounded-xl p-6"
    >
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="text-xl font-bold text-white">Slot Price History</h3>
          <p className="text-gray-400 text-sm">Raiku Blocken 10 - SOLARIE</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-neon-cyan font-mono">{displayPrice} SOL</div>
          <div className={`text-sm ${priceChangeColor}`}>
            Vol {displayVolume} {priceChangeSign}{priceChangePercent.toFixed(2)}%
          </div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="price"
            stroke="#06b6d4"
            strokeWidth={2}
            fill="url(#priceGradient)"
            isAnimationActive={true}
            animationDuration={300}
          />
          <XAxis
            dataKey="date"
            tick={{ fill: '#9ca3af', fontSize: 10 }}
            interval={Math.max(1, Math.floor(chartData.length / 6))}
          />
          <YAxis
            tick={{ fill: '#9ca3af', fontSize: 10 }}
            domain={['dataMin - 0.0001', 'dataMax + 0.0001']}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1a1a2e',
              border: '1px solid #a855f7',
              borderRadius: '8px',
            }}
            labelStyle={{ color: '#fff' }}
          />
        </AreaChart>
      </ResponsiveContainer>
      <div className="flex gap-4 mt-4 text-sm">
        <span className="text-gray-400">Volatility 10</span>
        <span className="text-gray-400">Volatility 11 Indicators</span>
      </div>
    </motion.div>
  )
}

export default memo(PriceChart)

