'use client'

import { memo, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, AlertTriangle, CheckCircle } from 'lucide-react'
import { useSecurityStore } from '@/stores/securityStore'
import { generateTransactionPreview, formatPreviewForDisplay, TransactionPreview as PreviewType } from '@/lib/security/signaturePreview'
import { validateTransaction } from '@/lib/security/transactionValidator'
import { useSlotTimelineStore } from '@/stores/slotTimelineStore'

interface TransactionPreviewProps {
  onConfirm: () => void
  onCancel: () => void
}

function TransactionPreview({ onConfirm, onCancel }: TransactionPreviewProps) {
  const { pendingTransaction, setPendingTransaction, setSigningInProgress } = useSecurityStore()
  const { latestSlot } = useSlotTimelineStore()
  const [validationResult, setValidationResult] = useState<ReturnType<typeof validateTransaction> | null>(null)
  const [preview, setPreview] = useState<PreviewType | null>(null)
  
  // Generate preview when transaction changes
  useEffect(() => {
    if (pendingTransaction && pendingTransaction.type) {
      const txData = {
        type: pendingTransaction.type,
        slotNumber: pendingTransaction.slotNumber || undefined,
        fee: pendingTransaction.fee || 0,
        priorityFee: pendingTransaction.fee || 0,
        account: 'current-account', // Will be replaced with actual account
        instructions: [],
      }
      
      const previewData = generateTransactionPreview(txData, latestSlot)
      setPreview(previewData)
      
      const validation = validateTransaction(txData, latestSlot, 0.0045)
      setValidationResult(validation)
    }
  }, [pendingTransaction, latestSlot])
  
  if (!pendingTransaction || !pendingTransaction.type) {
    return null
  }
  
  const handleConfirm = () => {
    if (validationResult?.valid) {
      setSigningInProgress(true)
      onConfirm()
    }
  }
  
  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={onCancel}
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="relative bg-dark-charcoal/95 backdrop-blur-xl rounded-2xl border-2 border-neon-cyan/50 p-8 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto"
        >
          <button
            onClick={onCancel}
            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          
          <h2 className="text-2xl font-bold text-white mb-6">Transaction Preview</h2>
          
          {preview && (
            <div className="space-y-6">
              {/* Transaction Type */}
              <div className="bg-dark-charcoal rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-400">Transaction Type</span>
                  <span className="text-neon-cyan font-semibold">{preview.type}</span>
                </div>
                {preview.slotNumber && (
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400">Target Slot</span>
                    <span className="text-white font-mono">#{preview.slotNumber.toLocaleString()}</span>
                  </div>
                )}
                {preview.slotETA && (
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Estimated Time</span>
                    <span className="text-neon-green">{preview.slotETA}</span>
                  </div>
                )}
              </div>
              
              {/* Fees */}
              <div className="bg-dark-charcoal rounded-lg p-4">
                <h3 className="text-white font-semibold mb-3">Fees</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Base Fee</span>
                    <span className="text-white font-mono">{preview.fee}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Priority Fee</span>
                    <span className="text-white font-mono">{preview.priorityFee}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-gray-700">
                    <span className="text-white font-semibold">Total Cost</span>
                    <span className="text-neon-cyan font-mono font-bold">{preview.totalCost}</span>
                  </div>
                </div>
              </div>
              
              {/* Account */}
              <div className="bg-dark-charcoal rounded-lg p-4">
                <div className="flex justify-between">
                  <span className="text-gray-400">From Account</span>
                  <span className="text-white font-mono">{preview.accountDisplay}</span>
                </div>
              </div>
              
              {/* Instructions */}
              {preview.instructions.length > 0 && (
                <div className="bg-dark-charcoal rounded-lg p-4">
                  <h3 className="text-white font-semibold mb-3">
                    Instructions ({preview.instructions.length})
                  </h3>
                  <div className="space-y-2">
                    {preview.instructions.map((ix, idx) => (
                      <div key={idx} className="text-sm">
                        <div className="text-neon-cyan font-mono">{ix.program}</div>
                        <div className="text-gray-400 ml-4">{ix.action}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {/* Risks */}
              {preview.risks.length > 0 && (
                <div className="bg-yellow-400/10 border border-yellow-400/50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <AlertTriangle className="w-5 h-5 text-yellow-400" />
                    <h3 className="text-yellow-400 font-semibold">Risks</h3>
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-yellow-300 text-sm">
                    {preview.risks.map((risk, idx) => (
                      <li key={idx}>{risk}</li>
                    ))}
                  </ul>
                </div>
              )}
              
              {/* Validation Errors */}
              {validationResult && !validationResult.valid && (
                <div className="bg-trading-red/10 border border-trading-red/50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <X className="w-5 h-5 text-trading-red" />
                    <h3 className="text-trading-red font-semibold">Validation Errors</h3>
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-trading-red text-sm">
                    {validationResult.errors.map((error, idx) => (
                      <li key={idx}>{error}</li>
                    ))}
                  </ul>
                </div>
              )}
              
              {/* Validation Warnings */}
              {validationResult && validationResult.warnings.length > 0 && (
                <div className="bg-yellow-400/10 border border-yellow-400/50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <AlertTriangle className="w-5 h-5 text-yellow-400" />
                    <h3 className="text-yellow-400 font-semibold">Warnings</h3>
                  </div>
                  <ul className="list-disc list-inside space-y-1 text-yellow-300 text-sm">
                    {validationResult.warnings.map((warning, idx) => (
                      <li key={idx}>{warning}</li>
                    ))}
                  </ul>
                </div>
              )}
              
              {/* Actions */}
              <div className="flex gap-4 pt-4">
                <button
                  onClick={onCancel}
                  className="flex-1 py-3 rounded-lg font-medium bg-gray-700 text-white hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirm}
                  disabled={!validationResult?.valid}
                  className={`flex-1 py-3 rounded-lg font-medium transition-all ${
                    validationResult?.valid
                      ? 'bg-neon-gradient text-white hover:opacity-90'
                      : 'bg-gray-700 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {validationResult?.valid ? 'Confirm & Sign' : 'Cannot Sign'}
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  )
}

export default memo(TransactionPreview)

