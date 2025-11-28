'use client'

import { memo, useMemo } from 'react'
import { motion } from 'framer-motion'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts'
import { useMarketStore } from '@/stores/marketStore'
import { fadeInUp, staggerContainer, transition } from '@/lib/animations'

function AnalyticsCards() {
  const { analytics } = useMarketStore()
  const { congestion, mevRisk, liquidity } = analytics

  const mevRiskLabel = useMemo(() => {
    if (mevRisk < 40) return 'Low'
    if (mevRisk < 70) return 'Medium'
    return 'High'
  }, [mevRisk])

  const mevRiskColor = useMemo(() => {
    if (mevRisk < 40) return '#10b981'
    if (mevRisk < 70) return '#f59e0b'
    return '#ef4444'
  }, [mevRisk])

  const mevDashArray = useMemo(() => {
    const circumference = 2 * Math.PI * 40
    const offset = circumference - (mevRisk / 100) * circumference
    return `${(mevRisk / 100) * circumference} ${circumference}`
  }, [mevRisk])

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
      className="grid md:grid-cols-3 gap-6"
    >
      {/* Congestion Forecast */}
      <motion.div variants={fadeInUp} transition={transition as any} className="glass rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Congestion Forecast</h3>
        <ResponsiveContainer width="100%" height={150}>
          {congestion.length > 0 ? (
            <LineChart data={congestion}>
              <Line
                type="monotone"
                dataKey="load"
                stroke="#10b981"
                strokeWidth={2}
                dot={false}
                isAnimationActive={true}
                animationDuration={300}
              />
              <XAxis dataKey="time" tick={{ fill: '#9ca3af', fontSize: 12 }} />
              <YAxis tick={{ fill: '#9ca3af', fontSize: 12 }} domain={[0, 100]} />
            </LineChart>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500 text-sm">
              Loading...
            </div>
          )}
        </ResponsiveContainer>
      </motion.div>

      {/* MEV Risk Score */}
      <motion.div variants={fadeInUp} transition={transition as any} className="glass rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">MEV Risk Score</h3>
        <div className="flex items-center justify-center h-40">
          <div className="relative w-32 h-32">
            <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
              <defs>
                <linearGradient id="riskGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="50%" stopColor="#f59e0b" />
                  <stop offset="100%" stopColor="#ef4444" />
                </linearGradient>
              </defs>
              {/* Background arc */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#1a1a2e"
                strokeWidth="8"
                strokeLinecap="round"
              />
              {/* Value arc */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="url(#riskGradient)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={mevDashArray}
                style={{ transition: 'stroke-dasharray 0.5s ease' }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-2xl font-bold text-neon-cyan">{mevRisk}</div>
                <div className="text-xs text-gray-400">{mevRiskLabel}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-between text-xs text-gray-400 mt-2">
          <span>Low</span>
          <span>High</span>
        </div>
      </motion.div>

      {/* Slot Liquidity */}
      <motion.div variants={fadeInUp} transition={transition as any} className="glass rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Slot Liquidity</h3>
        <ResponsiveContainer width="100%" height={150}>
          {liquidity.length > 0 ? (
            <BarChart data={liquidity}>
              <Bar dataKey="amount" fill="#06b6d4" isAnimationActive={true} animationDuration={300} />
              <XAxis dataKey="price" tick={{ fill: '#9ca3af', fontSize: 10 }} />
              <YAxis tick={{ fill: '#9ca3af', fontSize: 10 }} />
            </BarChart>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500 text-sm">
              Loading...
            </div>
          )}
        </ResponsiveContainer>
      </motion.div>
    </motion.div>
  )
}

export default memo(AnalyticsCards)

