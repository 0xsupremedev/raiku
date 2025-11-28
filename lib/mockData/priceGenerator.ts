import { PriceData } from '@/stores/marketStore'

// Generate realistic price movements using random walk with mean reversion
export function generatePriceUpdate(
  currentPrice: number,
  basePrice: number = 0.0045
): { price: number; volume: number } {
  // Random walk with slight mean reversion
  const volatility = 0.0001 // 0.01% volatility per update
  const meanReversion = 0.1 // Strength of mean reversion
  
  const randomChange = (Math.random() - 0.5) * 2 * volatility
  const meanReversionForce = (basePrice - currentPrice) * meanReversion * 0.001
  
  const newPrice = Math.max(0.001, currentPrice + randomChange + meanReversionForce)
  
  // Generate volume (higher volume on larger price moves)
  const priceChange = Math.abs(newPrice - currentPrice)
  const baseVolume = 1000000
  const volumeMultiplier = 1 + (priceChange / currentPrice) * 10
  const volume = baseVolume * volumeMultiplier * (0.8 + Math.random() * 0.4)
  
  return {
    price: Number(newPrice.toFixed(6)),
    volume: Math.round(volume),
  }
}

export function generatePriceHistory(
  count: number = 30,
  basePrice: number = 0.0045
): PriceData[] {
  const history: PriceData[] = []
  let currentPrice = basePrice
  const now = Date.now()
  
  for (let i = count - 1; i >= 0; i--) {
    const update = generatePriceUpdate(currentPrice, basePrice)
    currentPrice = update.price
    
    history.push({
      timestamp: now - i * 60000, // 1 minute intervals
      price: update.price,
      volume: update.volume,
    })
  }
  
  return history
}

