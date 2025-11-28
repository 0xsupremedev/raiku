import { create } from 'zustand'

interface PreferencesState {
  theme: 'dark' | 'light'
  updateInterval: number
  showAnimations: boolean
  
  // Actions
  setTheme: (theme: 'dark' | 'light') => void
  setUpdateInterval: (interval: number) => void
  setShowAnimations: (show: boolean) => void
}

export const usePreferencesStore = create<PreferencesState>((set) => ({
  theme: 'dark',
  updateInterval: 300,
  showAnimations: true,
  
  setTheme: (theme) => set({ theme }),
  setUpdateInterval: (interval) => set({ updateInterval: interval }),
  setShowAnimations: (show) => set({ showAnimations: show }),
}))

