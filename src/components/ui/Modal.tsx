import type { ReactNode } from 'react'
import Card from './Card'

interface Props {
  children: ReactNode
  onClose: () => void
}

export default function Modal({ children, onClose }: Props) {
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.6)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 1000,
        backdropFilter: 'blur(2px)',
      }}
    >
      <Card
        onClick={(e: React.MouseEvent) => e.stopPropagation()}
        style={{ width: 380, maxWidth: '90vw' }}
      >
        {children}
      </Card>
    </div>
  )
}
