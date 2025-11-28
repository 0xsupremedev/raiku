import { AOTAuction, AOTBid } from '@/stores/auctionStore'
import { validateAOTBid } from '@/lib/security/auctionValidator'

export interface AOTAuctionConfig {
  slotNumber: number
  currentSlot: number
  minimumBid: number
  bidIncrement?: number // default 1% of minimum
  auctionDuration?: number // milliseconds, default 300000 (5 minutes)
  antiSnipingExtension?: number // seconds, default 30
}

export function createAOTAuction(config: AOTAuctionConfig): Omit<AOTAuction, 'auctionId' | 'createdAt'> {
  const bidIncrement = config.bidIncrement || config.minimumBid * 0.01
  
  return {
    slotNumber: config.slotNumber,
    status: 'open',
    currentHighestBid: 0,
    highestBidder: null,
    bidHistory: [],
    minimumBid: config.minimumBid,
    bidIncrement,
    closesAt: Date.now() + (config.auctionDuration || 300000),
    antiSnipingExtension: config.antiSnipingExtension || 30,
  }
}

export function processAOTBid(
  auction: AOTAuction,
  bid: AOTBid,
  currentSlot: number
): { valid: boolean; error?: string; updatedAuction?: AOTAuction } {
  // Validate bid
  const validation = validateAOTBid(bid, currentSlot, auction.minimumBid)
  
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
  
  // Calculate required bid
  const requiredBid = Math.max(
    auction.currentHighestBid + auction.bidIncrement,
    auction.minimumBid
  )
  
  if (bid.amount < requiredBid) {
    return {
      valid: false,
      error: `Bid must be at least ${requiredBid.toFixed(6)} SOL`,
    }
  }
  
  // Check anti-sniping: extend auction if bid in final seconds
  const timeRemaining = auction.closesAt - Date.now()
  const extensionMs = auction.antiSnipingExtension * 1000
  const newClosesAt = timeRemaining < extensionMs
    ? Date.now() + extensionMs
    : auction.closesAt
  
  // Update bid history
  const updatedBidHistory = auction.bidHistory.map(b => ({
    ...b,
    isWinning: false,
  }))
  
  const newBid: AOTBid = {
    ...bid,
    isWinning: true,
  }
  
  updatedBidHistory.push(newBid)
  
  const updatedAuction: AOTAuction = {
    ...auction,
    currentHighestBid: bid.amount,
    highestBidder: bid.account,
    bidHistory: updatedBidHistory,
    closesAt: newClosesAt,
  }
  
  return {
    valid: true,
    updatedAuction,
  }
}

export function determineAOTWinner(auction: AOTAuction): AOTBid | null {
  if (auction.status !== 'closed' || auction.bidHistory.length === 0) {
    return null
  }
  
  // English auction: highest bid wins
  const winner = auction.bidHistory.reduce((max, bid) =>
    bid.amount > max.amount ? bid : max
  )
  
  return winner
}

export function getAOTBidHistory(auction: AOTAuction): AOTBid[] {
  return [...auction.bidHistory].sort((a, b) => b.amount - a.amount)
}

