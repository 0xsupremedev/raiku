'use client'

import { memo } from 'react'
import { motion } from 'framer-motion'
import { useMonitoringStore } from '@/stores/monitoringStore'
import { BarChart3, TrendingUp } from 'lucide-react'

function MetricsDisplay() {
  const { metrics } = useMonitoringStore()
  
  return (
    <div className="glass rounded-xl p-6">
      <div className="flex items-center space-x-2 mb-4">
        <BarChart3 className="w-5 h-5 text-neon-cyan" />
        <h3 className="text-lg font-semibold text-white">Performance Metrics</h3>
      </div>
      
      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-400">Execution Reliability</span>
            <span className="text-neon-green font-semibold">{metrics.executionReliability.toFixed(1)}%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${metrics.executionReliability}%` }}
              transition={{ duration: 0.5 }}
              className="bg-neon-green h-2 rounded-full"
            />
          </div>
        </div>
        
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-400">Success Rate</span>
            <span className="text-trading-green font-semibold">{metrics.successRate.toFixed(1)}%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${metrics.successRate}%` }}
              transition={{ duration: 0.5 }}
              className="bg-trading-green h-2 rounded-full"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-700">
          <div>
            <div className="text-gray-400 text-sm mb-1">Avg Latency</div>
            <div className="text-lg font-semibold text-neon-cyan font-mono">
              {metrics.averageLatency.toFixed(0)}ms
            </div>
          </div>
          <div>
            <div className="text-gray-400 text-sm mb-1">Total TXs</div>
            <div className="text-lg font-semibold text-white font-mono">
              {metrics.totalTransactions.toLocaleString()}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default memo(MetricsDisplay)

