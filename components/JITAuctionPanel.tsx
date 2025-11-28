'use client'

import { memo, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAuctionStore } from '@/stores/auctionStore'
import { useMarketStore } from '@/stores/marketStore'
import { useSecurityStore } from '@/stores/securityStore'
import { useWalletStore } from '@/stores/walletStore'
import { calculateJITMinimumBid } from '@/lib/auctions/jitAuction'
import { validateJITBid } from '@/lib/security/auctionValidator'
import { Zap, Clock } from 'lucide-react'
import { fadeInUp, transition } from '@/lib/animations'

function JITAuctionPanel() {
  const { activeJITAuction, submitJITBid } = useAuctionStore()
  const { currentPrice } = useMarketStore()
  const { address } = useWalletStore()
  const { setPendingTransaction } = useSecurityStore()
  
  const [bidAmount, setBidAmount] = useState('')
  const [priorityFee, setPriorityFee] = useState('')
  const [timeRemaining, setTimeRemaining] = useState(0)
  
  const currentPriorityFee = currentPrice || 0.0045
  const minimumBid = calculateJITMinimumBid(currentPriorityFee)
  
  useEffect(() => {
    if (!activeJITAuction) return
    
    const interval = setInterval(() => {
      const remaining = Math.max(0, activeJITAuction.closesAt - Date.now())
      setTimeRemaining(remaining)
    }, 100)
    
    return () => clearInterval(interval)
  }, [activeJITAuction])
  
  const handleSubmitBid = () => {
    if (!activeJITAuction || !address) return
    
    const bid = {
      bidId: `bid-${Date.now()}`,
      amount: parseFloat(bidAmount),
      priorityFee: parseFloat(priorityFee) || currentPriorityFee,
      account: address,
      timestamp: Date.now(),
    }
    
    // Validate bid
    const validation = validateJITBid(bid, currentPriorityFee, minimumBid)
    if (!validation.valid) {
      alert(validation.errors[0])
      return
    }
    
    // Show transaction preview
    setPendingTransaction({
      type: 'JIT',
      slotNumber: null,
      fee: bid.amount,
      preview: `JIT bid: ${bid.amount} SOL for next slot`,
    })
    
    // Submit bid
    submitJITBid(activeJITAuction.auctionId, bid)
    
    // Reset form
    setBidAmount('')
    setPriorityFee('')
  }
  
  if (!activeJITAuction) {
    return (
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={transition}
        className="glass rounded-xl p-6"
      >
        <div className="text-center text-gray-400">
          <Zap className="w-12 h-12 mx-auto mb-4 text-neon-cyan" />
          <p>No active JIT auction</p>
          <p className="text-sm mt-2">A new auction will start automatically</p>
        </div>
      </motion.div>
    )
  }
  
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeInUp}
      transition={transition}
      className="glass rounded-xl p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white flex items-center space-x-2">
          <Zap className="w-5 h-5 text-neon-cyan" />
          <span>JIT Auction</span>
        </h3>
        <div className="flex items-center space-x-2 text-neon-cyan">
          <Clock className="w-4 h-4" />
          <span className="font-mono text-sm">
            {(timeRemaining / 1000).toFixed(1)}s
          </span>
        </div>
      </div>
      
      <div className="space-y-4">
        <div>
          <label className="text-gray-400 text-sm mb-2 block">
            Minimum Bid: {minimumBid.toFixed(6)} SOL
          </label>
          <input
            type="number"
            value={bidAmount}
            onChange={(e) => setBidAmount(e.target.value)}
            placeholder={minimumBid.toFixed(6)}
            min={minimumBid}
            step="0.000001"
            className="w-full bg-dark-charcoal border border-gray-700 rounded-lg px-4 py-2 text-white font-mono focus:border-neon-cyan focus:outline-none"
          />
        </div>
        
        <div>
          <label className="text-gray-400 text-sm mb-2 block">
            Priority Fee (SOL)
          </label>
          <input
            type="number"
            value={priorityFee}
            onChange={(e) => setPriorityFee(e.target.value)}
            placeholder={currentPriorityFee.toFixed(6)}
            min={0}
            step="0.000001"
            className="w-full bg-dark-charcoal border border-gray-700 rounded-lg px-4 py-2 text-white font-mono focus:border-neon-cyan focus:outline-none"
          />
        </div>
        
        <div className="bg-dark-charcoal rounded-lg p-3">
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-400">Total Cost</span>
            <span className="text-neon-cyan font-mono font-semibold">
              {((parseFloat(bidAmount) || 0) + (parseFloat(priorityFee) || currentPriorityFee)).toFixed(6)} SOL
            </span>
          </div>
          <div className="text-xs text-gray-500">
            Execution: &lt; 2 seconds
          </div>
        </div>
        
        <button
          onClick={handleSubmitBid}
          disabled={!bidAmount || parseFloat(bidAmount) < minimumBid || !address}
          className={`w-full py-3 rounded-lg font-semibold transition-all ${
            bidAmount && parseFloat(bidAmount) >= minimumBid && address
              ? 'bg-neon-gradient text-white hover:opacity-90'
              : 'bg-gray-700 text-gray-500 cursor-not-allowed'
          }`}
        >
          Submit Sealed Bid
        </button>
        
        {activeJITAuction.currentBids.length > 0 && (
          <div className="text-xs text-gray-400 text-center">
            {activeJITAuction.currentBids.length} bid(s) submitted
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default memo(JITAuctionPanel)

