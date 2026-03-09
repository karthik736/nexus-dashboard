import { useState } from 'react'
import type { NavSection } from '@/types'
import { useAppStore } from '@/state/useAppStore'
import { AppContext }  from '@/state/AppContext'
import Sidebar        from '@/components/Sidebar'
import Notifications  from '@/components/Notifications'
import CampaignTable  from '@/features/campaigns/components/CampaignTable'
import CampaignDetail from '@/features/campaigns/components/CampaignDetail'
import StatsOverview  from '@/features/campaigns/components/StatsOverview'
import JobsPanel      from '@/features/jobs/JobsPanel'
import AnalyticsView  from '@/features/analytics/AnalyticsView'
import SettingsView   from '@/features/settings/SettingsView'

export default function App() {
  const store = useAppStore()
  const { state, dispatch, updateCampaignStatus, updateCampaign, createJob } = store

  const [nav, setNav]         = useState<NavSection>('campaigns')
  const [detailId, setDetailId] = useState<string | null>(null)

  const selectedCampaign = state.campaigns.find((c) => c.id === detailId)

  const handleSelect = (id: string) => {
    setDetailId(id)
    setNav('campaigns')
  }

  const handleNav = (section: NavSection) => {
    setNav(section)
    setDetailId(null)
  }

  return (
    <AppContext.Provider value={store}>
      <div style={{ display: 'flex', height: '100vh', background: 'var(--bg)', overflow: 'hidden' }}>
        <Sidebar activeNav={nav} onNav={handleNav} jobs={state.jobs} />

        <main style={{ flex: 1, overflowY: 'auto', padding: 28 }}>
          {/* ── Campaigns list ─────────────────────────────────── */}
          {nav === 'campaigns' && !detailId && (
            <div className="animate-fade-in">
              <div style={{ marginBottom: 20 }}>
                <h1 style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: 20, fontWeight: 700, color: 'var(--text)' }}>
                  Campaigns
                </h1>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
                  Manage and monitor all campaign activity
                </div>
              </div>
              <StatsOverview campaigns={state.campaigns} />
              <CampaignTable
                campaigns={state.campaigns}
                onSelect={handleSelect}
                onStatusChange={updateCampaignStatus}
              />
            </div>
          )}

          {/* ── Campaign detail ─────────────────────────────────── */}
          {nav === 'campaigns' && detailId && selectedCampaign && (
            <CampaignDetail
              campaign={selectedCampaign}
              onBack={() => setDetailId(null)}
              onSave={updateCampaign}
              onCreateJob={createJob}
            />
          )}

          {/* ── Jobs ────────────────────────────────────────────── */}
          {nav === 'jobs' && (
            <div className="animate-fade-in" style={{ maxWidth: 700 }}>
              <div style={{ marginBottom: 20 }}>
                <h1 style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: 20, fontWeight: 700, color: 'var(--text)' }}>
                  Job Queue
                </h1>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>
                  Monitor asynchronous job execution
                </div>
              </div>
              <JobsPanel jobs={state.jobs} onCreateJob={createJob} />
            </div>
          )}

          {/* ── Analytics ───────────────────────────────────────── */}
          {nav === 'analytics' && (
            <div className="animate-fade-in">
              <AnalyticsView campaigns={state.campaigns} />
            </div>
          )}

          {/* ── Settings ────────────────────────────────────────── */}
          {nav === 'settings' && (
            <div className="animate-fade-in">
              <SettingsView />
            </div>
          )}
        </main>

        <Notifications
          notifications={state.notifications}
          onDismiss={(id) => dispatch({ type: 'DISMISS_NOTIFICATION', id })}
        />
      </div>
    </AppContext.Provider>
  )
}
