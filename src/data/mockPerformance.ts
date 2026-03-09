import type { PerformancePoint } from '@/types'

// Deterministic seed-based random for consistent chart shapes
const seededRandom = (seed: number) => {
  const x = Math.sin(seed + 1) * 10000
  return x - Math.floor(x)
}

export const PERF_DATA: PerformancePoint[] = Array.from({ length: 30 }, (_, i) => ({
  date: new Date(2024, 9, i + 1).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  }),
  impressions: Math.floor(80000 + seededRandom(i) * 120000),
  clicks: Math.floor(2800 + seededRandom(i + 30) * 4200),
  conversions: Math.floor(120 + seededRandom(i + 60) * 280),
  spend: Math.floor(1200 + seededRandom(i + 90) * 2800),
}))
