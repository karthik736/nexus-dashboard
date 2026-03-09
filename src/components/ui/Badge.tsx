import type { CampaignStatus, JobStatus } from '@/types'

type Status = CampaignStatus | JobStatus

interface BadgeConfig {
  color: string
  bg: string
  label: string
  glow: boolean
}

const CONFIG: Record<string, BadgeConfig> = {
  active:               { color: '#00E5A0', bg: '#00E5A011', label: 'Active',      glow: true },
  pending:              { color: '#FFB700', bg: '#FFB70011', label: 'Pending',     glow: false },
  processing:           { color: '#00D4FF', bg: '#00D4FF11', label: 'Processing',  glow: true },
  completed:            { color: '#8A95A8', bg: '#8A95A811', label: 'Completed',   glow: false },
  failed:               { color: '#FF4466', bg: '#FF446611', label: 'Failed',      glow: false },
  active_optimistic:    { color: '#00E5A0', bg: '#00E5A011', label: 'Active…',     glow: true },
  pending_optimistic:   { color: '#FFB700', bg: '#FFB70011', label: 'Pending…',    glow: false },
  processing_optimistic:{ color: '#00D4FF', bg: '#00D4FF11', label: 'Processing…', glow: true },
}

interface Props {
  status: Status
}

export default function Badge({ status }: Props) {
  const c = CONFIG[status] ?? CONFIG.pending

  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: '3px 10px', borderRadius: 20,
      fontSize: 11, fontWeight: 600, letterSpacing: '0.06em',
      color: c.color, background: c.bg,
      border: `1px solid ${c.color}33`,
      fontFamily: 'var(--font-mono)',
    }}>
      <span style={{
        width: 5, height: 5, borderRadius: '50%',
        background: c.color,
        boxShadow: c.glow ? `0 0 6px ${c.color}` : 'none',
      }} />
      {c.label}
    </span>
  )
}
