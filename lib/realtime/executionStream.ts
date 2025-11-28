import { HAS_RAIKU_FEEDS } from '@/lib/config/realtime'
import { useReservationStore } from '@/stores/reservationStore'
import { getRaikuClient } from '@/lib/api/raikuClient'

class ExecutionStream {
  private isRunning = false
  private client = getRaikuClient()
  
  start() {
    if (this.isRunning) return

    if (!HAS_RAIKU_FEEDS) {
      console.info('[ExecutionStream] Raiku feeds not configured; skipping execution stream.')
      return
    }
    
    this.isRunning = true
    
    // Connect WebSocket
    this.client.connect()
    
    // Listen for execution updates
    this.client.on('execution', (data: unknown) => {
      const execution = data as {
        reservationId: string
        slotNumber: number
        status: 'pending' | 'confirmed' | 'executed' | 'failed'
        transactionHash?: string
        executedAt?: number
      }
      
      // Update reservation status
      if (execution.status === 'confirmed' && execution.transactionHash) {
        useReservationStore.getState().confirmReservation(
          execution.reservationId,
          execution.transactionHash
        )
      } else if (execution.status === 'executed') {
        useReservationStore.getState().executeReservation(execution.reservationId)
      }
    })
  }
  
  stop() {
    this.isRunning = false
    this.client.disconnect()
  }
}

// Singleton instance
let streamInstance: ExecutionStream | null = null

export function getExecutionStream(): ExecutionStream {
  if (!streamInstance) {
    streamInstance = new ExecutionStream()
  }
  return streamInstance
}

