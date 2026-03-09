export const fmt = {
  num: (n: number): string => {
    if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M'
    if (n >= 1_000) return (n / 1_000).toFixed(0) + 'K'
    return n.toString()
  },
  currency: (n: number): string => '$' + n.toLocaleString(),
  pct: (n: number): string => n.toFixed(2) + '%',
  date: (s: string): string =>
    new Date(s).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
}
