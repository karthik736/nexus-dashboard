import { useState, useMemo } from 'react'
import type { Campaign, CampaignStatus, SortDirection } from '@/types'
import { Btn, Checkbox, ProgressBar, Select, Input } from '@/components/ui'
import Badge from '@/components/ui/Badge'
import { fmt } from '@/utils/format'
import { useDebounce } from '../hooks/useDebounce'

const STATUS_OPTS = [
  { value: '', label: 'All Statuses' },
  { value: 'active',     label: 'Active' },
  { value: 'pending',    label: 'Pending' },
  { value: 'processing', label: 'Processing' },
  { value: 'completed',  label: 'Completed' },
  { value: 'failed',     label: 'Failed' },
]

const CHANNEL_OPTS = [
  { value: '', label: 'All Channels' },
  ...['Display', 'Search', 'Social', 'Email', 'Video', 'Mobile'].map((c) => ({
    value: c, label: c,
  })),
]

const BULK_STATUS_OPTS = [
  { value: '', label: 'Change status to…' },
  ...STATUS_OPTS.slice(1),
]

const PAGE_SIZE = 8

type SortKey = keyof Pick<Campaign, 'name' | 'status' | 'budget' | 'spent' | 'impressions' | 'clicks' | 'conversions' | 'ctr'>

interface Props {
  campaigns: Campaign[]
  onSelect: (id: string) => void
  onStatusChange: (ids: string[], status: CampaignStatus) => Promise<boolean>
}

export default function CampaignTable({ campaigns, onSelect, onStatusChange }: Props) {
  const [search, setSearch]       = useState('')
  const [statusFilter, setStatus] = useState('')
  const [channelFilter, setChannel] = useState('')
  const [sortKey, setSortKey]     = useState<SortKey>('name')
  const [sortDir, setSortDir]     = useState<SortDirection>('asc')
  const [page, setPage]           = useState(1)
  const [selected, setSelected]   = useState<Set<string>>(new Set())
  const [bulkStatus, setBulkStatus] = useState('')
  const [bulkLoading, setBulkLoading] = useState(false)

  const dSearch = useDebounce(search, 280)

  const filtered = useMemo(() => {
    let result = campaigns

    if (dSearch) {
      const q = dSearch.toLowerCase()
      result = result.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.owner.toLowerCase().includes(q) ||
          c.tags.some((t) => t.includes(q))
      )
    }
    if (statusFilter)
      result = result.filter(
        (c) => c.status === statusFilter || c.status === statusFilter + '_optimistic'
      )
    if (channelFilter) result = result.filter((c) => c.channel === channelFilter)

    return [...result].sort((a, b) => {
      const av = a[sortKey], bv = b[sortKey]
      const v = typeof av === 'string' ? av.localeCompare(bv as string) : (av as number) - (bv as number)
      return sortDir === 'asc' ? v : -v
    })
  }, [campaigns, dSearch, statusFilter, channelFilter, sortKey, sortDir])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const paginated  = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    else { setSortKey(key); setSortDir('asc') }
  }

  const toggleRow = (id: string) =>
    setSelected((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n })
  const toggleAll = (checked: boolean) =>
    setSelected(checked ? new Set(paginated.map((c) => c.id)) : new Set())

  const allChecked  = paginated.length > 0 && paginated.every((c) => selected.has(c.id))
  const someChecked = paginated.some((c) => selected.has(c.id)) && !allChecked

  const handleBulkAction = async () => {
    if (!bulkStatus || selected.size === 0) return
    setBulkLoading(true)
    await onStatusChange([...selected], bulkStatus as CampaignStatus)
    setSelected(new Set())
    setBulkStatus('')
    setBulkLoading(false)
  }

  const TH = ({ k, label }: { k: SortKey; label: string }) => (
    <th
      onClick={() => toggleSort(k)}
      style={{
        padding: '10px 14px', textAlign: 'left', cursor: 'pointer', userSelect: 'none',
        color: sortKey === k ? 'var(--accent)' : 'var(--text-muted)',
        fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600,
        letterSpacing: '0.08em', whiteSpace: 'nowrap',
        borderBottom: '1px solid var(--border)',
      }}
    >
      {label}{sortKey === k ? (sortDir === 'asc' ? ' ↑' : ' ↓') : ''}
    </th>
  )

  const spentPct = (c: Campaign) => (c.budget > 0 ? (c.spent / c.budget) * 100 : 0)

  return (
    <div>
      {/* Filter bar */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 16, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: '1 1 220px' }}>
          <span style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', fontSize: 14 }}>⌕</span>
          <Input value={search} onChange={(v) => { setSearch(v); setPage(1) }}
            placeholder="Search campaigns, owners, tags…" style={{ paddingLeft: 32 }} />
        </div>
        <Select value={statusFilter}  onChange={(v) => { setStatus(v);  setPage(1) }} options={STATUS_OPTS}   style={{ flex: '0 0 160px' }} />
        <Select value={channelFilter} onChange={(v) => { setChannel(v); setPage(1) }} options={CHANNEL_OPTS}  style={{ flex: '0 0 150px' }} />

        {selected.size > 0 && (
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginLeft: 'auto' }}>
            <span style={{ color: 'var(--accent)', fontFamily: 'var(--font-mono)', fontSize: 12 }}>
              {selected.size} selected
            </span>
            <Select value={bulkStatus} onChange={setBulkStatus} options={BULK_STATUS_OPTS} style={{ width: 180 }} />
            <Btn variant="primary" small onClick={handleBulkAction} disabled={!bulkStatus || bulkLoading}>
              {bulkLoading ? 'Updating…' : 'Apply'}
            </Btn>
            <Btn variant="ghost" small onClick={() => setSelected(new Set())}>Clear</Btn>
          </div>
        )}
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto', borderRadius: 8, border: '1px solid var(--border)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 900 }}>
          <thead style={{ background: '#0D0F13' }}>
            <tr>
              <th style={{ padding: '10px 14px', borderBottom: '1px solid var(--border)' }}>
                <Checkbox checked={allChecked} indeterminate={someChecked} onChange={toggleAll} />
              </th>
              <TH k="name"        label="CAMPAIGN"  />
              <TH k="status"      label="STATUS"    />
              <TH k="budget"      label="BUDGET"    />
              <TH k="spent"       label="SPENT"     />
              <TH k="impressions" label="IMPR."     />
              <TH k="ctr"         label="CTR"       />
              <TH k="conversions" label="CONV."     />
              <th style={{ padding: '10px 14px', borderBottom: '1px solid var(--border)' }} />
            </tr>
          </thead>
          <tbody>
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={9} style={{ textAlign: 'center', padding: 48, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: 13 }}>
                  No campaigns match current filters
                </td>
              </tr>
            ) : paginated.map((c, i) => {
              const isSelected = selected.has(c.id)
              const rowBg = isSelected ? '#00D4FF08' : i % 2 === 0 ? 'var(--surface)' : '#0E1016'
              return (
                <tr
                  key={c.id}
                  style={{ background: rowBg, cursor: 'pointer', transition: 'background 0.1s' }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = '#161A22')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = rowBg)}
                >
                  <td style={{ padding: '12px 14px' }} onClick={(e) => e.stopPropagation()}>
                    <Checkbox checked={isSelected} onChange={() => toggleRow(c.id)} />
                  </td>
                  <td style={{ padding: '12px 14px' }} onClick={() => onSelect(c.id)}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text)', fontWeight: 500 }}>{c.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{c.owner} · {c.channel}</div>
                  </td>
                  <td style={{ padding: '12px 14px' }} onClick={() => onSelect(c.id)}>
                    <Badge status={c.status} />
                  </td>
                  <td style={{ padding: '12px 14px', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text)' }} onClick={() => onSelect(c.id)}>
                    {fmt.currency(c.budget)}
                  </td>
                  <td style={{ padding: '12px 14px' }} onClick={() => onSelect(c.id)}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text)', marginBottom: 4 }}>{fmt.currency(c.spent)}</div>
                    <ProgressBar value={spentPct(c)} color={spentPct(c) > 90 ? 'var(--error)' : 'var(--accent)'} />
                  </td>
                  <td style={{ padding: '12px 14px', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-soft)' }} onClick={() => onSelect(c.id)}>
                    {fmt.num(c.impressions)}
                  </td>
                  <td style={{ padding: '12px 14px', fontFamily: 'var(--font-mono)', fontSize: 12, color: c.ctr > 3.5 ? 'var(--success)' : 'var(--text-soft)' }} onClick={() => onSelect(c.id)}>
                    {fmt.pct(c.ctr)}
                  </td>
                  <td style={{ padding: '12px 14px', fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-soft)' }} onClick={() => onSelect(c.id)}>
                    {fmt.num(c.conversions)}
                  </td>
                  <td style={{ padding: '12px 14px' }}>
                    <Btn variant="ghost" small onClick={() => onSelect(c.id)}>→</Btn>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>
          {filtered.length} results · Page {page} of {totalPages}
        </span>
        <div style={{ display: 'flex', gap: 6 }}>
          <Btn variant="ghost" small onClick={() => setPage(1)}                               disabled={page === 1}>«</Btn>
          <Btn variant="ghost" small onClick={() => setPage((p) => Math.max(1, p - 1))}       disabled={page === 1}>‹</Btn>
          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            const pg = Math.max(1, Math.min(totalPages - 4, page - 2)) + i
            return (
              <Btn key={pg} variant={pg === page ? 'primary' : 'ghost'} small onClick={() => setPage(pg)}>
                {pg}
              </Btn>
            )
          })}
          <Btn variant="ghost" small onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}>›</Btn>
          <Btn variant="ghost" small onClick={() => setPage(totalPages)}                          disabled={page === totalPages}>»</Btn>
        </div>
      </div>
    </div>
  )
}
