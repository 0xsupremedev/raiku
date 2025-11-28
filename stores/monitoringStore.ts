import { create } from 'zustand'

export interface Alert {
  id: string
  type: 'error' | 'warning' | 'info'
  message: string
  timestamp: number
  acknowledged: boolean
}

export interface Metrics {
  executionReliability: number // 0-100
  averageLatency: number // milliseconds
  successRate: number // 0-100
  totalTransactions: number
  failedTransactions: number
}

interface MonitoringState {
  alerts: Alert[]
  metrics: Metrics
  slotDriftDetected: boolean
  rpcDesyncDetected: boolean
  websocketStallDetected: boolean
  mevAttackSignatures: string[]
  
  // Actions
  addAlert: (type: Alert['type'], message: string) => void
  acknowledgeAlert: (id: string) => void
  clearAlerts: () => void
  updateMetrics: (metrics: Partial<Metrics>) => void
  setSlotDrift: (detected: boolean) => void
  setRPCDesync: (detected: boolean) => void
  setWebSocketStall: (detected: boolean) => void
  addMEVSignature: (signature: string) => void
}

export const useMonitoringStore = create<MonitoringState>((set) => ({
  alerts: [],
  metrics: {
    executionReliability: 99.9,
    averageLatency: 1200,
    successRate: 99.5,
    totalTransactions: 0,
    failedTransactions: 0,
  },
  slotDriftDetected: false,
  rpcDesyncDetected: false,
  websocketStallDetected: false,
  mevAttackSignatures: [],
  
  addAlert: (type, message) => {
    const alert: Alert = {
      id: `alert-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      type,
      message,
      timestamp: Date.now(),
      acknowledged: false,
    }
    
    set((state) => ({
      alerts: [alert, ...state.alerts].slice(0, 50), // Keep last 50
    }))
  },
  
  acknowledgeAlert: (id) => {
    set((state) => ({
      alerts: state.alerts.map(a =>
        a.id === id ? { ...a, acknowledged: true } : a
      ),
    }))
  },
  
  clearAlerts: () => set({ alerts: [] }),
  
  updateMetrics: (newMetrics) => {
    set((state) => ({
      metrics: { ...state.metrics, ...newMetrics },
    }))
  },
  
  setSlotDrift: (detected) => set({ slotDriftDetected: detected }),
  setRPCDesync: (detected) => set({ rpcDesyncDetected: detected }),
  setWebSocketStall: (detected) => set({ websocketStallDetected: detected }),
  addMEVSignature: (signature) => {
    set((state) => ({
      mevAttackSignatures: [...state.mevAttackSignatures, signature].slice(-100),
    }))
  },
}))

