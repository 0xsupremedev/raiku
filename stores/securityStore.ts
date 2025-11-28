import { create } from 'zustand'

export type MEVRiskLevel = 'low' | 'medium' | 'high' | 'critical'
export type RPCStatus = 'connected' | 'degraded' | 'disconnected' | 'syncing'
export type AuctionFairness = 'fair' | 'suspicious' | 'manipulated'

interface SecurityState {
  // RPC Integrity
  rpcStatus: RPCStatus
  rpcEndpoints: string[]
  activeEndpoint: string | null
  lastSyncTime: number | null
  slotDrift: number // milliseconds
  
  // MEV Risk
  mevRiskLevel: MEVRiskLevel
  mevRiskScore: number // 0-100
  mevAttackDetected: boolean
  mevAttackSignature: string | null
  
  // Transaction Signing
  pendingTransaction: {
    type: 'JIT' | 'AOT' | null
    slotNumber: number | null
    fee: number | null
    preview: string | null
  } | null
  signingInProgress: boolean
  
  // Auction Fairness
  auctionFairness: Record<string, AuctionFairness> // auctionId -> fairness
  suspiciousBids: string[] // bid IDs
  
  // Slot Validation
  lastValidatedSlot: number | null
  slotSequenceValid: boolean
  slotTimelineIntegrity: boolean
  
  // Actions
  setRPCStatus: (status: RPCStatus) => void
  setRPCEndpoints: (endpoints: string[]) => void
  setActiveEndpoint: (endpoint: string) => void
  setSlotDrift: (drift: number) => void
  updateMEVRisk: (level: MEVRiskLevel, score: number) => void
  setMEVAttack: (detected: boolean, signature?: string) => void
  setPendingTransaction: (tx: SecurityState['pendingTransaction']) => void
  setSigningInProgress: (inProgress: boolean) => void
  setAuctionFairness: (auctionId: string, fairness: AuctionFairness) => void
  addSuspiciousBid: (bidId: string) => void
  validateSlotSequence: (slotNumber: number) => void
  setSlotTimelineIntegrity: (valid: boolean) => void
}

export const useSecurityStore = create<SecurityState>((set) => ({
  // Initial state
  rpcStatus: 'connected',
  rpcEndpoints: [],
  activeEndpoint: null,
  lastSyncTime: Date.now(),
  slotDrift: 0,
  
  mevRiskLevel: 'medium',
  mevRiskScore: 50,
  mevAttackDetected: false,
  mevAttackSignature: null,
  
  pendingTransaction: null,
  signingInProgress: false,
  
  auctionFairness: {},
  suspiciousBids: [],
  
  lastValidatedSlot: null,
  slotSequenceValid: true,
  slotTimelineIntegrity: true,
  
  // Actions
  setRPCStatus: (status) => set({ rpcStatus: status }),
  setRPCEndpoints: (endpoints) => set({ rpcEndpoints: endpoints }),
  setActiveEndpoint: (endpoint) => set({ activeEndpoint: endpoint }),
  setSlotDrift: (drift) => set({ slotDrift: drift }),
  
  updateMEVRisk: (level, score) => set({
    mevRiskLevel: level,
    mevRiskScore: score,
  }),
  
  setMEVAttack: (detected, signature) => set({
    mevAttackDetected: detected,
    mevAttackSignature: signature || null,
  }),
  
  setPendingTransaction: (tx) => set({ pendingTransaction: tx }),
  setSigningInProgress: (inProgress) => set({ signingInProgress: inProgress }),
  
  setAuctionFairness: (auctionId, fairness) => set((state) => ({
    auctionFairness: {
      ...state.auctionFairness,
      [auctionId]: fairness,
    },
  })),
  
  addSuspiciousBid: (bidId) => set((state) => ({
    suspiciousBids: [...state.suspiciousBids, bidId],
  })),
  
  validateSlotSequence: (slotNumber) => set((state) => {
    const valid = state.lastValidatedSlot === null || 
                  slotNumber === state.lastValidatedSlot + 1
    return {
      lastValidatedSlot: slotNumber,
      slotSequenceValid: valid,
    }
  }),
  
  setSlotTimelineIntegrity: (valid) => set({ slotTimelineIntegrity: valid }),
}))

