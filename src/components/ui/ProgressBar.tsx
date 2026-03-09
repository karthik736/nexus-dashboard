interface Props {
  value: number          // 0–100
  color?: string
  height?: number
}

export default function ProgressBar({
  value, color = 'var(--accent)', height = 4,
}: Props) {
  return (
    <div
      style={{
        height,
        background: 'var(--border)',
        borderRadius: height / 2,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          height: '100%',
          width: `${Math.min(100, Math.max(0, value))}%`,
          background: color,
          borderRadius: height / 2,
          transition: 'width 0.4s ease',
          boxShadow: `0 0 8px ${color}66`,
        }}
      />
    </div>
  )
}
