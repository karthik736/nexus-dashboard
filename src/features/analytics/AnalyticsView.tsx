import { useMemo } from 'react'
import type { Campaign } from '@/types'
import { Card, ProgressBar } from '@/components/ui'
import Badge from '@/components/ui/Badge'
import LineChart from '@/components/charts/LineChart'
import { PERF_DATA } from '@/data/mockPerformance'
import { fmt } from '@/utils/format'

interface Props {
  campaigns: Campaign[]
}

export default function AnalyticsView({ campaigns }: Props) {
  const byChannel = useMemo(() => {
    const map: Record<string, { channel: string; spend: number; conversions: number; count: number }> = {}
    campaigns.forEach((c) => {
      if (!map[c.channel]) map[c.channel] = { channel: c.channel, spend: 0, conversions: 0, count: 0 }
      map[c.channel].spend       += c.spent
      map[c.channel].conversions += c.conversions
      map[c.channel].count       += 1
    })
    return Object.values(map).sort((a, b) => b.spend - a.spend)
  }, [campaigns])

  const maxSpend = Math.max(...byChannel.map((r) => r.spend), 1)

  const statuses = ['active', 'pending', 'processing', 'completed', 'failed'] as const

  return (
    <div>
      <h2 style={{ margin: '0 0 24px', fontFamily: 'var(--font-mono)', fontSize: 18, color: 'var(--text)' }}>
        Analytics Overview
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {/* Spend by channel */}
        <Card>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', marginBottom: 16, letterSpacing: '0.08em' }}>
            SPEND BY CHANNEL
          </div>
          {byChannel.map((r) => (
            <div key={r.channel} style={{ marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text)' }}>{r.channel}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--accent)' }}>{fmt.currency(r.spend)}</span>
              </div>
              <ProgressBar value={(r.spend / maxSpend) * 100} />
            </div>
          ))}
        </Card>

        {/* Clicks trend */}
        <Card>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', marginBottom: 16, letterSpacing: '0.08em' }}>
            30-DAY TREND — CLICKS
          </div>
          <LineChart data={PERF_DATA} metric="clicks" color="var(--success)" height={140} />
        </Card>

        {/* Conversion trend */}
        <Card>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', marginBottom: 16, letterSpacing: '0.08em' }}>
            30-DAY TREND — CONVERSIONS
          </div>
          <LineChart data={PERF_DATA} metric="conversions" color="var(--warning)" height={140} />
        </Card>

        {/* Status breakdown */}
        <Card>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', marginBottom: 16, letterSpacing: '0.08em' }}>
            CAMPAIGN STATUS BREAKDOWN
          </div>
          {statuses.map((s) => {
            const cnt = campaigns.filter(
              (c) => c.status === s || c.status === (s + '_optimistic')
            ).length
            return (
              <div key={s} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <Badge status={s} />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 16, color: 'var(--text)', fontWeight: 700 }}>
                  {cnt}
                </span>
              </div>
            )
          })}
        </Card>
      </div>
    </div>
  )
}
