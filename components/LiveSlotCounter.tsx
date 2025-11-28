'use client'

import { memo } from 'react'
import { motion, useSpring, useTransform } from 'framer-motion'
import { useSlotTimelineStore } from '@/stores/slotTimelineStore'

function LiveSlotCounter() {
  const { availableSlots } = useSlotTimelineStore()
  
  const spring = useSpring(availableSlots, {
    stiffness: 100,
    damping: 30,
  })
  
  const displayValue = useTransform(spring, (value) =>
    Math.round(value).toLocaleString()
  )
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-xl p-8"
    >
      <h3 className="text-xl font-semibold text-white mb-4">Live Available Slots</h3>
      <div className="flex items-center justify-center h-48">
        <motion.div
          key={availableSlots}
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.3 }}
          className="text-6xl font-bold text-neon-cyan font-mono"
        >
          <motion.span>{displayValue}</motion.span>+
        </motion.div>
      </div>
    </motion.div>
  )
}

export default memo(LiveSlotCounter)

