import { create } from 'zustand'

export interface JITAuction {
  auctionId: string
  status: 'open' | 'closed' | 'executed'
  minimumBid: number
  currentBids: JITBid[]
  createdAt: number
  closesAt: number
}

export interface JITBid {
  bidId: string
  amount: number
  priorityFee: number
  account: string
  timestamp: number
  encrypted?: boolean
}

export interface AOTAuction {
  auctionId: string
  slotNumber: number
  status: 'open' | 'closed' | 'reserved'
  currentHighestBid: number
  highestBidder: string | null
  bidHistory: AOTBid[]
  minimumBid: number
  bidIncrement: number
  createdAt: number
  closesAt: number
  antiSnipingExtension: number // seconds
}

export interface AOTBid {
  bidId: string
  amount: number
  account: string
  timestamp: number
  isWinning: boolean
}

interface AuctionState {
  // JIT Auctions
  jitAuctions: JITAuction[]
  activeJITAuction: JITAuction | null
  
  // AOT Auctions
  aotAuctions: AOTAuction[]
  upcomingSlots: Array<{
    slotNumber: number
    eta: number
    currentBid: number
    auctionId: string
  }>
  
  // User bids
  userBids: {
    jit: JITBid[]
    aot: AOTBid[]
  }
  
  // Actions
  createJITAuction: (minimumBid: number) => JITAuction
  submitJITBid: (auctionId: string, bid: JITBid) => void
  closeJITAuction: (auctionId: string) => void
  
  createAOTAuction: (slotNumber: number, minimumBid: number) => AOTAuction
  submitAOTBid: (auctionId: string, bid: AOTBid) => void
  closeAOTAuction: (auctionId: string) => void
  
  updateUpcomingSlots: (slots: AuctionState['upcomingSlots']) => void
}

export const useAuctionStore = create<AuctionState>((set, get) => ({
  jitAuctions: [],
  activeJITAuction: null,
  aotAuctions: [],
  upcomingSlots: [],
  userBids: {
    jit: [],
    aot: [],
  },
  
  createJITAuction: (minimumBid) => {
    const auction: JITAuction = {
      auctionId: `jit-${Date.now()}`,
      status: 'open',
      minimumBid,
      currentBids: [],
      createdAt: Date.now(),
      closesAt: Date.now() + 2000, // 2 seconds for JIT
    }
    
    set((state) => ({
      jitAuctions: [...state.jitAuctions, auction],
      activeJITAuction: auction,
    }))
    
    return auction
  },
  
  submitJITBid: (auctionId, bid) => {
    set((state) => {
      const auction = state.jitAuctions.find(a => a.auctionId === auctionId)
      if (!auction || auction.status !== 'open') return state
      
      const updatedAuction = {
        ...auction,
        currentBids: [...auction.currentBids, bid],
      }
      
      return {
        jitAuctions: state.jitAuctions.map(a => 
          a.auctionId === auctionId ? updatedAuction : a
        ),
        activeJITAuction: state.activeJITAuction?.auctionId === auctionId 
          ? updatedAuction 
          : state.activeJITAuction,
        userBids: {
          ...state.userBids,
          jit: [...state.userBids.jit, bid],
        },
      }
    })
  },
  
  closeJITAuction: (auctionId) => {
    set((state) => ({
      jitAuctions: state.jitAuctions.map(a =>
        a.auctionId === auctionId ? { ...a, status: 'closed' } : a
      ),
      activeJITAuction: state.activeJITAuction?.auctionId === auctionId
        ? null
        : state.activeJITAuction,
    }))
  },
  
  createAOTAuction: (slotNumber, minimumBid) => {
    const auction: AOTAuction = {
      auctionId: `aot-${slotNumber}-${Date.now()}`,
      slotNumber,
      status: 'open',
      currentHighestBid: 0,
      highestBidder: null,
      bidHistory: [],
      minimumBid,
      bidIncrement: minimumBid * 0.01, // 1% increment
      createdAt: Date.now(),
      closesAt: Date.now() + 300000, // 5 minutes
      antiSnipingExtension: 30, // 30 seconds
    }
    
    set((state) => ({
      aotAuctions: [...state.aotAuctions, auction],
    }))
    
    return auction
  },
  
  submitAOTBid: (auctionId, bid) => {
    set((state) => {
      const auction = state.aotAuctions.find(a => a.auctionId === auctionId)
      if (!auction || auction.status !== 'open') return state
      
      // Check if bid is high enough
      const requiredBid = auction.currentHighestBid + auction.bidIncrement
      if (bid.amount < requiredBid && bid.amount < auction.minimumBid) {
        return state
      }
      
      // Extend auction if bid in final seconds (anti-sniping)
      const timeRemaining = auction.closesAt - Date.now()
      const newClosesAt = timeRemaining < auction.antiSnipingExtension * 1000
        ? Date.now() + auction.antiSnipingExtension * 1000
        : auction.closesAt
      
      const updatedBidHistory = [...auction.bidHistory, bid].map(b => ({
        ...b,
        isWinning: false,
      }))
      
      // Mark highest bid as winning
      const highestBid = updatedBidHistory.reduce((max, b) => 
        b.amount > max.amount ? b : max, bid
      )
      highestBid.isWinning = true
      
      const updatedAuction: AOTAuction = {
        ...auction,
        currentHighestBid: bid.amount,
        highestBidder: bid.account,
        bidHistory: updatedBidHistory,
        closesAt: newClosesAt,
      }
      
      return {
        aotAuctions: state.aotAuctions.map(a =>
          a.auctionId === auctionId ? updatedAuction : a
        ),
        userBids: {
          ...state.userBids,
          aot: [...state.userBids.aot, bid],
        },
      }
    })
  },
  
  closeAOTAuction: (auctionId) => {
    set((state) => ({
      aotAuctions: state.aotAuctions.map(a =>
        a.auctionId === auctionId ? { ...a, status: 'closed' } : a
      ),
    }))
  },
  
  updateUpcomingSlots: (slots) => set({ upcomingSlots: slots }),
}))

