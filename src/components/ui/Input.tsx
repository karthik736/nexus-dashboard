interface Props {
  value: string | number
  onChange: (value: string) => void
  placeholder?: string
  type?: string
  style?: React.CSSProperties
  hasError?: boolean
}

export default function Input({
  value, onChange, placeholder, type = 'text', style = {}, hasError,
}: Props) {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      style={{
        background: 'var(--surface)',
        border: `1px solid ${hasError ? 'var(--error)' : 'var(--border)'}`,
        borderRadius: 6,
        padding: '8px 12px',
        color: 'var(--text)',
        fontFamily: 'var(--font-mono)',
        fontSize: 13,
        outline: 'none',
        width: '100%',
        transition: 'border-color 0.15s',
        ...style,
      }}
      onFocus={(e) => { if (!hasError) e.currentTarget.style.borderColor = 'var(--accent)' }}
      onBlur={(e)  => { if (!hasError) e.currentTarget.style.borderColor = 'var(--border)'  }}
    />
  )
}
