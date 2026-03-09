import type { Campaign } from '@/types'
import { Card } from '@/components/ui'
import { fmt } from '@/utils/format'

interface Props {
  campaigns: Campaign[]
}

export default function StatsOverview({ campaigns }: Props) {
  const active      = campaigns.filter((c) => c.status === 'active' || c.status === 'active_optimistic')
  const totalBudget = campaigns.reduce((s, c) => s + c.budget, 0)
  const totalSpent  = campaigns.reduce((s, c) => s + c.spent, 0)
  const totalConv   = campaigns.reduce((s, c) => s + c.conversions, 0)
  const activeCtr   = campaigns.filter((c) => c.ctr > 0)
  const avgCtr      = activeCtr.reduce((s, c) => s + c.ctr, 0) / (activeCtr.length || 1)
  const spentPct    = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0

  const Stat = ({
    label, value, sub, color = 'var(--text)',
  }: { label: string; value: string | number; sub?: string; color?: string }) => (
    <Card style={{ flex: 1, minWidth: 140 }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.1em', marginBottom: 8 }}>
        {label}
      </div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 24, fontWeight: 700, color }}>
        {value}
      </div>
      {sub && (
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
          {sub}
        </div>
      )}
    </Card>
  )

  return (
    <div style={{ display: 'flex', gap: 12, marginBottom: 24, flexWrap: 'wrap' }}>
      <Stat label="ACTIVE CAMPAIGNS" value={active.length} sub={`of ${campaigns.length} total`} color="var(--success)" />
      <Stat label="TOTAL BUDGET"     value={fmt.currency(totalBudget)} sub="all campaigns" />
      <Stat
        label="TOTAL SPEND"
        value={fmt.currency(totalSpent)}
        sub={`${fmt.pct(spentPct)} utilized`}
        color={spentPct > 85 ? 'var(--error)' : 'var(--accent)'}
      />
      <Stat label="TOTAL CONVERSIONS" value={fmt.num(totalConv)} sub="all time" color="var(--warning)" />
      <Stat
        label="AVG CTR"
        value={fmt.pct(avgCtr)}
        sub="across active"
        color={avgCtr > 3 ? 'var(--success)' : 'var(--text-soft)'}
      />
    </div>
  )
}
