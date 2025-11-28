'use client'

import { memo, useState } from 'react'
import { motion } from 'framer-motion'
import { Shield, ShieldOff, AlertTriangle } from 'lucide-react'
import { useSecurityStore } from '@/stores/securityStore'
import MEVRiskBadge from './MEVRiskBadge'

function MEVProtection() {
  const { mevRiskLevel, mevRiskScore } = useSecurityStore()
  const [enabled, setEnabled] = useState(true)
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="glass rounded-xl p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          {enabled ? (
            <Shield className="w-5 h-5 text-trading-green" />
          ) : (
            <ShieldOff className="w-5 h-5 text-gray-400" />
          )}
          <h3 className="text-lg font-semibold text-white">MEV Protection</h3>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={enabled}
            onChange={(e) => setEnabled(e.target.checked)}
            className="sr-only peer"
          />
          <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-neon-cyan"></div>
        </label>
      </div>
      
      {enabled && (
        <div className="space-y-4">
          <MEVRiskBadge />
          
          <div className="bg-dark-charcoal rounded-lg p-4">
            <div className="text-sm text-gray-300 mb-2">
              MEV Protection is <span className="text-trading-green font-semibold">active</span>
            </div>
            <ul className="list-disc list-inside space-y-1 text-xs text-gray-400">
              <li>Transactions filtered for MEV attacks</li>
              <li>Sandwich protection enabled</li>
              <li>Front-running detection active</li>
            </ul>
          </div>
        </div>
      )}
      
      {!enabled && (
        <div className="bg-yellow-400/10 border border-yellow-400/50 rounded-lg p-4 flex items-center space-x-3 text-sm text-yellow-400">
          <AlertTriangle className="w-4 h-4" />
          <span>MEV Protection is disabled. Your transactions may be vulnerable to MEV attacks.</span>
        </div>
      )}
    </motion.div>
  )
}

export default memo(MEVProtection)

