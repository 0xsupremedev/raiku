'use client'

import { memo, useState } from 'react'
import { motion } from 'framer-motion'
import { useSecurityStore } from '@/stores/securityStore'
import { useWalletStore } from '@/stores/walletStore'
import { Build } from 'lucide-react'
import { fadeInUp, transition } from '@/lib/animations'

function TransactionBuilder() {
  const { setPendingTransaction } = useSecurityStore()
  const { address } = useWalletStore()
  const [transactionType, setTransactionType] = useState<'JIT' | 'AOT'>('JIT')
  const [slotNumber, setSlotNumber] = useState('')
  const [fee, setFee] = useState('')
  
  const handleBuild = () => {
    if (!address) {
      alert('Please connect your wallet first')
      return
    }
    
    const txData = {
      type: transactionType,
      slotNumber: transactionType === 'AOT' ? parseInt(slotNumber) : null,
      fee: parseFloat(fee) || 0,
      preview: `${transactionType} transaction: ${fee} SOL`,
    }
    
    setPendingTransaction(txData)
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
        <Build className="w-5 h-5 text-neon-cyan" />
        <h3 className="text-lg font-semibold text-white">Build Transaction</h3>
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="text-gray-400 text-sm mb-2 block">Transaction Type</label>
          <div className="flex gap-2">
            <button
              onClick={() => setTransactionType('JIT')}
              className={`flex-1 py-2 rounded-lg font-medium transition-all ${
                transactionType === 'JIT'
                  ? 'bg-neon-cyan text-white'
                  : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
              }`}
            >
              JIT
            </button>
            <button
              onClick={() => setTransactionType('AOT')}
              className={`flex-1 py-2 rounded-lg font-medium transition-all ${
                transactionType === 'AOT'
                  ? 'bg-neon-purple text-white'
                  : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
              }`}
            >
              AOT
            </button>
          </div>
        </div>
        
        {transactionType === 'AOT' && (
          <div>
            <label className="text-gray-400 text-sm mb-2 block">Slot Number</label>
            <input
              type="number"
              value={slotNumber}
              onChange={(e) => setSlotNumber(e.target.value)}
              placeholder="e.g., 120950"
              className="w-full bg-dark-charcoal border border-gray-700 rounded-lg px-4 py-2 text-white font-mono focus:border-neon-purple focus:outline-none"
            />
          </div>
        )}
        
        <div>
          <label className="text-gray-400 text-sm mb-2 block">Fee (SOL)</label>
          <input
            type="number"
            value={fee}
            onChange={(e) => setFee(e.target.value)}
            placeholder="0.0045"
            min="0"
            step="0.000001"
            className="w-full bg-dark-charcoal border border-gray-700 rounded-lg px-4 py-2 text-white font-mono focus:border-neon-cyan focus:outline-none"
          />
        </div>
        
        <button
          onClick={handleBuild}
          disabled={!address || !fee || (transactionType === 'AOT' && !slotNumber)}
          className={`w-full py-3 rounded-lg font-semibold transition-all ${
            address && fee && (transactionType === 'JIT' || slotNumber)
              ? 'bg-neon-gradient text-white hover:opacity-90'
              : 'bg-gray-700 text-gray-500 cursor-not-allowed'
          }`}
        >
          Build & Preview
        </button>
      </div>
    </motion.div>
  )
}

export default memo(TransactionBuilder)

