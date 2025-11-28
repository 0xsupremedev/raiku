import { Connection } from '@solana/web3.js'
import { IS_LIVE_REALTIME, SOLANA_RPC_HTTP_URL, SOLANA_RPC_WS_URL } from '@/lib/config/realtime'
import { getMockRealtimeService } from '@/lib/realtime/mockRealtimeService'
import { useSlotTimelineStore } from '@/stores/slotTimelineStore'
import { useSecurityStore } from '@/stores/securityStore'
import { useMarketStore } from '@/stores/marketStore'
import { validateSlotSequence } from '@/lib/security/slotValidator'

class SlotStream {
  private isRunning = false
  private connection: Connection | null = null
  private subscriptionId: number | null = null
  private pollHandle: NodeJS.Timeout | null = null
  private fallbackService: ReturnType<typeof getMockRealtimeService> | null = null

  start() {
    if (this.isRunning) return

    this.isRunning = true

    if (!IS_LIVE_REALTIME) {
      console.info('[SlotStream] Live mode disabled; relying on mock data.')
      return
    }

    try {
      this.startLiveSubscription()
      this.startPollingFallback()
    } catch (error) {
      console.error('[SlotStream] Failed to start live subscription. Falling back to mock data.', error)
      this.startMockFallback()
    }
  }

  stop() {
    this.isRunning = false

    if (this.subscriptionId !== null && this.connection) {
      this.connection
        .removeSlotChangeListener(this.subscriptionId)
        .catch((error) => console.error('Failed to remove slot listener', error))
    }
    this.subscriptionId = null

    if (this.pollHandle) {
      clearInterval(this.pollHandle)
      this.pollHandle = null
    }

    this.connection = null

    if (this.fallbackService) {
      this.fallbackService.stop()
      this.fallbackService = null
    }
  }

  private startLiveSubscription() {
    this.connection = new Connection(SOLANA_RPC_HTTP_URL, {
      commitment: 'confirmed',
      wsEndpoint: SOLANA_RPC_WS_URL,
    })

    this.subscriptionId = this.connection.onSlotChange((slotInfo) => {
      try {
        this.handleSlotUpdate(slotInfo.slot)
      } catch (error) {
        console.error('[SlotStream] Error handling slot update', error)
      }
    })
  }

  private startPollingFallback() {
    this.pollHandle = setInterval(async () => {
      if (!this.isRunning) return
      try {
        const connection = this.ensureConnection()
        const slot = await connection.getSlot('confirmed')
        this.handleSlotUpdate(slot)
      } catch (error) {
        console.error('[SlotStream] Failed to fetch slot via polling', error)
        this.startMockFallback()
      }
    }, 5000)
  }

  private ensureConnection(): Connection {
    if (!this.connection) {
      this.connection = new Connection(SOLANA_RPC_HTTP_URL, {
        commitment: 'confirmed',
        wsEndpoint: SOLANA_RPC_WS_URL,
      })
    }
    return this.connection
  }

  private handleSlotUpdate(slotNumber: number) {
    const timestamp = Date.now()
    const validator = 'solana-validator'.padEnd(32, 'x')

    const timelineState = useSlotTimelineStore.getState()
    const validation = validateSlotSequence(
      {
        slotNumber,
        timestamp,
        validator,
      },
      timelineState.latestSlot
    )

    if (validation.valid) {
      timelineState.updateLatestSlot(slotNumber)
      timelineState.updateAvailableSlots(slotNumber)
      useSecurityStore.getState().validateSlotSequence(slotNumber)
      useSecurityStore.getState().setSlotTimelineIntegrity(true)

      this.prependSlotCard(slotNumber)
    } else {
      console.warn('[SlotStream] Slot validation failed', validation.errors)
      useSecurityStore.getState().setSlotTimelineIntegrity(false)
    }
  }

  private prependSlotCard(slotNumber: number) {
    const marketState = useMarketStore.getState()
    const timelineState = useSlotTimelineStore.getState()

    const price = marketState.currentPrice || 0

    timelineState.prependSlot({
      slotNumber: `#${slotNumber.toLocaleString()}`,
      price: price.toFixed(4),
      status: 'Live slot detected',
      statusType: 'available',
    })
  }

  private startMockFallback() {
    if (this.fallbackService || !this.isRunning) return
    console.info('[SlotStream] Starting mock realtime service as fallback.')
    this.fallbackService = getMockRealtimeService()
    this.fallbackService.start()
  }
}

let streamInstance: SlotStream | null = null

export function getSlotStream(): SlotStream {
  if (!streamInstance) {
    streamInstance = new SlotStream()
  }
  return streamInstance
}

