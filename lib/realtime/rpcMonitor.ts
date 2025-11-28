import { Connection } from '@solana/web3.js'
import { SOLANA_RPC_HTTP_URLS, SOLANA_RPC_HTTP_URL } from '@/lib/config/realtime'
import { useSecurityStore } from '@/stores/securityStore'
import { detectSlotDrift } from '@/lib/security/slotValidator'

class RPCMonitor {
  private connection: Connection | null = null
  private interval: NodeJS.Timeout | null = null
  private isRunning = false
  private endpoints: string[] = []
  private currentEndpointIndex = 0
  private slotHistory: Array<{ slotNumber: number; timestamp: number }> = []
  
  constructor(endpoints: string[] = []) {
    const configured = endpoints.length > 0 ? endpoints : SOLANA_RPC_HTTP_URLS
    this.endpoints = configured.length > 0 ? configured : [SOLANA_RPC_HTTP_URL]
  }
  
  start() {
    if (this.isRunning) return
    
    this.isRunning = true
    useSecurityStore.getState().setRPCEndpoints(this.endpoints)
    this.connect()
    
    // Monitor every 2 seconds
    this.interval = setInterval(() => {
      this.checkHealth()
    }, 2000)
  }
  
  stop() {
    this.isRunning = false
    if (this.interval) {
      clearInterval(this.interval)
      this.interval = null
    }
  }
  
  private connect() {
    const endpoint = this.endpoints[this.currentEndpointIndex]
    this.connection = new Connection(endpoint, 'confirmed')
    useSecurityStore.getState().setActiveEndpoint(endpoint)
    useSecurityStore.getState().setRPCStatus('connected')
  }
  
  private async checkHealth() {
    if (!this.connection) return
    
    try {
      const slot = await this.connection.getSlot()
      const blockTime = await this.connection.getBlockTime(slot)
      
      if (blockTime) {
        const now = Date.now()
        const slotTimestamp = blockTime * 1000
        const drift = Math.abs(now - slotTimestamp)
        
        // Update slot history
        this.slotHistory.push({
          slotNumber: slot,
          timestamp: slotTimestamp,
        })
        
        // Keep only last 10 slots
        if (this.slotHistory.length > 10) {
          this.slotHistory.shift()
        }
        
        // Check for slot drift
        const hasDrift = detectSlotDrift(
          this.slotHistory.map(s => ({
            slotNumber: s.slotNumber,
            timestamp: s.timestamp,
            validator: 'monitored',
          })),
          1000
        )
        
        useSecurityStore.getState().setSlotDrift(drift)
        useSecurityStore.getState().validateSlotSequence(slot)
        
        // Update status based on drift
        if (drift > 10000) {
          useSecurityStore.getState().setRPCStatus('disconnected')
          this.failover()
        } else if (drift > 5000) {
          useSecurityStore.getState().setRPCStatus('degraded')
        } else {
          useSecurityStore.getState().setRPCStatus('connected')
        }
        
        useSecurityStore.getState().setSlotTimelineIntegrity(!hasDrift)
      }
    } catch (error) {
      console.error('RPC health check failed:', error)
      useSecurityStore.getState().setRPCStatus('disconnected')
      this.failover()
    }
  }
  
  private failover() {
    if (this.endpoints.length <= 1) return
    
    this.currentEndpointIndex = (this.currentEndpointIndex + 1) % this.endpoints.length
    this.connect()
  }
}

// Singleton instance
let monitorInstance: RPCMonitor | null = null

export function getRPCMonitor(endpoints?: string[]): RPCMonitor {
  if (!monitorInstance) {
    monitorInstance = new RPCMonitor(endpoints)
  }
  return monitorInstance
}

