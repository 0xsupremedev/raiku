export interface CongestionData {
  time: string
  load: number
}

export interface LiquidityData {
  price: string
  amount: number
}

export function generateCongestionForecast(): CongestionData[] {
  const times = ['4m', '8m', '12m', '15m', '30m']
  const baseLoad = 30
  
  return times.map((time) => {
    // Simulate increasing congestion over time
    const timeIndex = times.indexOf(time)
    const trend = timeIndex * 10
    const variation = (Math.random() - 0.5) * 15
    
    return {
      time,
      load: Math.max(0, Math.min(100, baseLoad + trend + variation)),
    }
  })
}

export function generateMEVRisk(): number {
  // MEV risk between 20-80, with slight random variation
  const baseRisk = 50
  const variation = (Math.random() - 0.5) * 30
  
  return Math.max(20, Math.min(80, Math.round(baseRisk + variation)))
}

export function generateLiquidity(): LiquidityData[] {
  const prices = ['0.0040', '0.0042', '0.0044', '0.0046', '0.0048']
  
  return prices.map((price) => {
    const baseAmount = 80
    const variation = (Math.random() - 0.5) * 50
    
    return {
      price,
      amount: Math.max(20, Math.round(baseAmount + variation)),
    }
  })
}

export function updateAnalytics(
  congestion: CongestionData[],
  mevRisk: number,
  liquidity: LiquidityData[]
) {
  // Update congestion with slight variations
  const updatedCongestion = congestion.map((data) => ({
    ...data,
    load: Math.max(0, Math.min(100, data.load + Math.round((Math.random() - 0.5) * 5))),
  }))
  
  // Update MEV risk
  const updatedMEVRisk = Math.max(20, Math.min(80, mevRisk + Math.round((Math.random() - 0.5) * 3)))
  
  // Update liquidity
  const updatedLiquidity = liquidity.map((data) => ({
    ...data,
    amount: Math.max(10, data.amount + Math.round((Math.random() - 0.5) * 10)),
  }))
  
  return {
    congestion: updatedCongestion,
    mevRisk: updatedMEVRisk,
    liquidity: updatedLiquidity,
  }
}

