import { create } from 'zustand'

export interface SlotReservation {
  reservationId: string
  slotNumber: number
  type: 'JIT' | 'AOT'
  status: 'pending' | 'confirmed' | 'executed' | 'cancelled'
  fee: number
  priorityFee: number
  account: string
  transactionHash?: string
  createdAt: number
  reservedAt: number // timestamp when slot will execute
  executedAt?: number
}

interface ReservationState {
  reservations: SlotReservation[]
  activeReservations: SlotReservation[]
  
  // Actions
  createReservation: (reservation: Omit<SlotReservation, 'reservationId' | 'createdAt' | 'status'>) => SlotReservation
  confirmReservation: (reservationId: string, transactionHash: string) => void
  executeReservation: (reservationId: string) => void
  cancelReservation: (reservationId: string) => void
  getReservationsBySlot: (slotNumber: number) => SlotReservation[]
  getUpcomingReservations: () => SlotReservation[]
}

export const useReservationStore = create<ReservationState>((set, get) => ({
  reservations: [],
  activeReservations: [],
  
  createReservation: (reservationData) => {
    const reservation: SlotReservation = {
      ...reservationData,
      reservationId: `res-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      status: 'pending',
      createdAt: Date.now(),
    }
    
    set((state) => ({
      reservations: [...state.reservations, reservation],
      activeReservations: [...state.activeReservations, reservation],
    }))
    
    return reservation
  },
  
  confirmReservation: (reservationId, transactionHash) => {
    set((state) => ({
      reservations: state.reservations.map(r =>
        r.reservationId === reservationId
          ? { ...r, status: 'confirmed', transactionHash }
          : r
      ),
      activeReservations: state.activeReservations.map(r =>
        r.reservationId === reservationId
          ? { ...r, status: 'confirmed', transactionHash }
          : r
      ),
    }))
  },
  
  executeReservation: (reservationId) => {
    set((state) => ({
      reservations: state.reservations.map(r =>
        r.reservationId === reservationId
          ? { ...r, status: 'executed', executedAt: Date.now() }
          : r
      ),
      activeReservations: state.activeReservations.filter(
        r => r.reservationId !== reservationId
      ),
    }))
  },
  
  cancelReservation: (reservationId) => {
    set((state) => ({
      reservations: state.reservations.map(r =>
        r.reservationId === reservationId
          ? { ...r, status: 'cancelled' }
          : r
      ),
      activeReservations: state.activeReservations.filter(
        r => r.reservationId !== reservationId
      ),
    }))
  },
  
  getReservationsBySlot: (slotNumber) => {
    return get().reservations.filter(r => r.slotNumber === slotNumber)
  },
  
  getUpcomingReservations: () => {
    const now = Date.now()
    return get().reservations
      .filter(r => r.status === 'pending' || r.status === 'confirmed')
      .filter(r => r.reservedAt > now)
      .sort((a, b) => a.reservedAt - b.reservedAt)
  },
}))

