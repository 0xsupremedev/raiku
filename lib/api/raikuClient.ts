import { RAIKU_API_URL, RAIKU_WS_URL } from '@/lib/config/realtime'
import { RaikuSlot, RaikuAuction, RaikuBid, RaikuReservation, RaikuWebSocketMessage } from './raikuTypes'

class RaikuClient {
  private ws: WebSocket | null = null
  private wsUrl: string
  private apiUrl: string
  private reconnectAttempts = 0
  private maxReconnectAttempts = 5
  private listeners: Map<string, Set<(data: unknown) => void>> = new Map()
  private isConnected = false
  
  constructor() {
    this.wsUrl = RAIKU_WS_URL || 'wss://api.raiku.dev/ws'
    this.apiUrl = RAIKU_API_URL
  }
  
  // WebSocket connection
  connect() {
    if (!this.wsUrl) {
      console.warn('RaikuClient: WebSocket URL not configured. Skipping connection.')
      return
    }

    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      return
    }
    
    try {
      this.ws = new WebSocket(this.wsUrl)
      
      this.ws.onopen = () => {
        this.isConnected = true
        this.reconnectAttempts = 0
        this.emit('connected', {})
        console.log('Raiku WebSocket connected')
      }
      
      this.ws.onmessage = (event) => {
        try {
          const message: RaikuWebSocketMessage = JSON.parse(event.data)
          this.handleMessage(message)
        } catch (error) {
          console.error('Failed to parse WebSocket message:', error)
        }
      }
      
      this.ws.onerror = (error) => {
        console.error('Raiku WebSocket error:', error)
        this.emit('error', { error })
      }
      
      this.ws.onclose = () => {
        this.isConnected = false
        this.emit('disconnected', {})
        this.attemptReconnect()
      }
    } catch (error) {
      console.error('Failed to connect to Raiku WebSocket:', error)
      this.attemptReconnect()
    }
  }
  
  disconnect() {
    if (this.ws) {
      this.ws.close()
      this.ws = null
    }
    this.isConnected = false
  }
  
  private attemptReconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++
      const delay = Math.min(1000 * Math.pow(2, this.reconnectAttempts), 30000)
      setTimeout(() => this.connect(), delay)
    }
  }
  
  private handleMessage(message: RaikuWebSocketMessage) {
    this.emit(message.type, message.data)
  }
  
  // Event listeners
  on(event: string, callback: (data: unknown) => void) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set())
    }
    this.listeners.get(event)!.add(callback)
  }
  
  off(event: string, callback: (data: unknown) => void) {
    const listeners = this.listeners.get(event)
    if (listeners) {
      listeners.delete(callback)
    }
  }
  
  private emit(event: string, data: unknown) {
    const listeners = this.listeners.get(event)
    if (listeners) {
      listeners.forEach(callback => callback(data))
    }
  }
  
  // REST API methods
  async getAvailableSlots(limit: number = 10): Promise<RaikuSlot[]> {
    try {
      const response = await fetch(`${this.apiUrl}/api/v1/slots/available?limit=${limit}`)
      if (!response.ok) throw new Error('Failed to fetch slots')
      const data = await response.json()
      return data.slots || []
    } catch (error) {
      console.error('Failed to fetch available slots:', error)
      return []
    }
  }
  
  async submitJIT(bid: { amount: number; priorityFee: number; transaction: unknown }): Promise<RaikuBid> {
    try {
      const response = await fetch(`${this.apiUrl}/api/v1/auctions/jit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bid),
      })
      if (!response.ok) throw new Error('Failed to submit JIT bid')
      return await response.json()
    } catch (error) {
      console.error('Failed to submit JIT bid:', error)
      throw error
    }
  }
  
  async reserveAOTSlot(bid: { slotNumber: number; bid: number; transaction: unknown }): Promise<RaikuReservation> {
    try {
      const response = await fetch(`${this.apiUrl}/api/v1/auctions/aot`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bid),
      })
      if (!response.ok) throw new Error('Failed to reserve AOT slot')
      return await response.json()
    } catch (error) {
      console.error('Failed to reserve AOT slot:', error)
      throw error
    }
  }
  
  async getAuction(auctionId: string): Promise<RaikuAuction | null> {
    try {
      const response = await fetch(`${this.apiUrl}/api/v1/auctions/${auctionId}`)
      if (!response.ok) return null
      return await response.json()
    } catch (error) {
      console.error('Failed to fetch auction:', error)
      return null
    }
  }
  
  async getReservation(reservationId: string): Promise<RaikuReservation | null> {
    try {
      const response = await fetch(`${this.apiUrl}/api/v1/reservations/${reservationId}`)
      if (!response.ok) return null
      return await response.json()
    } catch (error) {
      console.error('Failed to fetch reservation:', error)
      return null
    }
  }
}

// Singleton instance
let clientInstance: RaikuClient | null = null

export function getRaikuClient(): RaikuClient {
  if (!clientInstance) {
    clientInstance = new RaikuClient()
  }
  return clientInstance
}

