import { useSecurityStore } from '@/stores/securityStore'
import { useMarketStore } from '@/stores/marketStore'

export interface MEVRiskFactors {
  transactionVolume: number
  priceVolatility: number
  recentMEVEvents: number
  networkCongestion: number
  slotCompetition: number
}

export function calculateMEVRisk(factors: MEVRiskFactors): {
  score: number
  level: 'low' | 'medium' | 'high' | 'critical'
} {
  // Weighted risk calculation
  const weights = {
    transactionVolume: 0.2,
    priceVolatility: 0.25,
    recentMEVEvents: 0.3,
    networkCongestion: 0.15,
    slotCompetition: 0.1,
  }
  
  const score = Math.min(100, Math.max(0,
    factors.transactionVolume * weights.transactionVolume +
    factors.priceVolatility * weights.priceVolatility +
    factors.recentMEVEvents * weights.recentMEVEvents +
    factors.networkCongestion * weights.networkCongestion +
    factors.slotCompetition * weights.slotCompetition
  ))
  
  let level: 'low' | 'medium' | 'high' | 'critical'
  if (score < 30) {
    level = 'low'
  } else if (score < 60) {
    level = 'medium'
  } else if (score < 80) {
    level = 'high'
  } else {
    level = 'critical'
  }
  
  return { score: Math.round(score), level }
}

export function updateMEVRisk() {
  const marketState = useMarketStore.getState()
  const securityState = useSecurityStore.getState()
  
  // Calculate risk factors from current market state
  const factors: MEVRiskFactors = {
    transactionVolume: Math.min(100, (marketState.volume / 2000000) * 100),
    priceVolatility: Math.min(100, Math.abs(marketState.priceChangePercent) * 10),
    recentMEVEvents: securityState.mevAttackDetected ? 80 : 20,
    networkCongestion: marketState.analytics.congestion.length > 0
      ? marketState.analytics.congestion[marketState.analytics.congestion.length - 1].load
      : 50,
    slotCompetition: marketState.orderbook.bids.length + marketState.orderbook.asks.length > 10 ? 70 : 30,
  }
  
  const { score, level } = calculateMEVRisk(factors)
  
  useSecurityStore.getState().updateMEVRisk(level, score)
  
  // Detect MEV attacks
  if (score > 75 || factors.recentMEVEvents > 70) {
    useSecurityStore.getState().setMEVAttack(true, `risk-${Date.now()}`)
  } else {
    useSecurityStore.getState().setMEVAttack(false)
  }
}

