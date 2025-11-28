'use client'

import { memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useReservationStore } from '@/stores/reservationStore'
import { CheckCircle, Clock, XCircle, Loader } from 'lucide-react'

function ExecutionStatus() {
  const { activeReservations } = useReservationStore()
  
  if (activeReservations.length === 0) {
    return (
      <div className="glass rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Execution Status</h3>
        <div className="text-center text-gray-400 py-4">
          No active executions
        </div>
      </div>
    )
  }
  
  return (
    <div className="glass rounded-xl p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Execution Status</h3>
      <div className="space-y-3">
        <AnimatePresence>
          {activeReservations.map((reservation) => {
            const statusIcon = {
              pending: Clock,
              confirmed: Loader,
              executed: CheckCircle,
              cancelled: XCircle,
            }[reservation.status]
            
            const StatusIcon = statusIcon
            const statusColor = {
              pending: 'text-yellow-400',
              confirmed: 'text-neon-cyan',
              executed: 'text-trading-green',
              cancelled: 'text-trading-red',
            }[reservation.status]
            
            return (
              <motion.div
                key={reservation.reservationId}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="bg-dark-charcoal rounded-lg p-4 border border-gray-700"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <StatusIcon className={`w-5 h-5 ${statusColor}`} />
                    <div>
                      <div className="text-white font-mono font-semibold">
                        #{reservation.slotNumber.toLocaleString()}
                      </div>
                      <div className="text-xs text-gray-400 capitalize">
                        {reservation.status} • {reservation.type}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-neon-cyan font-mono font-semibold">
                      {reservation.fee.toFixed(6)} SOL
                    </div>
                    {reservation.executedAt && (
                      <div className="text-xs text-gray-400">
                        Executed
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default memo(ExecutionStatus)

