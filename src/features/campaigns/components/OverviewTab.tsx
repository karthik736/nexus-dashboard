import { useState } from 'react'
import type { Campaign } from '@/types'
import { Btn, Input, Select } from '@/components/ui'
import { useUnsavedWarning } from '../hooks/useUnsavedWarning'
import { Channel } from '@/types'

interface FormState {
  name: string
  budget: number
  owner: string
  channel: Channel
  startDate: string
  endDate: string
}

type FormErrors = Partial<Record<keyof FormState, string>>

const CHANNEL_OPTIONS = ['Display', 'Search', 'Social', 'Email', 'Video', 'Mobile'].map(
  (c) => ({ value: c, label: c })
)

interface Props {
  campaign: Campaign
  onSave: (id: string, data: Partial<Campaign>) => Promise<boolean>
}

function toFormState(c: Campaign): FormState {
  return {
    name: c.name, budget: c.budget, owner: c.owner,
    channel: c.channel, startDate: c.startDate, endDate: c.endDate,
  }
}

export default function OverviewTab({ campaign, onSave }: Props) {
  const [form, setForm]     = useState<FormState>(toFormState(campaign))
  const [errors, setErrors] = useState<FormErrors>({})
  const [saving, setSaving] = useState(false)

  const isDirty = JSON.stringify(form) !== JSON.stringify(toFormState(campaign))
  useUnsavedWarning(isDirty)

  const set = <K extends keyof FormState>(key: K, val: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: val }))
    setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const validate = (): FormErrors => {
    const e: FormErrors = {}
    if (!form.name.trim())    e.name    = 'Name is required'
    if (form.budget <= 0)     e.budget  = 'Budget must be greater than 0'
    if (!form.owner.trim())   e.owner   = 'Owner is required'
    if (form.startDate > form.endDate) e.endDate = 'End date must be after start date'
    return e
  }

  const handleSave = async () => {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    setSaving(true)
    await onSave(campaign.id, form)
    setSaving(false)
  }

  const handleDiscard = () => {
    setForm(toFormState(campaign))
    setErrors({})
  }

  const FieldLabel = ({ label, required }: { label: string; required?: boolean }) => (
    <label style={{
      display: 'block', fontFamily: 'var(--font-mono)', fontSize: 11,
      color: 'var(--text-muted)', letterSpacing: '0.08em', marginBottom: 6,
    }}>
      {label}
      {required && <span style={{ color: 'var(--error)' }}> *</span>}
    </label>
  )

  const ErrorMsg = ({ msg }: { msg?: string }) =>
    msg ? (
      <div style={{ color: 'var(--error)', fontSize: 11, marginTop: 4, fontFamily: 'var(--font-mono)' }}>
        {msg}
      </div>
    ) : null

  return (
    <div>
      {/* Unsaved changes banner */}
      {isDirty && (
        <div style={{
          background: '#FFB70011', border: '1px solid #FFB70033', borderRadius: 6,
          padding: '10px 14px', marginBottom: 20,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--warning)' }}>
            ⚠ You have unsaved changes
          </span>
          <div style={{ display: 'flex', gap: 8 }}>
            <Btn variant="ghost" small onClick={handleDiscard}>Discard</Btn>
            <Btn variant="primary" small onClick={handleSave} disabled={saving}>
              {saving ? 'Saving…' : 'Save Changes'}
            </Btn>
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0 }}>
        {/* Left column */}
        <div style={{ paddingRight: 28, borderRight: '1px solid var(--border)' }}>
          <div style={{ marginBottom: 16 }}>
            <FieldLabel label="CAMPAIGN NAME" required />
            <Input value={form.name} onChange={(v) => set('name', v)} placeholder="Campaign name" hasError={!!errors.name} />
            <ErrorMsg msg={errors.name} />
          </div>
          <div style={{ marginBottom: 16 }}>
            <FieldLabel label="BUDGET ($)" required />
            <Input value={form.budget} onChange={(v) => set('budget', Number(v))} placeholder="0" hasError={!!errors.budget} />
            <ErrorMsg msg={errors.budget} />
          </div>
          <div style={{ marginBottom: 16 }}>
            <FieldLabel label="OWNER" required />
            <Input value={form.owner} onChange={(v) => set('owner', v)} placeholder="Owner name" hasError={!!errors.owner} />
            <ErrorMsg msg={errors.owner} />
          </div>
        </div>

        {/* Right column */}
        <div style={{ paddingLeft: 28 }}>
          <div style={{ marginBottom: 16 }}>
            <FieldLabel label="CHANNEL" />
            <Select value={form.channel} onChange={(v) => set('channel', v as Channel)} options={CHANNEL_OPTIONS} style={{ width: '100%' }} />
          </div>
          <div style={{ marginBottom: 16 }}>
            <FieldLabel label="START DATE" />
            <Input value={form.startDate} onChange={(v) => set('startDate', v)} placeholder="YYYY-MM-DD" />
          </div>
          <div style={{ marginBottom: 16 }}>
            <FieldLabel label="END DATE" />
            <Input value={form.endDate} onChange={(v) => set('endDate', v)} placeholder="YYYY-MM-DD" hasError={!!errors.endDate} />
            <ErrorMsg msg={errors.endDate} />
          </div>
        </div>
      </div>

      {!isDirty && (
        <div style={{ marginTop: 8 }}>
          <Btn variant="primary" onClick={handleSave} disabled={saving}>
            {saving ? 'Saving…' : 'Save'}
          </Btn>
        </div>
      )}
    </div>
  )
}
