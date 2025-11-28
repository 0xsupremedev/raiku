import { JITAuction, JITBid } from '@/stores/auctionStore'
import { validateJITBid } from '@/lib/security/auctionValidator'

export interface JITAuctionConfig {
  minimumBid: number
  currentPriorityFee: number
  auctionDuration?: number // milliseconds, default 2000
}

export function createJITAuction(config: JITAuctionConfig): Omit<JITAuction, 'auctionId' | 'createdAt'> {
  const minimumBid = Math.max(
    config.minimumBid,
    config.currentPriorityFee * 1.05 // 5% premium
  )
  
  return {
    status: 'open',
    minimumBid,
    currentBids: [],
    closesAt: Date.now() + (config.auctionDuration || 2000),
  }
}

export function processJITBid(
  auction: JITAuction,
  bid: JITBid,
  currentPriorityFee: number
): { valid: boolean; error?: string; updatedAuction?: JITAuction } {
  // Validate bid
  const validation = validateJITBid(bid, currentPriorityFee, auction.minimumBid)
  
  if (!validation.valid) {
    return {
      valid: false,
      error: validation.errors[0],
    }
  }
  
  // Check auction status
  if (auction.status !== 'open') {
    return {
      valid: false,
      error: 'Auction is not open',
    }
  }
  
  // Check if auction has closed
  if (Date.now() > auction.closesAt) {
    return {
      valid: false,
      error: 'Auction has closed',
    }
  }
  
  // Check minimum bid
  if (bid.amount < auction.minimumBid) {
    return {
      valid: false,
      error: `Bid must be at least ${auction.minimumBid.toFixed(6)} SOL`,
    }
  }
  
  // Add bid to auction
  const updatedAuction: JITAuction = {
    ...auction,
    currentBids: [...auction.currentBids, bid],
  }
  
  return {
    valid: true,
    updatedAuction,
  }
}

export function determineJITWinner(auction: JITAuction): JITBid | null {
  if (auction.status !== 'closed' || auction.currentBids.length === 0) {
    return null
  }
  
  // First-price sealed-bid: highest bid wins
  const winner = auction.currentBids.reduce((max, bid) =>
    bid.amount > max.amount ? bid : max
  )
  
  return winner
}

export function calculateJITMinimumBid(currentPriorityFee: number): number {
  return currentPriorityFee * 1.05 // 5% premium
}

