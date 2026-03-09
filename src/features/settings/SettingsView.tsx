import { useState } from 'react'
import { Card, Input, Select, Btn } from '@/components/ui'
import { useApp } from '@/state/AppContext'

const TZ_OPTIONS = ['UTC', 'America/New_York', 'America/Los_Angeles', 'Europe/London', 'Asia/Tokyo'].map(
  (v) => ({ value: v, label: v })
)

export default function SettingsView() {
  const { notify } = useApp()
  const [org, setOrg]   = useState('Acme Corporation')
  const [tz, setTz]     = useState('UTC')
  const [email, setEmail] = useState('sarah.chen@acme.com')

  return (
    <div style={{ maxWidth: 560 }}>
      <h2 style={{ margin: '0 0 24px', fontFamily: 'var(--font-mono)', fontSize: 18, color: 'var(--text)' }}>
        Settings
      </h2>

      <Card style={{ marginBottom: 16 }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', marginBottom: 16, letterSpacing: '0.08em' }}>
          WORKSPACE
        </div>
        <div style={{ marginBottom: 14 }}>
          <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', marginBottom: 6 }}>
            ORGANIZATION NAME
          </label>
          <Input value={org} onChange={setOrg} />
        </div>
        <div style={{ marginBottom: 14 }}>
          <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', marginBottom: 6 }}>
            ADMIN EMAIL
          </label>
          <Input value={email} onChange={setEmail} />
        </div>
        <div style={{ marginBottom: 20 }}>
          <label style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', marginBottom: 6 }}>
            TIME ZONE
          </label>
          <Select value={tz} onChange={setTz} options={TZ_OPTIONS} style={{ width: '100%' }} />
        </div>
        <Btn variant="primary" onClick={() => notify('Settings saved', 'success')}>
          Save Settings
        </Btn>
      </Card>

      <Card>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', marginBottom: 16, letterSpacing: '0.08em' }}>
          DANGER ZONE
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-soft)', marginBottom: 12 }}>
          Permanently delete all campaign data and reset the workspace.
        </div>
        <Btn variant="danger" onClick={() => notify('This action is disabled in demo mode', 'warning')}>
          Reset Workspace
        </Btn>
      </Card>
    </div>
  )
}
