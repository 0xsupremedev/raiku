'use client'

import { memo } from 'react'
import { motion } from 'framer-motion'
import { useSecurityStore, RPCStatus } from '@/stores/securityStore'
import { CheckCircle, AlertTriangle, XCircle, Clock } from 'lucide-react'

const statusConfig: Record<RPCStatus, { 
  icon: typeof CheckCircle
  color: string
  label: string
  description: string
}> = {
  connected: {
    icon: CheckCircle,
    color: 'text-trading-green',
    label: 'Connected',
    description: 'RPC connection healthy',
  },
  degraded: {
    icon: AlertTriangle,
    color: 'text-yellow-400',
    label: 'Degraded',
    description: 'RPC performance reduced',
  },
  disconnected: {
    icon: XCircle,
    color: 'text-trading-red',
    label: 'Disconnected',
    description: 'RPC connection lost',
  },
  syncing: {
    icon: Clock,
    color: 'text-neon-cyan',
    label: 'Syncing',
    description: 'Synchronizing with network',
  },
}

interface RPCStatusProps {
  compact?: boolean
}

function RPCStatusComponent({ compact = false }: RPCStatusProps) {
  const { rpcStatus, activeEndpoint, slotDrift } = useSecurityStore()
  const config = statusConfig[rpcStatus]
  const Icon = config.icon
  
  if (compact) {
    return (
      <div className="flex items-center space-x-2">
        <Icon className={`w-4 h-4 ${config.color}`} />
        <span className={`text-sm font-medium ${config.color}`}>
          {config.label}
        </span>
      </div>
    )
  }
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex items-center space-x-3"
    >
      <Icon className={`w-5 h-5 ${config.color}`} />
      <div>
        <div className={`font-semibold ${config.color}`}>
          {config.label}
        </div>
        <div className="text-xs text-gray-400">
          {config.description}
        </div>
        {activeEndpoint && (
          <div className="text-xs text-gray-500 font-mono mt-1">
            {activeEndpoint.slice(0, 30)}...
          </div>
        )}
        {slotDrift > 0 && (
          <div className="text-xs text-yellow-400 mt-1">
            Drift: {slotDrift}ms
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default memo(RPCStatusComponent)

