import { create } from 'zustand'

export interface SlotCard {
  slotNumber: string
  price: string
  status: string
  statusType: 'available' | 'reserved' | 'high-demand' | 'jit'
  congestion?: number
  mevRisk?: number
  liquidity?: number
}

interface SlotTimelineState {
  slots: SlotCard[]
  latestSlot: number
  availableSlots: number
  
  // Actions
  updateSlots: (slots: SlotCard[]) => void
  updateLatestSlot: (slot: number) => void
  updateAvailableSlots: (count: number) => void
  prependSlot: (slot: SlotCard, limit?: number) => void
}

export const useSlotTimelineStore = create<SlotTimelineState>((set) => ({
  slots: [],
  latestSlot: 120950,
  availableSlots: 120950,
  
  updateSlots: (slots) => set({ slots }),
  updateLatestSlot: (slot) => set({ latestSlot: slot }),
  updateAvailableSlots: (count) => set({ availableSlots: count }),
  prependSlot: (slot, limit = 8) =>
    set((state) => ({
      slots: [slot, ...state.slots].slice(0, limit),
    })),
}))

