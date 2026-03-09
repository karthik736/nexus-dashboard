import type { PerformancePoint } from '@/types'

interface Props {
  data: PerformancePoint[]
  metric: keyof Omit<PerformancePoint, 'date'>
  color?: string
  height?: number
}

export default function LineChart({
  data, metric, color = 'var(--accent)', height = 120,
}: Props) {
  const values = data.map((d) => d[metric] as number)
  const min = Math.min(...values)
  const max = Math.max(...values)
  const range = max - min || 1
  const W = 600
  const H = height

  const pts: [number, number][] = values.map((v, i) => [
    (i / (values.length - 1)) * W,
    H - ((v - min) / range) * (H - 16) - 8,
  ])

  const linePath = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x},${y}`).join(' ')
  const areaPath = `${linePath} L${W},${H} L0,${H} Z`
  const gradId = `grad-${metric}`

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      style={{ width: '100%', height: H, display: 'block' }}
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0"   />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#${gradId})`} />
      <path d={linePath} stroke={color} strokeWidth="2" fill="none"
        strokeLinecap="round" strokeLinejoin="round" />
      {pts.filter((_, i) => i % 5 === 0).map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3" fill={color} />
      ))}
    </svg>
  )
}
