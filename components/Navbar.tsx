'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import { useWalletStore } from '@/stores/walletStore'
import dynamic from 'next/dynamic'

// Dynamically import WalletMultiButton to avoid SSR hydration issues
const WalletMultiButton = dynamic(
  async () => (await import('@solana/wallet-adapter-react-ui')).WalletMultiButton,
  { 
    ssr: false,
    loading: () => (
      <div className="bg-neon-gradient px-6 py-2 rounded-lg font-medium text-white">
        Connect Wallet
      </div>
    )
  }
)

export default function Navbar() {
  const { publicKey, connected } = useWallet()
  const { setConnected, setDisconnected } = useWalletStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    // Sync wallet adapter state with our store
    if (connected && publicKey) {
      setConnected(
        publicKey.toString(),
        'Connected Wallet'
      )
    } else if (!connected) {
      setDisconnected()
    }
  }, [connected, publicKey, setConnected, setDisconnected])

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-obsidian/80 backdrop-blur-lg border-b border-neon-purple/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-neon-gradient rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">R</span>
            </div>
            <span className="text-white font-semibold text-lg hidden sm:block">
              Raiku
            </span>
            <span className="text-gray-400 text-sm hidden md:block">Blockspace Stock Market</span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/dashboard" className="text-gray-300 hover:text-neon-cyan transition-colors">
              Dashboard
            </Link>
            <Link href="/markets" className="text-gray-300 hover:text-neon-cyan transition-colors">
              Markets
            </Link>
            <Link href="/timeline" className="text-gray-300 hover:text-neon-cyan transition-colors">
              Slot Timeline
            </Link>
            <Link href="/reservations" className="text-gray-300 hover:text-neon-cyan transition-colors">
              My Reservations
            </Link>
            <Link href="/docs" className="text-gray-300 hover:text-neon-cyan transition-colors">
              Docs
            </Link>
          </div>

          {/* Wallet Connect Button - Using original adapter UI */}
          {mounted && (
            <WalletMultiButton className="!bg-neon-gradient !text-white !rounded-lg !font-medium hover:!opacity-90 !transition-opacity" />
          )}
        </div>
      </div>
    </nav>
  )
}

