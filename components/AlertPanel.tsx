'use client'

import { memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useMonitoringStore } from '@/stores/monitoringStore'
import { AlertTriangle, X, Info, CheckCircle } from 'lucide-react'

function AlertPanel() {
  const { alerts, acknowledgeAlert } = useMonitoringStore()
  const unacknowledged = alerts.filter(a => !a.acknowledged).slice(0, 5)
  
  if (unacknowledged.length === 0) {
    return null
  }
  
  const iconMap = {
    error: AlertTriangle,
    warning: AlertTriangle,
    info: Info,
  }
  
  const colorMap = {
    error: 'text-trading-red border-trading-red/50 bg-trading-red/10',
    warning: 'text-yellow-400 border-yellow-400/50 bg-yellow-400/10',
    info: 'text-neon-cyan border-neon-cyan/50 bg-neon-cyan/10',
  }
  
  return (
    <div className="fixed bottom-4 right-4 z-50 space-y-2 max-w-md">
      <AnimatePresence>
        {unacknowledged.map((alert) => {
          const Icon = iconMap[alert.type]
          const colors = colorMap[alert.type]
          
          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              className={`rounded-lg border p-4 ${colors}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <Icon className="w-5 h-5 mt-0.5" />
                  <div className="flex-1">
                    <div className="font-semibold mb-1">{alert.message}</div>
                    <div className="text-xs opacity-75">
                      {new Date(alert.timestamp).toLocaleTimeString()}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => acknowledgeAlert(alert.id)}
                  className="hover:opacity-70 transition-opacity"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}

export default memo(AlertPanel)

