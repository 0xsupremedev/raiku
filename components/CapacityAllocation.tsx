'use client'

import { memo } from 'react'
import { motion } from 'framer-motion'
import { useSlotMarketplaceStore } from '@/stores/slotMarketplaceStore'

function CapacityAllocation() {
  const { stats } = useSlotMarketplaceStore()
  const { jit, aot } = stats.capacityAllocation
  
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="glass rounded-xl p-6"
    >
      <h3 className="text-lg font-semibold text-white mb-4">Capacity Allocation</h3>
      
      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-400">JIT Capacity</span>
            <span className="text-trading-green font-semibold">{jit}%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${jit}%` }}
              transition={{ duration: 0.5 }}
              className="bg-trading-green h-2 rounded-full"
            />
          </div>
        </div>
        
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-400">AOT Capacity</span>
            <span className="text-neon-purple font-semibold">{aot}%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${aot}%` }}
              transition={{ duration: 0.5 }}
              className="bg-neon-purple h-2 rounded-full"
            />
          </div>
        </div>
        
        <div className="pt-4 border-t border-gray-700">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Total Capacity</span>
            <span className="text-white font-semibold">100%</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default memo(CapacityAllocation)

