'use client'

import { memo } from 'react'
import { AOTBid } from '@/stores/auctionStore'
import { TrendingUp, CheckCircle } from 'lucide-react'

interface BidHistoryProps {
  bids: AOTBid[]
  compact?: boolean
}

function BidHistory({ bids, compact = false }: BidHistoryProps) {
  if (bids.length === 0) {
    return (
      <div className="text-center text-gray-400 py-4">
        No bids yet
      </div>
    )
  }
  
  // Sort by amount (highest first)
  const sortedBids = [...bids].sort((a, b) => b.amount - a.amount)
  
  if (compact) {
    return (
      <div className="space-y-2">
        {sortedBids.slice(0, 5).map((bid) => (
          <div
            key={bid.bidId}
            className="flex items-center justify-between text-sm"
          >
            <div className="flex items-center space-x-2">
              {bid.isWinning && (
                <CheckCircle className="w-4 h-4 text-trading-green" />
              )}
              <span className="text-gray-400 font-mono">
                {bid.account.slice(0, 4)}...{bid.account.slice(-4)}
              </span>
            </div>
            <span className="text-neon-cyan font-mono font-semibold">
              {bid.amount.toFixed(6)} SOL
            </span>
          </div>
        ))}
        {bids.length > 5 && (
          <div className="text-xs text-gray-500 text-center">
            +{bids.length - 5} more bids
          </div>
        )}
      </div>
    )
  }
  
  return (
    <div className="space-y-3">
      <h4 className="text-white font-semibold mb-3">Bid History</h4>
      {sortedBids.map((bid, idx) => (
        <div
          key={bid.bidId}
          className={`flex items-center justify-between p-3 rounded-lg ${
            bid.isWinning
              ? 'bg-trading-green/10 border border-trading-green/50'
              : 'bg-dark-charcoal'
          }`}
        >
          <div className="flex items-center space-x-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              idx === 0 ? 'bg-neon-cyan/20 text-neon-cyan' : 'bg-gray-700 text-gray-400'
            }`}>
              {idx + 1}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-white font-mono text-sm">
                  {bid.account.slice(0, 8)}...{bid.account.slice(-8)}
                </span>
                {bid.isWinning && (
                  <CheckCircle className="w-4 h-4 text-trading-green" />
                )}
              </div>
              <div className="text-xs text-gray-400">
                {new Date(bid.timestamp).toLocaleTimeString()}
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-4 h-4 text-neon-cyan" />
            <span className="text-neon-cyan font-mono font-semibold">
              {bid.amount.toFixed(6)} SOL
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}

export default memo(BidHistory)

