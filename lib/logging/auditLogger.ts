import { getLogger } from './logger'

export interface AuditEvent {
  type: 'transaction' | 'auction' | 'reservation' | 'security' | 'wallet'
  action: string
  account?: string
  details: Record<string, unknown>
  timestamp: number
}

class AuditLogger {
  private logger = getLogger()
  private auditEvents: AuditEvent[] = []
  private maxEvents = 5000
  
  log(event: Omit<AuditEvent, 'timestamp'>) {
    const auditEvent: AuditEvent = {
      ...event,
      timestamp: Date.now(),
    }
    
    this.auditEvents.push(auditEvent)
    
    // Keep only last N events
    if (this.auditEvents.length > this.maxEvents) {
      this.auditEvents.shift()
    }
    
    // Log to main logger
    this.logger.info(`[AUDIT] ${event.type}:${event.action}`, {
      account: event.account,
      ...event.details,
    })
  }
  
  logTransaction(action: string, account: string, details: Record<string, unknown>) {
    this.log({
      type: 'transaction',
      action,
      account,
      details,
    })
  }
  
  logAuction(action: string, account: string, details: Record<string, unknown>) {
    this.log({
      type: 'auction',
      action,
      account,
      details,
    })
  }
  
  logReservation(action: string, account: string, details: Record<string, unknown>) {
    this.log({
      type: 'reservation',
      action,
      account,
      details,
    })
  }
  
  logSecurity(action: string, details: Record<string, unknown>) {
    this.log({
      type: 'security',
      action,
      details,
    })
  }
  
  logWallet(action: string, account: string, details: Record<string, unknown>) {
    this.log({
      type: 'wallet',
      action,
      account,
      details,
    })
  }
  
  getEvents(type?: AuditEvent['type'], limit?: number): AuditEvent[] {
    let filtered = type ? this.auditEvents.filter(e => e.type === type) : this.auditEvents
    if (limit) {
      filtered = filtered.slice(-limit)
    }
    return filtered
  }
  
  clear() {
    this.auditEvents = []
  }
}

// Singleton instance
let auditLoggerInstance: AuditLogger | null = null

export function getAuditLogger(): AuditLogger {
  if (!auditLoggerInstance) {
    auditLoggerInstance = new AuditLogger()
  }
  return auditLoggerInstance
}

