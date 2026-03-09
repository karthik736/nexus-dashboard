import type { NavSection, Job } from '@/types'

const NAV_ITEMS: { id: NavSection; label: string; icon: string }[] = [
  { id: 'campaigns', label: 'Campaigns', icon: '◈' },
  { id: 'jobs',      label: 'Jobs',      icon: '⚙' },
  { id: 'analytics', label: 'Analytics', icon: '↗' },
  { id: 'settings',  label: 'Settings',  icon: '✦' },
]

interface Props {
  activeNav: NavSection
  onNav: (nav: NavSection) => void
  jobs: Job[]
}

export default function Sidebar({ activeNav, onNav, jobs }: Props) {
  const runningJobs = jobs.filter((j) => j.status === 'processing').length

  return (
    <div style={{
      width: 220,
      background: '#0D0F13',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      padding: '20px 0',
      flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{
        padding: '0 20px 24px',
        borderBottom: '1px solid var(--border)',
        marginBottom: 16,
      }}>
        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: 15, fontWeight: 700,
          color: 'var(--accent)', letterSpacing: '0.1em',
        }}>
          NEXUS
        </div>
        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: 10,
          color: 'var(--text-muted)', marginTop: 2, letterSpacing: '0.06em',
        }}>
          Campaign Intelligence
        </div>
      </div>

      {/* Nav items */}
      {NAV_ITEMS.map((item) => (
        <NavItem
          key={item.id}
          {...item}
          active={activeNav === item.id}
          onClick={() => onNav(item.id)}
          badge={item.id === 'jobs' && runningJobs > 0 ? runningJobs : undefined}
        />
      ))}

      {/* User */}
      <div style={{
        marginTop: 'auto',
        padding: '16px 20px',
        borderTop: '1px solid var(--border)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 30, height: 30, borderRadius: '50%',
            background: 'var(--accent-dim)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--accent)', fontSize: 13, fontWeight: 700,
          }}>
            S
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text)' }}>
              Sarah Chen
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)' }}>
              Admin
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function NavItem({
  id, label, icon, active, onClick, badge,
}: {
  id: string; label: string; icon: string
  active: boolean; onClick: () => void; badge?: number
}) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '10px 20px',
        background: active ? '#00D4FF11' : 'none',
        borderLeft: active ? '2px solid var(--accent)' : '2px solid transparent',
        border: 'none',
        cursor: 'pointer',
        color: active ? 'var(--accent)' : 'var(--text-muted)',
        fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 500,
        width: '100%', textAlign: 'left',
        transition: 'all 0.15s',
      }}
    >
      <span style={{ fontSize: 14 }}>{icon}</span>
      {label}
      {badge !== undefined && (
        <span style={{
          marginLeft: 'auto',
          background: 'var(--accent)', color: '#0A0C10',
          borderRadius: 10, padding: '1px 7px',
          fontSize: 10, fontWeight: 700,
        }}>
          {badge}
        </span>
      )}
    </button>
  )
}
