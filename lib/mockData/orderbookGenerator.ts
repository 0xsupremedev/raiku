import { Order, OrderBook } from '@/stores/marketStore'

export function generateOrderbook(currentPrice: number): OrderBook {
  const baseSlot = 120000
  const bids: Order[] = []
  const asks: Order[] = []
  
  // Generate bids (below current price)
  for (let i = 0; i < 5; i++) {
    const priceOffset = (5 - i) * 0.00001
    const price = (currentPrice - priceOffset).toFixed(5)
    const depth = Math.round((50 + Math.random() * 100) * 1000) // 50K-150K
    const slotNumber = baseSlot + i
    
    bids.push({
      price,
      depth: `${Math.round(depth / 1000)}K`,
      slotNumber: `#${slotNumber}`,
    })
  }
  
  // Generate asks (above current price)
  for (let i = 0; i < 5; i++) {
    const priceOffset = (i + 1) * 0.00001
    const price = (currentPrice + priceOffset).toFixed(5)
    const depth = Math.round((50 + Math.random() * 100) * 1000) // 50K-150K
    const slotNumber = baseSlot + 50 + i
    
    asks.push({
      price,
      depth: `${Math.round(depth / 1000)}K`,
      slotNumber: `#${slotNumber}`,
    })
  }
  
  // Calculate spread
  const bestBid = parseFloat(bids[0].price)
  const bestAsk = parseFloat(asks[0].price)
  const spread = ((bestAsk - bestBid) / bestBid) * 100
  
  return {
    bids,
    asks,
    spread: Number(spread.toFixed(2)),
  }
}

export function updateOrderbook(orderbook: OrderBook, currentPrice: number): OrderBook {
  // Slightly modify existing orderbook to simulate real-time updates
  const updatedBids = orderbook.bids.map((bid, idx) => {
    const priceChange = (Math.random() - 0.5) * 0.00001
    const newPrice = Math.max(0.001, parseFloat(bid.price) + priceChange)
    const depthChange = Math.round((Math.random() - 0.5) * 20000)
    const newDepth = Math.max(10000, parseInt(bid.depth.replace('K', '')) * 1000 + depthChange)
    
    return {
      ...bid,
      price: newPrice.toFixed(5),
      depth: `${Math.round(newDepth / 1000)}K`,
    }
  })
  
  const updatedAsks = orderbook.asks.map((ask, idx) => {
    const priceChange = (Math.random() - 0.5) * 0.00001
    const newPrice = Math.max(0.001, parseFloat(ask.price) + priceChange)
    const depthChange = Math.round((Math.random() - 0.5) * 20000)
    const newDepth = Math.max(10000, parseInt(ask.depth.replace('K', '')) * 1000 + depthChange)
    
    return {
      ...ask,
      price: newPrice.toFixed(5),
      depth: `${Math.round(newDepth / 1000)}K`,
    }
  })
  
  // Recalculate spread
  const bestBid = parseFloat(updatedBids[0].price)
  const bestAsk = parseFloat(updatedAsks[0].price)
  const spread = ((bestAsk - bestBid) / bestBid) * 100
  
  return {
    bids: updatedBids,
    asks: updatedAsks,
    spread: Number(spread.toFixed(2)),
  }
}

