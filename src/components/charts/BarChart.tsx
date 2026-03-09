import type { PerformancePoint } from '@/types'

interface Props {
  data: PerformancePoint[]
  metric: keyof Omit<PerformancePoint, 'date'>
  color?: string
  height?: number
  lastN?: number
}

export default function BarChart({
  data, metric, color = 'var(--accent)', height = 80, lastN = 14,
}: Props) {
  const slice = data.slice(-lastN)
  const values = slice.map((d) => d[metric] as number)
  const max = Math.max(...values) || 1

  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height }}>
      {values.map((v, i) => (
        <div
          key={i}
          style={{
            flex: 1,
            height: `${(v / max) * 100}%`,
            background: `${color}88`,
            borderRadius: '2px 2px 0 0',
            transition: 'height 0.3s ease',
            borderTop: `1px solid ${color}`,
          }}
        />
      ))}
    </div>
  )
}
