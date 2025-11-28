'use client'

import { memo, useState } from 'react'
import { motion } from 'framer-motion'
import MarketDepth from './MarketDepth'
import { fadeInUp, transition } from '@/lib/animations'
import { useMarketStore, Order } from '@/stores/marketStore'
import { useWalletStore } from '@/stores/walletStore'
import { useSecurityStore } from '@/stores/securityStore'

function TradingPanel() {
  const [isBuy, setIsBuy] = useState(true)
  const [slotNumber, setSlotNumber] = useState('120,945')
  const [orderType, setOrderType] = useState('AOT')

  // Connect to store
  const { currentPrice, orderbook } = useMarketStore()
  const { address } = useWalletStore()
  const { setPendingTransaction } = useSecurityStore()

  const handleReserve = () => {
    if (!address) {
      alert('Please connect your wallet to reserve a slot.')
      return
    }

    const txData = {
      type: orderType as 'JIT' | 'AOT',
      slotNumber: parseInt(slotNumber.replace(/,/g, '')),
      fee: currentPrice,
      preview: `Reserve Slot #${slotNumber} (${orderType}) for ${currentPrice.toFixed(4)} SOL`,
    }

    setPendingTransaction(txData)
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeInUp}
      transition={transition as any}
      className="space-y-6"
    >
      {/* Market Depth */}
      <MarketDepth />

      {/* Buy/Sell Panel */}
      <div className="glass rounded-xl p-6">
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setIsBuy(true)}
            className={`flex-1 py-2 rounded-lg font-semibold transition-all ${isBuy
                ? 'bg-trading-green text-white'
                : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
              }`}
          >
            BUY
          </button>
          <button
            onClick={() => setIsBuy(false)}
            className={`flex-1 py-2 rounded-lg font-semibold transition-all ${!isBuy
                ? 'bg-trading-red text-white'
                : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
              }`}
          >
            SELL
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-gray-400 text-sm mb-2 block">Choose slot number</label>
            <input
              type="text"
              value={`#${slotNumber}`}
              onChange={(e) => setSlotNumber(e.target.value.replace('#', ''))}
              className="w-full bg-dark-charcoal border border-gray-700 rounded-lg px-4 py-2 text-white font-mono focus:border-neon-cyan focus:outline-none"
            />
          </div>

          <div>
            <label className="text-gray-400 text-sm mb-2 block">Current slot price</label>
            <div className="w-full bg-dark-charcoal border border-gray-700 rounded-lg px-4 py-2 text-neon-cyan font-mono">
              {currentPrice.toFixed(4)} SOL
            </div>
          </div>

          <div>
            <label className="text-gray-400 text-sm mb-2 block">AOT/JIT Selection</label>
            <div className="flex gap-2">
              <button
                onClick={() => setOrderType('AOT')}
                className={`flex-1 py-2 rounded-lg font-medium transition-all ${orderType === 'AOT'
                    ? 'bg-neon-purple text-white'
                    : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                  }`}
              >
                AOT
              </button>
              <button
                onClick={() => setOrderType('JIT')}
                className={`flex-1 py-2 rounded-lg font-medium transition-all ${orderType === 'JIT'
                    ? 'bg-neon-purple text-white'
                    : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                  }`}
              >
                JIT
              </button>
            </div>
          </div>

          <div>
            <label className="text-gray-400 text-sm mb-2 block">Estimated execution time</label>
            <div className="w-full bg-dark-charcoal border border-gray-700 rounded-lg px-4 py-2 text-neon-green font-mono">
              &lt; 1.2s
            </div>
          </div>

          <button
            onClick={handleReserve}
            className="w-full bg-neon-green-gradient py-3 rounded-lg font-semibold text-white hover:opacity-90 transition-opacity"
          >
            Reserve Slot
          </button>
        </div>
      </div>

      {/* Order Book */}
      <div className="glass rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Order Book</h3>
        <div className="space-y-2">
          {/* Show top 5 asks (sells) */}
          {orderbook.asks.slice(0, 5).map((ask: Order, i: number) => (
            <div key={`ask-${i}`} className="flex justify-between text-sm">
              <span className="text-trading-red font-mono">{ask.price} SOL</span>
              <span className="text-gray-400 font-mono">{ask.depth}</span>
              <span className="text-gray-400 font-mono">#{ask.slotNumber}</span>
            </div>
          ))}

          <div className="border-t border-gray-800 my-2"></div>

          {/* Show top 5 bids (buys) */}
          {orderbook.bids.slice(0, 5).map((bid: Order, i: number) => (
            <div key={`bid-${i}`} className="flex justify-between text-sm">
              <span className="text-trading-green font-mono">{bid.price} SOL</span>
              <span className="text-gray-400 font-mono">{bid.depth}</span>
              <span className="text-gray-400 font-mono">#{bid.slotNumber}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming Events */}
      <div className="glass rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Upcoming High-Demand Events</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-300">NFT Mint: Cosmic Cats</span>
            <span className="text-neon-cyan font-mono text-sm">2m</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-300">Oracle Push: Pyth Network</span>
            <span className="text-neon-cyan font-mono text-sm">4m</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-300">Liquidation Event</span>
            <span className="text-neon-cyan font-mono text-sm">8m</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default memo(TradingPanel)

