import { RAIKU_API_URL } from '@/lib/config/realtime'

export interface Market {
    id: number
    name: string
    price: number
    change: number
    volume: string
    status: 'Active' | 'Upcoming'
}

// Mock data for fallback
const MOCK_MARKETS: Market[] = [
    { id: 1, name: 'Solana Slot #120,945', price: 0.0045, change: 2.4, volume: '1.2M', status: 'Active' },
    { id: 2, name: 'Solana Slot #120,946', price: 0.0046, change: -1.2, volume: '900K', status: 'Upcoming' },
    { id: 3, name: 'Solana Slot #120,947', price: 0.0048, change: 5.1, volume: '2.1M', status: 'Upcoming' },
    { id: 4, name: 'Solana Slot #120,948', price: 0.0044, change: -0.5, volume: '850K', status: 'Upcoming' },
    { id: 5, name: 'Solana Slot #120,949', price: 0.0047, change: 1.8, volume: '1.5M', status: 'Upcoming' },
    { id: 6, name: 'Solana Slot #120,950', price: 0.0049, change: 3.2, volume: '1.8M', status: 'Upcoming' },
]

export class MarketService {
    static async getMarkets(): Promise<Market[]> {
        try {
            const response = await fetch(`${RAIKU_API_URL}/markets`)
            if (!response.ok) {
                throw new Error('Failed to fetch markets')
            }
            return await response.json()
        } catch (error) {
            console.warn('Failed to fetch markets from API, using mock data:', error)
            return MOCK_MARKETS
        }
    }

    static async getMarketById(id: number): Promise<Market | undefined> {
        try {
            const response = await fetch(`${RAIKU_API_URL}/markets/${id}`)
            if (!response.ok) {
                throw new Error('Failed to fetch market')
            }
            return await response.json()
        } catch (error) {
            console.warn(`Failed to fetch market ${id} from API, using mock data:`, error)
            return MOCK_MARKETS.find(m => m.id === id)
        }
    }
}
