import type { ReactNode } from 'react'

interface Props {
  children: ReactNode
  style?: React.CSSProperties
  className?: string
  onClick?: (e: React.MouseEvent) => void
}

export default function Card({ children, style = {}, className, onClick }: Props) {
  return (
    <div
      className={className}
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 10,
        padding: 20,
        ...style,
      }}
      onClick={onClick}
    >
      {children}
    </div>
  )
}
