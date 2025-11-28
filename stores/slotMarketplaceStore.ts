import { create } from 'zustand'

export interface SlotListing {
  slotNumber: number
  type: 'JIT' | 'AOT'
  price: number
  available: boolean
  reservedBy?: string
  reservedAt?: number
  eta: number // seconds until slot
}

export interface MarketplaceStats {
  totalAvailable: number
  jitAvailable: number
  aotAvailable: number
  averagePrice: number
  jitAveragePrice: number
  aotAveragePrice: number
  capacityAllocation: {
    jit: number // percentage
    aot: number // percentage
  }
}

interface SlotMarketplaceState {
  listings: SlotListing[]
  stats: MarketplaceStats
  upcomingSlots: SlotListing[]
  
  // Actions
  updateListings: (listings: SlotListing[]) => void
  reserveSlot: (slotNumber: number, account: string) => void
  releaseSlot: (slotNumber: number) => void
  updateStats: (stats: MarketplaceStats) => void
  getSlotPrice: (slotNumber: number, type: 'JIT' | 'AOT') => number
  getAvailableSlots: (type?: 'JIT' | 'AOT', limit?: number) => SlotListing[]
}

export const useSlotMarketplaceStore = create<SlotMarketplaceState>((set, get) => ({
  listings: [],
  stats: {
    totalAvailable: 0,
    jitAvailable: 0,
    aotAvailable: 0,
    averagePrice: 0,
    jitAveragePrice: 0,
    aotAveragePrice: 0,
    capacityAllocation: {
      jit: 50,
      aot: 50,
    },
  },
  upcomingSlots: [],
  
  updateListings: (listings) => {
    const upcoming = listings
      .filter(l => l.available && l.type === 'AOT')
      .sort((a, b) => a.eta - b.eta)
      .slice(0, 20)
    
    set({ listings, upcomingSlots: upcoming })
  },
  
  reserveSlot: (slotNumber, account) => {
    set((state) => ({
      listings: state.listings.map(l =>
        l.slotNumber === slotNumber
          ? { ...l, available: false, reservedBy: account, reservedAt: Date.now() }
          : l
      ),
    }))
  },
  
  releaseSlot: (slotNumber) => {
    set((state) => ({
      listings: state.listings.map(l =>
        l.slotNumber === slotNumber
          ? { ...l, available: true, reservedBy: undefined, reservedAt: undefined }
          : l
      ),
    }))
  },
  
  updateStats: (stats) => set({ stats }),
  
  getSlotPrice: (slotNumber, type) => {
    const listing = get().listings.find(
      l => l.slotNumber === slotNumber && l.type === type
    )
    return listing?.price || 0
  },
  
  getAvailableSlots: (type, limit = 10) => {
    let slots = get().listings.filter(l => l.available)
    
    if (type) {
      slots = slots.filter(l => l.type === type)
    }
    
    return slots.slice(0, limit)
  },
}))

