'use client'

import { memo, useState } from 'react'
import { motion } from 'framer-motion'
import { useSlotMarketplaceStore } from '@/stores/slotMarketplaceStore'
import { useReservationStore } from '@/stores/reservationStore'
import { useWalletStore } from '@/stores/walletStore'
import { Calendar, Clock } from 'lucide-react'
import { fadeInUp, transition } from '@/lib/animations'

function SlotReservation() {
  const { upcomingSlots, reserveSlot } = useSlotMarketplaceStore()
  const { createReservation } = useReservationStore()
  const { address } = useWalletStore()
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null)
  
  const handleReserve = (slotNumber: number) => {
    if (!address) {
      alert('Please connect your wallet first')
      return
    }
    
    const slot = upcomingSlots.find(s => s.slotNumber === slotNumber)
    if (!slot) return
    
    reserveSlot(slotNumber, address)
    
    const reservation = createReservation({
      slotNumber,
      type: slot.type,
      fee: slot.price,
      priorityFee: 0,
      account: address,
      reservedAt: Date.now() + slot.eta * 1000,
    })
    
    alert(`Slot #${slotNumber} reserved! Reservation ID: ${reservation.reservationId}`)
  }
  
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeInUp}
      transition={transition}
      className="glass rounded-xl p-6"
    >
      <div className="flex items-center space-x-2 mb-4">
        <Calendar className="w-5 h-5 text-neon-purple" />
        <h3 className="text-lg font-semibold text-white">Reserve Slot</h3>
      </div>
      
      <div className="space-y-3">
        {upcomingSlots.slice(0, 5).map((slot) => (
          <div
            key={slot.slotNumber}
            className="bg-dark-charcoal rounded-lg p-4 border border-gray-700"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="font-mono text-white font-semibold">
                #{slot.slotNumber.toLocaleString()}
              </div>
              <div className="text-neon-cyan font-mono font-semibold">
                {slot.price.toFixed(6)} SOL
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-1 text-gray-400">
                <Clock className="w-4 h-4" />
                <span>ETA: {slot.eta.toFixed(1)}s</span>
              </div>
              <button
                onClick={() => handleReserve(slot.slotNumber)}
                disabled={!address || !slot.available}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  address && slot.available
                    ? 'bg-neon-purple text-white hover:opacity-90'
                    : 'bg-gray-700 text-gray-500 cursor-not-allowed'
                }`}
              >
                Reserve
              </button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export default memo(SlotReservation)

