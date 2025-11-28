export interface BidValidationResult {
  valid: boolean
  errors: string[]
  warnings: string[]
}

export interface JITBid {
  bidId: string
  amount: number
  priorityFee: number
  timestamp: number
  account: string
}

export interface AOTBid {
  bidId: string
  slotNumber: number
  amount: number
  timestamp: number
  account: string
}

export function validateJITBid(
  bid: JITBid,
  currentPriorityFee: number,
  minimumBid?: number
): BidValidationResult {
  const errors: string[] = []
  const warnings: string[] = []
  
  // Minimum bid validation
  const calculatedMinimum = currentPriorityFee * 1.05
  const requiredMinimum = minimumBid || calculatedMinimum
  
  if (bid.amount < requiredMinimum) {
    errors.push(
      `Bid amount ${bid.amount} SOL is below minimum ${requiredMinimum.toFixed(6)} SOL`
    )
  }
  
  // Priority fee validation
  if (bid.priorityFee < 0) {
    errors.push('Priority fee cannot be negative.')
  }
  
  // Timestamp validation (prevent replay)
  const now = Date.now()
  const maxAge = 60000 // 1 minute
  if (bid.timestamp < now - maxAge) {
    errors.push('Bid timestamp is too old. May be a replay attack.')
  }
  
  if (bid.timestamp > now + 5000) {
    warnings.push('Bid timestamp is in the future. Clock may be out of sync.')
  }
  
  // Account validation
  if (!bid.account || bid.account.length < 32) {
    errors.push('Invalid account address.')
  }
  
  // Bid ID validation
  if (!bid.bidId || bid.bidId.length < 8) {
    errors.push('Invalid bid ID.')
  }
  
  return {
    valid: errors.length === 0,
    errors,
    warnings,
  }
}

export function validateAOTBid(
  bid: AOTBid,
  currentSlot: number,
  minimumBid?: number
): BidValidationResult {
  const errors: string[] = []
  const warnings: string[] = []
  
  // Slot validation (must be 35+ slots ahead)
  if (bid.slotNumber <= currentSlot + 35) {
    errors.push(
      `AOT bid for slot ${bid.slotNumber} must be at least 35 slots ahead of current slot ${currentSlot}`
    )
  }
  
  // Minimum bid validation
  if (minimumBid && bid.amount < minimumBid) {
    errors.push(
      `Bid amount ${bid.amount} SOL is below minimum ${minimumBid.toFixed(6)} SOL`
    )
  }
  
  // Amount validation
  if (bid.amount <= 0) {
    errors.push('Bid amount must be greater than zero.')
  }
  
  // Timestamp validation
  const now = Date.now()
  const maxAge = 300000 // 5 minutes for AOT
  if (bid.timestamp < now - maxAge) {
    errors.push('Bid timestamp is too old.')
  }
  
  // Account validation
  if (!bid.account || bid.account.length < 32) {
    errors.push('Invalid account address.')
  }
  
  // Bid ID validation
  if (!bid.bidId || bid.bidId.length < 8) {
    errors.push('Invalid bid ID.')
  }
  
  return {
    valid: errors.length === 0,
    errors,
    warnings,
  }
}

export function detectBidManipulation(
  bids: (JITBid | AOTBid)[],
  threshold: number = 0.1 // 10% price jump
): string[] {
  const suspiciousBids: string[] = []
  
  if (bids.length < 2) return suspiciousBids
  
  // Sort by amount
  const sortedBids = [...bids].sort((a, b) => a.amount - b.amount)
  
  for (let i = 1; i < sortedBids.length; i++) {
    const prevBid = sortedBids[i - 1]
    const currentBid = sortedBids[i]
    
    const priceJump = (currentBid.amount - prevBid.amount) / prevBid.amount
    
    if (priceJump > threshold) {
      suspiciousBids.push(currentBid.bidId)
    }
  }
  
  return suspiciousBids
}

