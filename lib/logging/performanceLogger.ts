import { getLogger } from './logger'

export interface PerformanceMetric {
  name: string
  duration: number // milliseconds
  timestamp: number
  metadata?: Record<string, unknown>
}

class PerformanceLogger {
  private logger = getLogger()
  private metrics: PerformanceMetric[] = []
  private maxMetrics = 1000
  
  log(name: string, duration: number, metadata?: Record<string, unknown>) {
    const metric: PerformanceMetric = {
      name,
      duration,
      timestamp: Date.now(),
      metadata,
    }
    
    this.metrics.push(metric)
    
    // Keep only last N metrics
    if (this.metrics.length > this.maxMetrics) {
      this.metrics.shift()
    }
    
    // Log slow operations
    if (duration > 1000) {
      this.logger.warn(`[PERF] Slow operation: ${name} took ${duration}ms`, metadata)
    }
  }
  
  time(name: string): () => void {
    const start = performance.now()
    
    return () => {
      const duration = performance.now() - start
      this.log(name, duration)
    }
  }
  
  async timeAsync<T>(name: string, fn: () => Promise<T>): Promise<T> {
    const end = this.time(name)
    try {
      const result = await fn()
      end()
      return result
    } catch (error) {
      end()
      throw error
    }
  }
  
  getMetrics(name?: string, limit?: number): PerformanceMetric[] {
    let filtered = name ? this.metrics.filter(m => m.name === name) : this.metrics
    if (limit) {
      filtered = filtered.slice(-limit)
    }
    return filtered
  }
  
  getAverageDuration(name: string): number {
    const metrics = this.metrics.filter(m => m.name === name)
    if (metrics.length === 0) return 0
    
    const sum = metrics.reduce((acc, m) => acc + m.duration, 0)
    return sum / metrics.length
  }
  
  clear() {
    this.metrics = []
  }
}

// Singleton instance
let performanceLoggerInstance: PerformanceLogger | null = null

export function getPerformanceLogger(): PerformanceLogger {
  if (!performanceLoggerInstance) {
    performanceLoggerInstance = new PerformanceLogger()
  }
  return performanceLoggerInstance
}

