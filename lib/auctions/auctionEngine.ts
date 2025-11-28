import { useAuctionStore, JITAuction, AOTAuction } from '@/stores/auctionStore'
import { createJITAuction, processJITBid, determineJITWinner } from './jitAuction'
import { createAOTAuction, processAOTBid, determineAOTWinner } from './aotAuction'

class AuctionEngine {
  private jitInterval: NodeJS.Timeout | null = null
  private aotInterval: NodeJS.Timeout | null = null
  
  start() {
    // Process JIT auctions every 500ms
    this.jitInterval = setInterval(() => {
      this.processJITAuctions()
    }, 500)
    
    // Process AOT auctions every 1 second
    this.aotInterval = setInterval(() => {
      this.processAOTAuctions()
    }, 1000)
  }
  
  stop() {
    if (this.jitInterval) {
      clearInterval(this.jitInterval)
      this.jitInterval = null
    }
    if (this.aotInterval) {
      clearInterval(this.aotInterval)
      this.aotInterval = null
    }
  }
  
  getState() {
    return useAuctionStore.getState()
  }
  
  private processJITAuctions() {
    const state = useAuctionStore.getState()
    const now = Date.now()
    
    state.jitAuctions.forEach((auction) => {
      if (auction.status === 'open' && now >= auction.closesAt) {
        // Close auction and determine winner
        const winner = determineJITWinner(auction)
        if (winner) {
          // Mark as executed
          useAuctionStore.setState((s) => ({
            jitAuctions: s.jitAuctions.map(a =>
              a.auctionId === auction.auctionId
                ? { ...a, status: 'executed' }
                : a
            ),
          }))
        } else {
          // No winner, just close
          state.closeJITAuction(auction.auctionId)
        }
      }
    })
  }
  
  private processAOTAuctions() {
    const state = useAuctionStore.getState()
    const now = Date.now()
    
    state.aotAuctions.forEach((auction) => {
      if (auction.status === 'open' && now >= auction.closesAt) {
        // Close auction and determine winner
        const winner = determineAOTWinner(auction)
        if (winner) {
          // Mark as reserved
          useAuctionStore.setState((s) => ({
            aotAuctions: s.aotAuctions.map(a =>
              a.auctionId === auction.auctionId
                ? { ...a, status: 'reserved' }
                : a
            ),
          }))
        } else {
          // No winner, just close
          state.closeAOTAuction(auction.auctionId)
        }
      }
    })
  }
  
  createJITAuction(minimumBid: number, currentPriorityFee: number): JITAuction {
    const config = {
      minimumBid,
      currentPriorityFee,
    }
    
    const auctionData = createJITAuction(config)
    return useAuctionStore.getState().createJITAuction(auctionData.minimumBid)
  }
  
  createAOTAuction(
    slotNumber: number,
    currentSlot: number,
    minimumBid: number
  ): AOTAuction {
    const config = {
      slotNumber,
      currentSlot,
      minimumBid,
    }
    
    const auctionData = createAOTAuction(config)
    return useAuctionStore.getState().createAOTAuction(
      slotNumber,
      auctionData.minimumBid
    )
  }
}

// Singleton instance
let engineInstance: AuctionEngine | null = null

export function getAuctionEngine(): AuctionEngine {
  if (!engineInstance) {
    engineInstance = new AuctionEngine()
  }
  return engineInstance
}

