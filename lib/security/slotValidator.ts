export interface SlotValidationResult {
  valid: boolean
  errors: string[]
  warnings: string[]
}

export interface SlotData {
  slotNumber: number
  timestamp: number
  validator: string
  signature?: string
  previousSlot?: number
}

export function validateSlotSequence(
  slot: SlotData,
  previousSlot: number | null
): SlotValidationResult {
  const errors: string[] = []
  const warnings: string[] = []
  
  // Slot number validation
  if (slot.slotNumber <= 0) {
    errors.push('Invalid slot number. Must be positive.')
  }
  
  // Sequence validation
  if (previousSlot !== null) {
    if (slot.slotNumber !== previousSlot + 1) {
      errors.push(
        `Slot sequence broken. Expected ${previousSlot + 1}, got ${slot.slotNumber}`
      )
    }
  }
  
  // Timestamp validation
  const now = Date.now()
  const slotDuration = 400 // ~400ms per slot
  const expectedTimestamp = previousSlot 
    ? (previousSlot + 1) * slotDuration 
    : now
    
  const timestampDiff = Math.abs(slot.timestamp - expectedTimestamp)
  
  if (timestampDiff > slotDuration * 2) {
    warnings.push(
      `Slot timestamp deviation: ${timestampDiff}ms from expected`
    )
  }
  
  // Validator validation
  if (!slot.validator || slot.validator.length < 32) {
    warnings.push('Validator identity unavailable; cannot fully verify slot origin.')
  }
  
  // Signature validation (if provided)
  if (slot.signature) {
    if (slot.signature.length < 64) {
      errors.push('Invalid slot signature format.')
    }
  } else {
    warnings.push('No signature provided for slot. Cannot verify authenticity.')
  }
  
  return {
    valid: errors.length === 0,
    errors,
    warnings,
  }
}

export function validateSlotRange(
  slotNumber: number,
  currentSlot: number,
  minSlotsAhead: number = 35
): SlotValidationResult {
  const errors: string[] = []
  const warnings: string[] = []
  
  // Cannot be in the past
  if (slotNumber <= currentSlot) {
    errors.push(
      `Slot ${slotNumber} is in the past. Current slot: ${currentSlot}`
    )
  }
  
  // AOT requirement: 35+ slots ahead
  if (slotNumber < currentSlot + minSlotsAhead) {
    errors.push(
      `Slot ${slotNumber} is not far enough ahead. Need at least ${minSlotsAhead} slots ahead of ${currentSlot}`
    )
  }
  
  // Too far in future (warn)
  const maxSlotsAhead = 1000 // ~6.7 minutes
  if (slotNumber > currentSlot + maxSlotsAhead) {
    warnings.push(
      `Slot ${slotNumber} is very far in the future. May be invalid.`
    )
  }
  
  return {
    valid: errors.length === 0,
    errors,
    warnings,
  }
}

export function detectSlotDrift(
  slots: SlotData[],
  threshold: number = 1000 // 1 second
): boolean {
  if (slots.length < 2) return false
  
  const now = Date.now()
  const latestSlot = slots[slots.length - 1]
  
  // Calculate expected timestamp based on slot number
  const slotDuration = 400 // ~400ms per slot
  const expectedTimestamp = latestSlot.slotNumber * slotDuration
  const actualTimestamp = latestSlot.timestamp
  
  const drift = Math.abs(actualTimestamp - expectedTimestamp)
  
  return drift > threshold
}

