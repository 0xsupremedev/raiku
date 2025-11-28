'use client'

import { useMemo, ReactNode, useEffect, useState } from 'react'
import { ConnectionProvider, WalletProvider as SolanaWalletProvider } from '@solana/wallet-adapter-react'
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base'
import { WalletModalProvider } from '@solana/wallet-adapter-react-ui'
import { clusterApiUrl } from '@solana/web3.js'
import type { Adapter } from '@solana/wallet-adapter-base'

// Import wallet adapter CSS
import '@solana/wallet-adapter-react-ui/styles.css'

interface WalletProviderProps {
  children: ReactNode
}

export default function WalletProvider({ children }: WalletProviderProps) {
  // Use mainnet-beta or devnet
  const network = WalletAdapterNetwork.Mainnet
  const endpoint = useMemo(() => clusterApiUrl(network), [network])
  
  const [wallets, setWallets] = useState<Adapter[]>([])

  // Initialize wallet adapters dynamically to avoid SSR issues
  useEffect(() => {
    async function loadWallets() {
      try {
        const walletAdapters = await import('@solana/wallet-adapter-wallets')
        const walletList: Adapter[] = []
        
        // Phantom and Solflare are always available
        if (walletAdapters.PhantomWalletAdapter) {
          walletList.push(new walletAdapters.PhantomWalletAdapter())
        }
        if (walletAdapters.SolflareWalletAdapter) {
          walletList.push(new walletAdapters.SolflareWalletAdapter())
        }
        
        // BackpackWalletAdapter - check if available
        try {
          if (walletAdapters.BackpackWalletAdapter) {
            walletList.push(new walletAdapters.BackpackWalletAdapter())
          }
        } catch (e) {
          console.warn('BackpackWalletAdapter not available:', e)
        }
        
        // LedgerWalletAdapter - may need special handling
        try {
          // Ledger might be in a separate package or need transport
          // For now, skip if not available
          if (walletAdapters.LedgerWalletAdapter) {
            walletList.push(new walletAdapters.LedgerWalletAdapter())
          }
        } catch (e) {
          console.warn('LedgerWalletAdapter not available:', e)
        }
        
        setWallets(walletList)
      } catch (error) {
        console.error('Error loading wallet adapters:', error)
        // Fallback: at least try to load Phantom
        try {
          const walletAdapters = await import('@solana/wallet-adapter-wallets')
          setWallets([
            new walletAdapters.PhantomWalletAdapter(),
            new walletAdapters.SolflareWalletAdapter(),
          ])
        } catch (fallbackError) {
          console.error('Fallback wallet loading failed:', fallbackError)
        }
      }
    }
    
    loadWallets()
  }, [])

  // Don't render until wallets are loaded
  if (wallets.length === 0) {
    return <div>{children}</div>
  }

  return (
    <ConnectionProvider endpoint={endpoint}>
      <SolanaWalletProvider wallets={wallets} autoConnect>
        <WalletModalProvider>{children}</WalletModalProvider>
      </SolanaWalletProvider>
    </ConnectionProvider>
  )
}

