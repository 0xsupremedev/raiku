'use client'

import { memo } from 'react'
import { motion } from 'framer-motion'
import { useSecurityStore, MEVRiskLevel, RPCStatus } from '@/stores/securityStore'
import { AlertTriangle, CheckCircle, XCircle, Clock } from 'lucide-react'
import { fadeInUp, transition } from '@/lib/animations'

const statusColors = {
  connected: 'text-trading-green',
  degraded: 'text-yellow-400',
  disconnected: 'text-trading-red',
  syncing: 'text-neon-cyan',
}

const statusIcons = {
  connected: CheckCircle,
  degraded: AlertTriangle,
  disconnected: XCircle,
  syncing: Clock,
}

const mevColors = {
  low: 'text-trading-green',
  medium: 'text-yellow-400',
  high: 'text-orange-400',
  critical: 'text-trading-red',
}

function SecurityMonitor() {
  const {
    rpcStatus,
    slotDrift,
    mevRiskLevel,
    mevRiskScore,
    mevAttackDetected,
    slotSequenceValid,
    slotTimelineIntegrity,
  } = useSecurityStore()
  
  const StatusIcon = statusIcons[rpcStatus]
  
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeInUp}
      transition={transition}
      className="glass rounded-xl p-6"
    >
      <h3 className="text-lg font-semibold text-white mb-4">Security Monitor</h3>
      
      <div className="space-y-4">
        {/* RPC Status */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <StatusIcon className={`w-5 h-5 ${statusColors[rpcStatus]}`} />
            <span className="text-gray-300">RPC Connection</span>
          </div>
          <span className={`font-semibold capitalize ${statusColors[rpcStatus]}`}>
            {rpcStatus}
          </span>
        </div>
        
        {/* Slot Drift */}
        {slotDrift > 0 && (
          <div className="flex items-center justify-between">
            <span className="text-gray-300">Slot Drift</span>
            <span className={`font-mono ${slotDrift > 1000 ? 'text-trading-red' : 'text-yellow-400'}`}>
              {slotDrift}ms
            </span>
          </div>
        )}
        
        {/* MEV Risk */}
        <div className="flex items-center justify-between">
          <span className="text-gray-300">MEV Risk</span>
          <div className="flex items-center space-x-2">
            <span className={`font-semibold capitalize ${mevColors[mevRiskLevel]}`}>
              {mevRiskLevel}
            </span>
            <span className="text-gray-400 text-sm">({mevRiskScore})</span>
          </div>
        </div>
        
        {/* MEV Attack Alert */}
        {mevAttackDetected && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-trading-red/20 border border-trading-red rounded-lg p-3 flex items-center space-x-2"
          >
            <AlertTriangle className="w-5 h-5 text-trading-red" />
            <span className="text-trading-red text-sm font-medium">
              MEV Attack Detected
            </span>
          </motion.div>
        )}
        
        {/* Slot Sequence */}
        <div className="flex items-center justify-between">
          <span className="text-gray-300">Slot Sequence</span>
          <div className="flex items-center space-x-2">
            {slotSequenceValid ? (
              <CheckCircle className="w-5 h-5 text-trading-green" />
            ) : (
              <XCircle className="w-5 h-5 text-trading-red" />
            )}
            <span className={slotSequenceValid ? 'text-trading-green' : 'text-trading-red'}>
              {slotSequenceValid ? 'Valid' : 'Invalid'}
            </span>
          </div>
        </div>
        
        {/* Timeline Integrity */}
        <div className="flex items-center justify-between">
          <span className="text-gray-300">Timeline Integrity</span>
          <div className="flex items-center space-x-2">
            {slotTimelineIntegrity ? (
              <CheckCircle className="w-5 h-5 text-trading-green" />
            ) : (
              <XCircle className="w-5 h-5 text-trading-red" />
            )}
            <span className={slotTimelineIntegrity ? 'text-trading-green' : 'text-trading-red'}>
              {slotTimelineIntegrity ? 'Valid' : 'Compromised'}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default memo(SecurityMonitor)

