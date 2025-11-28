'use client'

import { memo } from 'react'
import { motion } from 'framer-motion'
import { AOTAuction } from '@/stores/auctionStore'
import { Clock, TrendingUp, Users } from 'lucide-react'

interface SlotAuctionCardProps {
  auction: AOTAuction
  timeRemaining: number
  onClick: () => void
}

function SlotAuctionCard({ auction, timeRemaining, onClick }: SlotAuctionCardProps) {
  const slotsAhead = auction.slotNumber - (Date.now() / 400) // Rough estimate
  const etaSeconds = (slotsAhead * 400) / 1000
  
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      onClick={onClick}
      className="glass rounded-xl p-4 cursor-pointer border-2 border-gray-700 hover:border-neon-purple/50 transition-all"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="font-mono text-white font-semibold">
          #{auction.slotNumber.toLocaleString()}
        </div>
        <div className="flex items-center space-x-1 text-neon-cyan text-sm">
          <Clock className="w-4 h-4" />
          <span>{Math.floor(timeRemaining / 1000)}s</span>
        </div>
      </div>
      
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-gray-400 text-sm">Current Bid</span>
          <span className="text-neon-cyan font-mono font-semibold">
            {auction.currentHighestBid.toFixed(6)} SOL
          </span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-gray-400 text-sm">ETA</span>
          <span className="text-white text-sm">
            {etaSeconds.toFixed(1)}s
          </span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-gray-400 text-sm">Bids</span>
          <div className="flex items-center space-x-1">
            <Users className="w-4 h-4 text-gray-400" />
            <span className="text-white text-sm">{auction.bidHistory.length}</span>
          </div>
        </div>
        
        {auction.highestBidder && (
          <div className="pt-2 border-t border-gray-700">
            <div className="flex items-center space-x-1 text-xs text-gray-400">
              <TrendingUp className="w-3 h-3" />
              <span>Leading: {auction.highestBidder.slice(0, 4)}...{auction.highestBidder.slice(-4)}</span>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default memo(SlotAuctionCard)

