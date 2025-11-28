'use client'

import { memo } from 'react'
import { motion } from 'framer-motion'
import { SlotReservation } from '@/stores/reservationStore'
import { CheckCircle, Clock, XCircle, Calendar } from 'lucide-react'

interface ReservationCardProps {
  reservation: SlotReservation
  onCancel?: () => void
}

function ReservationCard({ reservation, onCancel }: ReservationCardProps) {
  const statusConfig = {
    pending: { icon: Clock, color: 'text-yellow-400', bg: 'bg-yellow-400/10 border-yellow-400/50' },
    confirmed: { icon: CheckCircle, color: 'text-neon-cyan', bg: 'bg-neon-cyan/10 border-neon-cyan/50' },
    executed: { icon: CheckCircle, color: 'text-trading-green', bg: 'bg-trading-green/10 border-trading-green/50' },
    cancelled: { icon: XCircle, color: 'text-trading-red', bg: 'bg-trading-red/10 border-trading-red/50' },
  }
  
  const config = statusConfig[reservation.status]
  const Icon = config.icon
  
  const timeUntilExecution = reservation.reservedAt - Date.now()
  const isUpcoming = timeUntilExecution > 0 && reservation.status !== 'executed'
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-xl p-6 border-2 ${config.bg}`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <Icon className={`w-6 h-6 ${config.color}`} />
          <div>
            <div className="text-white font-mono font-semibold text-lg">
              #{reservation.slotNumber.toLocaleString()}
            </div>
            <div className="text-xs text-gray-400 capitalize">
              {reservation.type} • {reservation.status}
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-neon-cyan font-mono font-semibold">
            {reservation.fee.toFixed(6)} SOL
          </div>
          {isUpcoming && (
            <div className="text-xs text-gray-400">
              In {Math.floor(timeUntilExecution / 1000)}s
            </div>
          )}
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <div className="text-xs text-gray-400 mb-1">Reservation ID</div>
          <div className="text-xs text-white font-mono break-all">
            {reservation.reservationId.slice(0, 16)}...
          </div>
        </div>
        <div>
          <div className="text-xs text-gray-400 mb-1">Account</div>
          <div className="text-xs text-white font-mono">
            {reservation.account.slice(0, 4)}...{reservation.account.slice(-4)}
          </div>
        </div>
      </div>
      
      {reservation.transactionHash && (
        <div className="mb-4">
          <div className="text-xs text-gray-400 mb-1">Transaction</div>
          <div className="text-xs text-neon-cyan font-mono break-all">
            {reservation.transactionHash.slice(0, 16)}...
          </div>
        </div>
      )}
      
      {onCancel && reservation.status !== 'executed' && reservation.status !== 'cancelled' && (
        <button
          onClick={onCancel}
          className="w-full py-2 rounded-lg bg-trading-red/20 border border-trading-red/50 text-trading-red hover:bg-trading-red/30 transition-colors text-sm font-medium"
        >
          Cancel Reservation
        </button>
      )}
    </motion.div>
  )
}

export default memo(ReservationCard)

