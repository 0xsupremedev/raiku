'use client'

import { memo, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAuctionStore } from '@/stores/auctionStore'
import { useSlotTimelineStore } from '@/stores/slotTimelineStore'
import { useSecurityStore } from '@/stores/securityStore'
import { useWalletStore } from '@/stores/walletStore'
import { validateAOTBid } from '@/lib/security/auctionValidator'
import { Calendar, Clock, TrendingUp } from 'lucide-react'
import { fadeInUp, transition } from '@/lib/animations'

function AOTAuctionPanel() {
  const { aotAuctions, upcomingSlots, submitAOTBid, createAOTAuction } = useAuctionStore()
  const { latestSlot } = useSlotTimelineStore()
  const { address } = useWalletStore()
  const { setPendingTransaction } = useSecurityStore()
  
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null)
  const [bidAmount, setBidAmount] = useState('')
  const [timeRemaining, setTimeRemaining] = useState<Record<string, number>>({})
  
  // Update time remaining for all auctions
  useEffect(() => {
    const interval = setInterval(() => {
      const times: Record<string, number> = {}
      aotAuctions.forEach((auction) => {
        if (auction.status === 'open') {
          times[auction.auctionId] = Math.max(0, auction.closesAt - Date.now())
        }
      })
      setTimeRemaining(times)
    }, 100)
    
    return () => clearInterval(interval)
  }, [aotAuctions])
  
  // Get auction for selected slot
  const selectedAuction = selectedSlot
    ? aotAuctions.find(a => a.slotNumber === selectedSlot && a.status === 'open')
    : null
  
  const handleCreateAuction = (slotNumber: number) => {
    if (slotNumber <= latestSlot + 35) {
      alert('AOT slots must be at least 35 slots ahead')
      return
    }
    
    const minimumBid = 0.0040
    createAOTAuction(slotNumber, minimumBid)
    setSelectedSlot(slotNumber)
  }
  
  const handleSubmitBid = () => {
    if (!selectedAuction || !address || !selectedSlot) return
    
    const bid = {
      bidId: `bid-${Date.now()}`,
      amount: parseFloat(bidAmount),
      account: address,
      timestamp: Date.now(),
      isWinning: false,
    }
    
    // Validate bid
    const validation = validateAOTBid(bid, latestSlot, selectedAuction.minimumBid)
    if (!validation.valid) {
      alert(validation.errors[0])
      return
    }
    
    // Check minimum bid requirement
    const requiredBid = Math.max(
      selectedAuction.currentHighestBid + selectedAuction.bidIncrement,
      selectedAuction.minimumBid
    )
    
    if (bid.amount < requiredBid) {
      alert(`Bid must be at least ${requiredBid.toFixed(6)} SOL`)
      return
    }
    
    // Show transaction preview
    setPendingTransaction({
      type: 'AOT',
      slotNumber: selectedSlot,
      fee: bid.amount,
      preview: `AOT bid: ${bid.amount} SOL for slot #${selectedSlot}`,
    })
    
    // Submit bid
    submitAOTBid(selectedAuction.auctionId, bid)
    
    // Reset form
    setBidAmount('')
  }
  
  // Generate upcoming slots (next 10 slots, 35+ ahead)
  const availableSlots = Array.from({ length: 10 }, (_, i) => latestSlot + 35 + i)
  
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
        <h3 className="text-lg font-semibold text-white">AOT Auction</h3>
      </div>
      
      <div className="space-y-4">
        {/* Slot Selection */}
        <div>
          <label className="text-gray-400 text-sm mb-2 block">Select Future Slot</label>
          <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto">
            {availableSlots.map((slot) => {
              const auction = aotAuctions.find(a => a.slotNumber === slot)
              const isSelected = selectedSlot === slot
              
              return (
                <button
                  key={slot}
                  onClick={() => {
                    if (auction) {
                      setSelectedSlot(slot)
                    } else {
                      handleCreateAuction(slot)
                    }
                  }}
                  className={`p-3 rounded-lg border-2 text-left transition-all ${
                    isSelected
                      ? 'border-neon-purple bg-neon-purple/20'
                      : 'border-gray-700 bg-dark-charcoal hover:border-neon-purple/50'
                  }`}
                >
                  <div className="font-mono text-white font-semibold">#{slot.toLocaleString()}</div>
                  {auction ? (
                    <div className="text-xs text-gray-400 mt-1">
                      Current: {auction.currentHighestBid.toFixed(6)} SOL
                    </div>
                  ) : (
                    <div className="text-xs text-neon-cyan mt-1">Available</div>
                  )}
                </button>
              )
            })}
          </div>
        </div>
        
        {/* Auction Details */}
        {selectedAuction && (
          <div className="bg-dark-charcoal rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Slot</span>
              <span className="text-white font-mono">#{selectedAuction.slotNumber.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Current Highest Bid</span>
              <span className="text-neon-cyan font-mono font-semibold">
                {selectedAuction.currentHighestBid.toFixed(6)} SOL
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Minimum Bid</span>
              <span className="text-white font-mono">
                {Math.max(
                  selectedAuction.currentHighestBid + selectedAuction.bidIncrement,
                  selectedAuction.minimumBid
                ).toFixed(6)} SOL
              </span>
            </div>
            {timeRemaining[selectedAuction.auctionId] !== undefined && (
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Time Remaining</span>
                <div className="flex items-center space-x-2 text-neon-cyan">
                  <Clock className="w-4 h-4" />
                  <span className="font-mono text-sm">
                    {Math.floor(timeRemaining[selectedAuction.auctionId] / 1000)}s
                  </span>
                </div>
              </div>
            )}
            {selectedAuction.bidHistory.length > 0 && (
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Total Bids</span>
                <span className="text-white">{selectedAuction.bidHistory.length}</span>
              </div>
            )}
          </div>
        )}
        
        {/* Bid Input */}
        {selectedAuction && (
          <>
            <div>
              <label className="text-gray-400 text-sm mb-2 block">Your Bid (SOL)</label>
              <input
                type="number"
                value={bidAmount}
                onChange={(e) => setBidAmount(e.target.value)}
                placeholder={Math.max(
                  selectedAuction.currentHighestBid + selectedAuction.bidIncrement,
                  selectedAuction.minimumBid
                ).toFixed(6)}
                min={Math.max(
                  selectedAuction.currentHighestBid + selectedAuction.bidIncrement,
                  selectedAuction.minimumBid
                )}
                step="0.000001"
                className="w-full bg-dark-charcoal border border-gray-700 rounded-lg px-4 py-2 text-white font-mono focus:border-neon-purple focus:outline-none"
              />
            </div>
            
            <button
              onClick={handleSubmitBid}
              disabled={!bidAmount || !address || parseFloat(bidAmount) < Math.max(
                selectedAuction.currentHighestBid + selectedAuction.bidIncrement,
                selectedAuction.minimumBid
              )}
              className={`w-full py-3 rounded-lg font-semibold transition-all ${
                bidAmount && address && parseFloat(bidAmount) >= Math.max(
                  selectedAuction.currentHighestBid + selectedAuction.bidIncrement,
                  selectedAuction.minimumBid
                )
                  ? 'bg-neon-purple text-white hover:opacity-90'
                  : 'bg-gray-700 text-gray-500 cursor-not-allowed'
              }`}
            >
              Place Bid
            </button>
          </>
        )}
      </div>
    </motion.div>
  )
}

export default memo(AOTAuctionPanel)

