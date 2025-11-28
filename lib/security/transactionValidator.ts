export interface TransactionValidationResult {
  valid: boolean
  errors: string[]
  warnings: string[]
}

export interface TransactionData {
  type: 'JIT' | 'AOT'
  slotNumber?: number
  fee: number
  priorityFee: number
  account: string
  instructions: unknown[]
  recentBlockhash?: string
}

export function validateTransaction(
  tx: TransactionData,
  currentSlot: number,
  currentPriorityFee: number
): TransactionValidationResult {
  const errors: string[] = []
  const warnings: string[] = []
  
  // Type validation
  if (tx.type !== 'JIT' && tx.type !== 'AOT') {
    errors.push('Invalid transaction type. Must be JIT or AOT.')
  }
  
  // Fee validation
  if (tx.fee <= 0) {
    errors.push('Transaction fee must be greater than zero.')
  }
  
  if (tx.type === 'JIT') {
    // JIT: Minimum price is current priority fee + 5% premium
    const minimumFee = currentPriorityFee * 1.05
    if (tx.fee < minimumFee) {
      errors.push(`JIT fee must be at least ${minimumFee.toFixed(6)} SOL (current priority fee + 5%)`)
    }
  }
  
  if (tx.type === 'AOT') {
    // AOT: Must be 35+ slots ahead
    if (!tx.slotNumber) {
      errors.push('AOT transactions require a slot number.')
    } else if (tx.slotNumber <= currentSlot + 35) {
      errors.push(`AOT transactions must be at least 35 slots ahead. Current: ${currentSlot}, Target: ${tx.slotNumber}`)
    }
  }
  
  // Account validation
  if (!tx.account || tx.account.length < 32) {
    errors.push('Invalid account address.')
  }
  
  // Instructions validation
  if (!tx.instructions || tx.instructions.length === 0) {
    warnings.push('Transaction has no instructions.')
  }
  
  if (tx.instructions.length > 10) {
    warnings.push('Transaction has many instructions. Consider batching.')
  }
  
  // Blockhash validation
  if (!tx.recentBlockhash) {
    warnings.push('No recent blockhash provided. Transaction may expire.')
  }
  
  // Priority fee validation
  if (tx.priorityFee < 0) {
    errors.push('Priority fee cannot be negative.')
  }
  
  return {
    valid: errors.length === 0,
    errors,
    warnings,
  }
}

export function validateTransactionSize(tx: TransactionData): boolean {
  // Estimate transaction size (rough calculation)
  // Base: ~200 bytes
  // Per instruction: ~100-500 bytes
  // Account keys: ~32 bytes each
  
  const baseSize = 200
  const instructionSize = tx.instructions.length * 300
  const estimatedSize = baseSize + instructionSize
  
  // Solana transaction size limit: 1232 bytes
  if (estimatedSize > 1200) {
    return false
  }
  
  return true
}

