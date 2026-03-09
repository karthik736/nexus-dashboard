import type { Notification, NotificationType } from '@/types'

const TYPE_COLOR: Record<NotificationType, string> = {
  success: '#00E5A0',
  error:   '#FF4466',
  info:    '#00D4FF',
  warning: '#FFB700',
}

const TYPE_ICON: Record<NotificationType, string> = {
  success: '✓',
  error:   '✗',
  info:    '●',
  warning: '⚠',
}

interface Props {
  notifications: Notification[]
  onDismiss: (id: string) => void
}

export default function Notifications({ notifications, onDismiss }: Props) {
  return (
    <div style={{
      position: 'fixed', top: 20, right: 20, zIndex: 9999,
      display: 'flex', flexDirection: 'column', gap: 8,
    }}>
      {notifications.map((n) => {
        const c = TYPE_COLOR[n.type]
        return (
          <div
            key={n.id}
            className="animate-slide-in"
            style={{
              background: '#161A22',
              border: `1px solid ${c}44`,
              borderLeft: `3px solid ${c}`,
              borderRadius: 8,
              padding: '10px 16px',
              color: 'var(--text)',
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              minWidth: 280,
              maxWidth: 380,
              boxShadow: `0 4px 24px rgba(0,0,0,0.5), 0 0 12px ${c}22`,
            }}
          >
            <span style={{ color: c, fontWeight: 700 }}>{TYPE_ICON[n.type]}</span>
            <span style={{ flex: 1 }}>{n.msg}</span>
            <button
              onClick={() => onDismiss(n.id)}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: 'var(--text-muted)', fontSize: 16, padding: 0, lineHeight: 1,
              }}
            >
              ×
            </button>
          </div>
        )
      })}
    </div>
  )
}
