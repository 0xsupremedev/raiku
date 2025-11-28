export interface TransactionPreview {
  type: 'JIT' | 'AOT'
  slotNumber?: number
  slotETA?: string
  fee: string
  priorityFee: string
  totalCost: string
  account: string
  accountDisplay: string
  instructions: InstructionPreview[]
  estimatedExecution: string
  risks: string[]
}

export interface InstructionPreview {
  program: string
  action: string
  accounts: string[]
  data?: string
}

export function generateTransactionPreview(
  tx: {
    type: 'JIT' | 'AOT'
    slotNumber?: number
    fee: number
    priorityFee: number
    account: string
    instructions: Array<{
      programId: string
      keys: Array<{ pubkey: string }>
      data?: string
    }>
  },
  currentSlot: number
): TransactionPreview {
  const accountDisplay = `${tx.account.slice(0, 4)}...${tx.account.slice(-4)}`
  
  // Calculate slot ETA for AOT
  let slotETA: string | undefined
  if (tx.type === 'AOT' && tx.slotNumber) {
    const slotsAhead = tx.slotNumber - currentSlot
    const secondsAhead = (slotsAhead * 400) / 1000
    slotETA = `${secondsAhead.toFixed(1)}s (${slotsAhead} slots)`
  } else if (tx.type === 'JIT') {
    slotETA = '< 2s'
  }
  
  // Format fees
  const feeDisplay = `${tx.fee.toFixed(6)} SOL`
  const priorityFeeDisplay = `${tx.priorityFee.toFixed(6)} SOL`
  const totalCost = `${(tx.fee + tx.priorityFee).toFixed(6)} SOL`
  
  // Parse instructions
  const instructions: InstructionPreview[] = tx.instructions.map((ix, idx) => {
    const programDisplay = `${ix.programId.slice(0, 8)}...${ix.programId.slice(-8)}`
    const accounts = ix.keys.map(k => `${k.pubkey.slice(0, 4)}...${k.pubkey.slice(-4)}`)
    
    return {
      program: programDisplay,
      action: `Instruction ${idx + 1}`,
      accounts,
      data: ix.data ? `${ix.data.slice(0, 16)}...` : undefined,
    }
  })
  
  // Estimate execution time
  const estimatedExecution = tx.type === 'JIT' 
    ? '< 1.2s' 
    : slotETA || 'Unknown'
  
  // Identify risks
  const risks: string[] = []
  if (tx.type === 'JIT' && tx.fee < 0.001) {
    risks.push('Low fee may result in transaction failure')
  }
  if (tx.instructions.length > 5) {
    risks.push('Many instructions may increase execution time')
  }
  if (tx.type === 'AOT' && tx.slotNumber && tx.slotNumber - currentSlot < 50) {
    risks.push('Slot is relatively soon - ensure sufficient time')
  }
  
  return {
    type: tx.type,
    slotNumber: tx.slotNumber,
    slotETA,
    fee: feeDisplay,
    priorityFee: priorityFeeDisplay,
    totalCost,
    account: tx.account,
    accountDisplay,
    instructions,
    estimatedExecution,
    risks,
  }
}

export function formatPreviewForDisplay(preview: TransactionPreview): string {
  let output = `Transaction Type: ${preview.type}\n`
  
  if (preview.slotNumber) {
    output += `Target Slot: #${preview.slotNumber.toLocaleString()}\n`
  }
  
  if (preview.slotETA) {
    output += `Estimated Time: ${preview.slotETA}\n`
  }
  
  output += `\nFees:\n`
  output += `  Base Fee: ${preview.fee}\n`
  output += `  Priority Fee: ${preview.priorityFee}\n`
  output += `  Total Cost: ${preview.totalCost}\n`
  
  output += `\nFrom Account: ${preview.accountDisplay}\n`
  
  output += `\nInstructions (${preview.instructions.length}):\n`
  preview.instructions.forEach((ix, idx) => {
    output += `  ${idx + 1}. ${ix.action}\n`
    output += `     Program: ${ix.program}\n`
    output += `     Accounts: ${ix.accounts.join(', ')}\n`
  })
  
  output += `\nEstimated Execution: ${preview.estimatedExecution}\n`
  
  if (preview.risks.length > 0) {
    output += `\nRisks:\n`
    preview.risks.forEach(risk => {
      output += `  • ${risk}\n`
    })
  }
  
  return output
}

