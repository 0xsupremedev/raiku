import { create } from 'zustand'

export interface PriceData {
  timestamp: number
  price: number
  volume: number
}

export interface Order {
  price: string
  depth: string
  slotNumber: string
}

export interface OrderBook {
  bids: Order[]
  asks: Order[]
  spread: number
}

export interface MarketDepth {
  price: number
  demand: number
  supply: number
}

export interface Analytics {
  congestion: { time: string; load: number }[]
  mevRisk: number
  liquidity: { price: string; amount: number }[]
}

interface MarketState {
  // Price data
  currentPrice: number
  priceHistory: PriceData[]
  priceChange: number
  priceChangePercent: number
  volume: number
  
  // Orderbook
  orderbook: OrderBook
  
  // Market depth
  depth: MarketDepth[]
  
  // Analytics
  analytics: Analytics
  
  // Actions
  updatePrice: (price: number, volume: number) => void
  updateOrderbook: (orderbook: OrderBook) => void
  updateDepth: (depth: MarketDepth[]) => void
  updateAnalytics: (analytics: Analytics) => void
  addPriceToHistory: (data: PriceData) => void
}

export const useMarketStore = create<MarketState>((set) => ({
  // Initial state
  currentPrice: 0.0045,
  priceHistory: [],
  priceChange: 0,
  priceChangePercent: 0,
  volume: 1300000,
  orderbook: {
    bids: [],
    asks: [],
    spread: 0.1,
  },
  depth: [],
  analytics: {
    congestion: [],
    mevRisk: 65,
    liquidity: [],
  },
  
  // Actions
  updatePrice: (price, volume) => set((state) => {
    const priceChange = price - state.currentPrice
    const priceChangePercent = (priceChange / state.currentPrice) * 100
    return {
      currentPrice: price,
      volume,
      priceChange,
      priceChangePercent,
    }
  }),
  
  updateOrderbook: (orderbook) => set({ orderbook }),
  
  updateDepth: (depth) => set({ depth }),
  
  updateAnalytics: (analytics) => set({ analytics }),
  
  addPriceToHistory: (data) => set((state) => ({
    priceHistory: [...state.priceHistory.slice(-29), data],
  })),
}))

