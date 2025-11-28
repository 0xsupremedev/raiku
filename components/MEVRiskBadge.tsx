'use client'

import { memo } from 'react'
import { motion } from 'framer-motion'
import { useSecurityStore, MEVRiskLevel } from '@/stores/securityStore'
import { Shield, AlertTriangle } from 'lucide-react'

const riskConfig: Record<MEVRiskLevel, { color: string; bgColor: string; label: string }> = {
  low: {
    color: 'text-trading-green',
    bgColor: 'bg-trading-green/20 border-trading-green/50',
    label: 'Low Risk',
  },
  medium: {
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-400/20 border-yellow-400/50',
    label: 'Medium Risk',
  },
  high: {
    color: 'text-orange-400',
    bgColor: 'bg-orange-400/20 border-orange-400/50',
    label: 'High Risk',
  },
  critical: {
    color: 'text-trading-red',
    bgColor: 'bg-trading-red/20 border-trading-red/50',
    label: 'Critical Risk',
  },
}

interface MEVRiskBadgeProps {
  compact?: boolean
  showScore?: boolean
}

function MEVRiskBadge({ compact = false, showScore = true }: MEVRiskBadgeProps) {
  const { mevRiskLevel, mevRiskScore, mevAttackDetected } = useSecurityStore()
  const config = riskConfig[mevRiskLevel]
  
  if (compact) {
    return (
      <div className={`inline-flex items-center space-x-1 px-2 py-1 rounded border ${config.bgColor} ${config.color}`}>
        {mevAttackDetected ? (
          <AlertTriangle className="w-3 h-3" />
        ) : (
          <Shield className="w-3 h-3" />
        )}
        <span className="text-xs font-medium">{config.label}</span>
      </div>
    )
  }
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`rounded-lg border p-3 ${config.bgColor}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {mevAttackDetected ? (
            <AlertTriangle className={`w-5 h-5 ${config.color}`} />
          ) : (
            <Shield className={`w-5 h-5 ${config.color}`} />
          )}
          <div>
            <div className={`font-semibold ${config.color}`}>
              {config.label}
            </div>
            {showScore && (
              <div className="text-xs text-gray-400">
                Score: {mevRiskScore}/100
              </div>
            )}
          </div>
        </div>
        {mevAttackDetected && (
          <div className="text-xs text-trading-red font-medium">
            Attack Detected
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default memo(MEVRiskBadge)

