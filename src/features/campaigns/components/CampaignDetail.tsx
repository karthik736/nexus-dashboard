import { useState } from 'react'
import type { Campaign } from '@/types'
import { Btn } from '@/components/ui'
import Badge from '@/components/ui/Badge'
import OverviewTab     from './OverviewTab'
import AssetsTab       from './AssetsTab'
import PerformanceTab  from './PerformanceTab'

type Tab = 'overview' | 'assets' | 'performance'

const TABS: { id: Tab; label: string }[] = [
  { id: 'overview',     label: 'Overview'     },
  { id: 'assets',       label: 'Assets'       },
  { id: 'performance',  label: 'Performance'  },
]

interface Props {
  campaign: Campaign
  onBack: () => void
  onSave: (id: string, data: Partial<Campaign>) => Promise<boolean>
  onCreateJob: (name: string, campaignId: string) => Promise<void>
}

export default function CampaignDetail({ campaign, onBack, onSave, onCreateJob }: Props) {
  const [tab, setTab] = useState<Tab>('overview')

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
        <Btn variant="ghost" onClick={onBack}>← Back</Btn>
        <div style={{ flex: 1 }}>
          <h2 style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: 18, color: 'var(--text)' }}>
            {campaign.name}
          </h2>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
            {campaign.channel} · {campaign.owner}
          </div>
        </div>
        <Badge status={campaign.status} />
        <Btn
          variant="ghost"
          small
          onClick={() => onCreateJob(`Export - ${campaign.name.slice(0, 24)}`, campaign.id)}
        >
          + Export Job
        </Btn>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', borderBottom: '1px solid var(--border)', marginBottom: 24 }}>
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{
              padding: '10px 20px', background: 'none', border: 'none',
              borderBottom: tab === t.id ? '2px solid var(--accent)' : '2px solid transparent',
              color: tab === t.id ? 'var(--accent)' : 'var(--text-muted)',
              cursor: 'pointer', fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 500,
              transition: 'all 0.15s',
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {tab === 'overview'    && <OverviewTab    campaign={campaign} onSave={onSave} />}
      {tab === 'assets'      && <AssetsTab      campaign={campaign} />}
      {tab === 'performance' && <PerformanceTab campaign={campaign} />}
    </div>
  )
}
