export interface RaikuSlot {
  slotNumber: number
  timestamp: number
  validator: string
  price?: number
  available: boolean
}

export interface RaikuAuction {
  auctionId: string
  type: 'JIT' | 'AOT'
  slotNumber?: number
  status: 'open' | 'closed' | 'executed' | 'reserved'
  minimumBid: number
  currentBid?: number
  closesAt: number
}

export interface RaikuBid {
  bidId: string
  auctionId: string
  amount: number
  account: string
  timestamp: number
}

export interface RaikuReservation {
  reservationId: string
  slotNumber: number
  type: 'JIT' | 'AOT'
  account: string
  fee: number
  status: 'pending' | 'confirmed' | 'executed'
  createdAt: number
  reservedAt: number
}

export interface RaikuWebSocketMessage {
  type: 'slot' | 'auction' | 'bid' | 'reservation' | 'execution'
  data: unknown
  timestamp: number
}

