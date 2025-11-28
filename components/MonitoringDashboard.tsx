'use client'

import { memo } from 'react'
import { motion } from 'framer-motion'
import { useMonitoringStore } from '@/stores/monitoringStore'
import { Activity, AlertTriangle, CheckCircle, XCircle } from 'lucide-react'
import { fadeInUp, transition } from '@/lib/animations'

function MonitoringDashboard() {
  const { metrics, alerts, slotDriftDetected, rpcDesyncDetected, websocketStallDetected } = useMonitoringStore()
  const unacknowledgedAlerts = alerts.filter(a => !a.acknowledged)
  
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeInUp}
      transition={transition}
      className="glass rounded-xl p-6"
    >
      <div className="flex items-center space-x-2 mb-6">
        <Activity className="w-5 h-5 text-neon-cyan" />
        <h3 className="text-lg font-semibold text-white">System Health</h3>
      </div>
      
      {/* Metrics */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-dark-charcoal rounded-lg p-4">
          <div className="text-gray-400 text-sm mb-1">Execution Reliability</div>
          <div className="text-2xl font-bold text-neon-green font-mono">
            {metrics.executionReliability.toFixed(1)}%
          </div>
        </div>
        <div className="bg-dark-charcoal rounded-lg p-4">
          <div className="text-gray-400 text-sm mb-1">Average Latency</div>
          <div className="text-2xl font-bold text-neon-cyan font-mono">
            {metrics.averageLatency.toFixed(0)}ms
          </div>
        </div>
        <div className="bg-dark-charcoal rounded-lg p-4">
          <div className="text-gray-400 text-sm mb-1">Success Rate</div>
          <div className="text-2xl font-bold text-trading-green font-mono">
            {metrics.successRate.toFixed(1)}%
          </div>
        </div>
        <div className="bg-dark-charcoal rounded-lg p-4">
          <div className="text-gray-400 text-sm mb-1">Total Transactions</div>
          <div className="text-2xl font-bold text-white font-mono">
            {metrics.totalTransactions.toLocaleString()}
          </div>
        </div>
      </div>
      
      {/* Status Indicators */}
      <div className="space-y-2 mb-6">
        <div className="flex items-center justify-between">
          <span className="text-gray-400 text-sm">Slot Drift</span>
          {slotDriftDetected ? (
            <div className="flex items-center space-x-2 text-trading-red">
              <XCircle className="w-4 h-4" />
              <span className="text-sm">Detected</span>
            </div>
          ) : (
            <div className="flex items-center space-x-2 text-trading-green">
              <CheckCircle className="w-4 h-4" />
              <span className="text-sm">Normal</span>
            </div>
          )}
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-400 text-sm">RPC Sync</span>
          {rpcDesyncDetected ? (
            <div className="flex items-center space-x-2 text-trading-red">
              <XCircle className="w-4 h-4" />
              <span className="text-sm">Desynced</span>
            </div>
          ) : (
            <div className="flex items-center space-x-2 text-trading-green">
              <CheckCircle className="w-4 h-4" />
              <span className="text-sm">Synced</span>
            </div>
          )}
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-400 text-sm">WebSocket</span>
          {websocketStallDetected ? (
            <div className="flex items-center space-x-2 text-yellow-400">
              <AlertTriangle className="w-4 h-4" />
              <span className="text-sm">Stalled</span>
            </div>
          ) : (
            <div className="flex items-center space-x-2 text-trading-green">
              <CheckCircle className="w-4 h-4" />
              <span className="text-sm">Connected</span>
            </div>
          )}
        </div>
      </div>
      
      {/* Alerts */}
      {unacknowledgedAlerts.length > 0 && (
        <div className="bg-trading-red/10 border border-trading-red/50 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <AlertTriangle className="w-5 h-5 text-trading-red" />
            <span className="text-trading-red font-semibold">
              {unacknowledgedAlerts.length} Active Alert(s)
            </span>
          </div>
          <div className="space-y-1">
            {unacknowledgedAlerts.slice(0, 3).map((alert) => (
              <div key={alert.id} className="text-sm text-trading-red">
                • {alert.message}
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  )
}

export default memo(MonitoringDashboard)

