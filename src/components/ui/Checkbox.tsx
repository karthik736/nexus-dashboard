import { useRef, useEffect } from 'react'

interface Props {
  checked: boolean
  onChange: (checked: boolean) => void
  indeterminate?: boolean
}

export default function Checkbox({ checked, onChange, indeterminate }: Props) {
  const ref = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (ref.current) ref.current.indeterminate = !!indeterminate
  }, [indeterminate])

  return (
    <input
      ref={ref}
      type="checkbox"
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      style={{ accentColor: 'var(--accent)', width: 14, height: 14, cursor: 'pointer' }}
    />
  )
}
