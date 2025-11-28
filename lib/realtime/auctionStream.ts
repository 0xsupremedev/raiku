import { HAS_RAIKU_FEEDS } from '@/lib/config/realtime'
import { useAuctionStore } from '@/stores/auctionStore'
import { getRaikuClient } from '@/lib/api/raikuClient'

class AuctionStream {
  private isRunning = false
  private client = getRaikuClient()
  
  start() {
    if (this.isRunning) return

    if (!HAS_RAIKU_FEEDS) {
      console.info('[AuctionStream] Raiku feeds not configured; skipping live auction stream.')
      return
    }
    
    this.isRunning = true
    
    // Connect WebSocket
    this.client.connect()
    
    // Listen for auction updates
    this.client.on('auction', (data: unknown) => {
      const auction = data as {
        auctionId: string
        type: 'JIT' | 'AOT'
        slotNumber?: number
        status: string
        minimumBid: number
        currentBid?: number
        closesAt: number
      }
      
      // Update auction store
      if (auction.type === 'JIT') {
        // Update JIT auction
        const state = useAuctionStore.getState()
        const existing = state.jitAuctions.find(a => a.auctionId === auction.auctionId)
        if (existing) {
          useAuctionStore.setState((s) => ({
            jitAuctions: s.jitAuctions.map(a =>
              a.auctionId === auction.auctionId
                ? { ...a, status: auction.status as any, minimumBid: auction.minimumBid }
                : a
            ),
          }))
        }
      } else if (auction.type === 'AOT') {
        // Update AOT auction
        const state = useAuctionStore.getState()
        const existing = state.aotAuctions.find(a => a.auctionId === auction.auctionId)
        if (existing && auction.slotNumber) {
          useAuctionStore.setState((s) => ({
            aotAuctions: s.aotAuctions.map(a =>
              a.auctionId === auction.auctionId
                ? {
                    ...a,
                    status: auction.status as any,
                    currentHighestBid: auction.currentBid || 0,
                    minimumBid: auction.minimumBid,
                  }
                : a
            ),
          }))
        }
      }
    })
    
    // Listen for bid updates
    this.client.on('bid', (data: unknown) => {
      const bid = data as {
        bidId: string
        auctionId: string
        amount: number
        account: string
        timestamp: number
      }
      
      // Update bid in appropriate auction
      const state = useAuctionStore.getState()
      const jitAuction = state.jitAuctions.find(a => a.auctionId === bid.auctionId)
      const aotAuction = state.aotAuctions.find(a => a.auctionId === bid.auctionId)
      
      if (jitAuction) {
        useAuctionStore.getState().submitJITBid(bid.auctionId, {
          bidId: bid.bidId,
          amount: bid.amount,
          priorityFee: bid.amount,
          account: bid.account,
          timestamp: bid.timestamp,
        })
      } else if (aotAuction) {
        useAuctionStore.getState().submitAOTBid(bid.auctionId, {
          bidId: bid.bidId,
          amount: bid.amount,
          account: bid.account,
          timestamp: bid.timestamp,
          isWinning: false,
        })
      }
    })
  }
  
  stop() {
    this.isRunning = false
    this.client.disconnect()
  }
}

// Singleton instance
let streamInstance: AuctionStream | null = null

export function getAuctionStream(): AuctionStream {
  if (!streamInstance) {
    streamInstance = new AuctionStream()
  }
  return streamInstance
}

