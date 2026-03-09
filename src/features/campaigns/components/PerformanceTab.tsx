import { useState, useEffect } from 'react'
import type { Campaign, PerformancePoint } from '@/types'
import { Btn, Card, Spinner } from '@/components/ui'
import LineChart from '@/components/charts/LineChart'
import BarChart from '@/components/charts/BarChart'
import { PERF_DATA } from '@/data/mockPerformance'
import { simulateDelay, simulateError, CHART_LOAD_DELAY_MS, CHART_ERROR_RATE } from '@/data/serviceLayer'
import { fmt } from '@/utils/format'

type Metric = keyof Omit<PerformancePoint, 'date'>

const METRICS: { key: Metric; label: string; color: string }[] = [
  { key: 'impressions', label: 'Impressions', color: 'var(--accent)' },
  { key: 'clicks',      label: 'Clicks',      color: 'var(--success)' },
  { key: 'conversions', label: 'Conversions', color: 'var(--warning)' },
  { key: 'spend',       label: 'Spend',       color: '#FF7A50' },
]

interface Props {
  campaign: Campaign
}

export default function PerformanceTab({ campaign }: Props) {
  const [metric, setMetric]   = useState<Metric>('impressions')
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(false)
  const [data, setData]       = useState<PerformancePoint[] | null>(null)

  const load = () => {
    setLoading(true); setError(false); setData(null)
    simulateDelay(CHART_LOAD_DELAY_MS).then(() => {
      if (simulateError(CHART_ERROR_RATE)) { setError(true); setLoading(false); return }
      setData(PERF_DATA)
      setLoading(false)
    })
  }

  useEffect(() => { load() }, [campaign.id]) // eslint-disable-line react-hooks/exhaustive-deps

  const spentPct = campaign.budget > 0 ? (campaign.spent / campaign.budget) * 100 : 0
  const activeMetric = METRICS.find((m) => m.key === metric)!

  const StatCard = ({
    label, value, sub, color = 'var(--text)',
  }: { label: string; value: string; sub?: string; color?: string }) => (
    <Card style={{ flex: 1, minWidth: 120 }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', marginBottom: 8, letterSpacing: '0.1em' }}>
        {label}
      </div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 22, fontWeight: 700, color }}>{value}</div>
      {sub && <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', marginTop: 3 }}>{sub}</div>}
    </Card>
  )

  return (
    <div>
      {/* Stat cards */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
        <StatCard label="TOTAL IMPRESSIONS" value={fmt.num(campaign.impressions)} sub="30-day window"        color="var(--accent)"  />
        <StatCard label="TOTAL CLICKS"      value={fmt.num(campaign.clicks)}      sub={`CTR ${fmt.pct(campaign.ctr)}`} color="var(--success)" />
        <StatCard label="CONVERSIONS"       value={fmt.num(campaign.conversions)} sub="all time"             color="var(--warning)" />
        <StatCard
          label="BUDGET USED"
          value={fmt.pct(spentPct)}
          sub={fmt.currency(campaign.spent)}
          color={spentPct > 90 ? 'var(--error)' : 'var(--text)'}
        />
      </div>

      {/* Metric selector */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        {METRICS.map((m) => (
          <Btn key={m.key} variant={metric === m.key ? 'primary' : 'ghost'} small onClick={() => setMetric(m.key)}>
            {m.label}
          </Btn>
        ))}
        <Btn variant="ghost" small onClick={load}>↻ Refresh</Btn>
      </div>

      {/* Chart area */}
      <Card style={{ minHeight: 180 }}>
        {loading && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 160 }}>
            <Spinner label="Loading metrics…" />
          </div>
        )}

        {error && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 160, gap: 12 }}>
            <span style={{ fontSize: 28 }}>⚡</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--error)' }}>
              Failed to load performance data
            </span>
            <Btn variant="ghost" small onClick={load}>Retry</Btn>
          </div>
        )}

        {data && campaign.impressions === 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 160, gap: 8 }}>
            <span style={{ fontSize: 28 }}>📭</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)' }}>
              No performance data yet — campaign hasn't started.
            </span>
          </div>
        )}

        {data && campaign.impressions > 0 && (
          <>
            <LineChart data={data} metric={metric} color={activeMetric.color} height={140} />
            <div style={{ marginTop: 16 }}>
              <BarChart data={data} metric={metric} color={activeMetric.color} height={50} />
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', marginTop: 4 }}>
                Last 14 days
              </div>
            </div>
          </>
        )}
      </Card>
    </div>
  )
}
