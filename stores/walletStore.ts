import { create } from 'zustand'

interface WalletState {
  isConnected: boolean
  address: string | null
  walletName: string | null
  
  // Actions
  setConnected: (address: string, walletName: string) => void
  setDisconnected: () => void
}

export const useWalletStore = create<WalletState>((set) => ({
  isConnected: false,
  address: null,
  walletName: null,
  
  setConnected: (address, walletName) => set({
    isConnected: true,
    address,
    walletName,
  }),
  
  setDisconnected: () => set({
    isConnected: false,
    address: null,
    walletName: null,
  }),
}))

