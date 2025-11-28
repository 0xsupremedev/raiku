import { useMarketStore } from '@/stores/marketStore'
import { useSlotTimelineStore } from '@/stores/slotTimelineStore'
import { generatePriceUpdate, generatePriceHistory } from '@/lib/mockData/priceGenerator'
import { generateOrderbook, updateOrderbook } from '@/lib/mockData/orderbookGenerator'
import { generateSlotTimeline, updateSlotTimeline } from '@/lib/mockData/slotTimelineGenerator'
import {
  generateCongestionForecast,
  generateMEVRisk,
  generateLiquidity,
  updateAnalytics,
} from '@/lib/mockData/analyticsGenerator'

class MockRealtimeService {
  private intervals: NodeJS.Timeout[] = []
  private isRunning = false

  start() {
    if (this.isRunning) return
    
    this.isRunning = true
    
    // Initialize stores with initial data
    this.initializeStores()
    
    // Price updates: every 200-400ms (randomized)
    this.intervals.push(
      setInterval(() => {
        const state = useMarketStore.getState()
        const update = generatePriceUpdate(state.currentPrice)
        
        useMarketStore.getState().updatePrice(update.price, update.volume)
        useMarketStore.getState().addPriceToHistory({
          timestamp: Date.now(),
          price: update.price,
          volume: update.volume,
        })
      }, 200 + Math.random() * 200)
    )
    
    // Orderbook updates: every 100-300ms
    this.intervals.push(
      setInterval(() => {
        const state = useMarketStore.getState()
        const currentOrderbook = state.orderbook
        
        if (currentOrderbook.bids.length === 0) {
          // Initialize orderbook
          const newOrderbook = generateOrderbook(state.currentPrice)
          useMarketStore.getState().updateOrderbook(newOrderbook)
        } else {
          // Update existing orderbook
          const updatedOrderbook = updateOrderbook(currentOrderbook, state.currentPrice)
          useMarketStore.getState().updateOrderbook(updatedOrderbook)
        }
      }, 100 + Math.random() * 200)
    )
    
    // Market depth updates: every 200-500ms
    this.intervals.push(
      setInterval(() => {
        const state = useMarketStore.getState()
        const depth: Array<{ price: number; demand: number; supply: number }> = []
        
        for (let i = 0; i < 20; i++) {
          const price = 0.0040 + i * 0.0001
          const demand = Math.random() * 100
          const supply = Math.random() * 80
          depth.push({ price, demand, supply })
        }
        
        useMarketStore.getState().updateDepth(depth)
      }, 200 + Math.random() * 300)
    )
    
    // Slot timeline updates: every 1 second
    this.intervals.push(
      setInterval(() => {
        const state = useSlotTimelineStore.getState()
        
        if (state.slots.length === 0) {
          // Initialize slots
          const newSlots = generateSlotTimeline(state.latestSlot, 5)
          useSlotTimelineStore.getState().updateSlots(newSlots)
        } else {
          // Update existing slots
          const updatedSlots = updateSlotTimeline(state.slots)
          useSlotTimelineStore.getState().updateSlots(updatedSlots)
        }
        
        // Update latest slot number (incrementing)
        const newSlot = state.latestSlot + 1
        useSlotTimelineStore.getState().updateLatestSlot(newSlot)
        useSlotTimelineStore.getState().updateAvailableSlots(newSlot)
      }, 1000)
    )
    
    // Analytics updates: every 3 seconds
    this.intervals.push(
      setInterval(() => {
        const state = useMarketStore.getState()
        const currentAnalytics = state.analytics
        
        if (currentAnalytics.congestion.length === 0) {
          // Initialize analytics
          const congestion = generateCongestionForecast()
          const mevRisk = generateMEVRisk()
          const liquidity = generateLiquidity()
          
          useMarketStore.getState().updateAnalytics({
            congestion,
            mevRisk,
            liquidity,
          })
        } else {
          // Update existing analytics
          const updated = updateAnalytics(
            currentAnalytics.congestion,
            currentAnalytics.mevRisk,
            currentAnalytics.liquidity
          )
          
          useMarketStore.getState().updateAnalytics(updated)
        }
      }, 3000)
    )
  }

  stop() {
    this.intervals.forEach((interval) => clearInterval(interval))
    this.intervals = []
    this.isRunning = false
  }

  private initializeStores() {
    // Initialize price history
    const priceHistory = generatePriceHistory(30, 0.0045)
    const state = useMarketStore.getState()
    
    // Set initial price
    if (priceHistory.length > 0) {
      const latest = priceHistory[priceHistory.length - 1]
      state.updatePrice(latest.price, latest.volume)
    }
    
    // Add all history
    priceHistory.forEach((data) => {
      state.addPriceToHistory(data)
    })
    
    // Initialize orderbook
    const orderbook = generateOrderbook(state.currentPrice)
    state.updateOrderbook(orderbook)
    
    // Initialize slot timeline
    const slots = generateSlotTimeline(120950, 5)
    useSlotTimelineStore.getState().updateSlots(slots)
    
    // Initialize analytics
    const congestion = generateCongestionForecast()
    const mevRisk = generateMEVRisk()
    const liquidity = generateLiquidity()
    state.updateAnalytics({ congestion, mevRisk, liquidity })
  }
}

// Singleton instance
let serviceInstance: MockRealtimeService | null = null

export function getMockRealtimeService(): MockRealtimeService {
  if (!serviceInstance) {
    serviceInstance = new MockRealtimeService()
  }
  return serviceInstance
}

