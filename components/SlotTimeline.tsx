'use client'

import { memo } from 'react'
import { motion } from 'framer-motion'
import { Package, Shield, Flame, Zap } from 'lucide-react'
import { useSlotTimelineStore } from '@/stores/slotTimelineStore'
import { fadeInUp, slideInRight, staggerContainer, transition } from '@/lib/animations'

const statusColors = {
  available: 'border-neon-cyan bg-neon-cyan/10',
  reserved: 'border-neon-purple bg-neon-purple/10',
  'high-demand': 'border-trading-red bg-trading-red/10',
  jit: 'border-yellow-400 bg-yellow-400/10',
}

const statusIcons = {
  available: Package,
  reserved: Shield,
  'high-demand': Flame,
  jit: Zap,
}

function SlotTimeline() {
  const { slots } = useSlotTimelineStore()

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeInUp}
      transition={transition as any}
      className="glass rounded-xl p-6"
    >
      <h2 className="text-xl font-bold text-white mb-4">Slot Timeline</h2>
      <motion.div
        variants={staggerContainer}
        className="flex space-x-4 overflow-x-auto pb-4 scrollbar-thin"
      >
        {slots.length > 0 ? (
          slots.map((slot, idx) => {
            const Icon = statusIcons[slot.statusType]
            return (
              <motion.div
                key={`${slot.slotNumber}-${idx}`}
                variants={slideInRight}
                transition={transition as any}
                className={`flex-shrink-0 w-64 p-4 rounded-lg border-2 ${statusColors[slot.statusType]}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <Icon className="w-6 h-6 text-white" />
                  <span className="text-white font-mono font-semibold">{slot.slotNumber}</span>
                </div>
                <div className="text-neon-cyan font-mono text-lg mb-2">
                  {slot.price} SOL
                </div>
                <div className="text-gray-400 text-sm">{slot.status}</div>
              </motion.div>
            )
          })
        ) : (
          <div className="text-gray-500 text-sm py-4">Loading slots...</div>
        )}
      </motion.div>
    </motion.div>
  )
}

export default memo(SlotTimeline)

