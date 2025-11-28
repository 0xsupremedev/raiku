import { SlotCard } from '@/stores/slotTimelineStore'

const statusTypes: Array<'available' | 'reserved' | 'high-demand' | 'jit'> = [
  'available',
  'reserved',
  'high-demand',
  'jit',
]

const statusMessages = {
  available: 'Available',
  reserved: 'Reserved by Phoenix DEX',
  'high-demand': 'High Demand (NFT Mint)',
  jit: 'JIT Purchased',
}

export function generateSlotTimeline(
  baseSlot: number = 120950,
  count: number = 5
): SlotCard[] {
  const slots: SlotCard[] = []
  const basePrice = 0.0042
  
  for (let i = 0; i < count; i++) {
    const slotNumber = baseSlot - i
    const statusType = statusTypes[Math.floor(Math.random() * statusTypes.length)]
    const priceVariation = (Math.random() - 0.5) * 0.0003
    const price = (basePrice + priceVariation).toFixed(4)
    
    slots.push({
      slotNumber: `#${slotNumber.toLocaleString()}`,
      price,
      status: statusMessages[statusType],
      statusType,
      congestion: Math.round(20 + Math.random() * 60),
      mevRisk: Math.round(30 + Math.random() * 50),
      liquidity: Math.round(50 + Math.random() * 100),
    })
  }
  
  return slots
}

export function updateSlotTimeline(slots: SlotCard[]): SlotCard[] {
  // Update existing slots with slight variations
  return slots.map((slot) => {
    const priceVariation = (Math.random() - 0.5) * 0.0001
    const newPrice = Math.max(0.001, parseFloat(slot.price) + priceVariation)
    
    return {
      ...slot,
      price: newPrice.toFixed(4),
      congestion: Math.max(0, Math.min(100, (slot.congestion || 50) + Math.round((Math.random() - 0.5) * 5))),
      mevRisk: Math.max(0, Math.min(100, (slot.mevRisk || 50) + Math.round((Math.random() - 0.5) * 5))),
      liquidity: Math.max(0, (slot.liquidity || 75) + Math.round((Math.random() - 0.5) * 10)),
    }
  })
}

