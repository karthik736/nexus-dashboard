import { useState, type ReactNode } from 'react'

type Variant = 'primary' | 'ghost' | 'danger' | 'success'

interface Props {
  children: ReactNode
  variant?: Variant
  onClick?: () => void
  disabled?: boolean
  small?: boolean
  style?: React.CSSProperties
}

const VARIANTS: Record<Variant, { default: React.CSSProperties; hover: React.CSSProperties }> = {
  primary: {
    default: { background: '#00D4FFDD', color: '#0A0C10', borderColor: '#00D4FF' },
    hover:   { background: '#00D4FF',   color: '#0A0C10', borderColor: '#00D4FF' },
  },
  ghost: {
    default: { background: 'transparent', color: '#8A95A8', borderColor: '#1E2430' },
    hover:   { background: '#1E2430',     color: '#8A95A8', borderColor: '#2A3340' },
  },
  danger: {
    default: { background: '#FF446622', color: '#FF4466', borderColor: '#FF446644' },
    hover:   { background: '#FF4466',   color: '#fff',    borderColor: '#FF4466'   },
  },
  success: {
    default: { background: '#00E5A022', color: '#00E5A0', borderColor: '#00E5A044' },
    hover:   { background: '#00E5A0',   color: '#0A0C10', borderColor: '#00E5A0'   },
  },
}

export default function Btn({
  children, variant = 'primary', onClick, disabled, small, style = {},
}: Props) {
  const [hovered, setHovered] = useState(false)
  const v = VARIANTS[variant]

  return (
    <button
      onClick={disabled ? undefined : onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        padding: small ? '5px 12px' : '8px 18px',
        borderRadius: 6, border: '1px solid transparent',
        fontFamily: 'var(--font-mono)',
        fontSize: small ? 11 : 13, fontWeight: 500, letterSpacing: '0.04em',
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'all 0.15s ease',
        opacity: disabled ? 0.45 : 1,
        ...(hovered && !disabled ? v.hover : v.default),
        ...style,
      }}
    >
      {children}
    </button>
  )
}
