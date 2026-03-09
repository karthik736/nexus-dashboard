import type { Job } from '@/types'
import { Btn, ProgressBar } from '@/components/ui'
import Badge from '@/components/ui/Badge'

const STATUS_COLOR: Record<string, string> = {
  pending:    'var(--warning)',
  processing: 'var(--accent)',
  completed:  'var(--success)',
  failed:     'var(--error)',
}

interface Props {
  jobs: Job[]
  onCreateJob: (name: string, campaignId: string) => Promise<void>
}

export default function JobsPanel({ jobs, onCreateJob }: Props) {
  const handleNew = () => {
    void onCreateJob(`Manual Report — ${new Date().toLocaleTimeString()}`, 'c001')
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h3 style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--text)' }}>
          Job Queue
        </h3>
        <Btn variant="primary" small onClick={handleNew}>+ New Job</Btn>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {jobs.length === 0 && (
          <div style={{ textAlign: 'center', padding: 48, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: 12 }}>
            No jobs queued
          </div>
        )}

        {jobs.map((job) => {
          const borderColor = STATUS_COLOR[job.status] ?? 'var(--border)'
          return (
            <div
              key={job.id}
              style={{
                background: 'var(--surface)',
                border: `1px solid ${borderColor}22`,
                borderLeft: `3px solid ${borderColor}`,
                borderRadius: 8, padding: '12px 16px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: job.status === 'processing' || job.status === 'failed' ? 8 : 0 }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text)' }}>
                    {job.name}
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>
                    {new Date(job.createdAt).toLocaleTimeString()} · {job.campaignId}
                  </div>
                </div>
                <Badge status={job.status} />
              </div>

              {(job.status === 'processing' || job.status === 'failed') && (
                <div>
                  <ProgressBar
                    value={job.progress}
                    color={job.status === 'failed' ? 'var(--error)' : 'var(--accent)'}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)' }}>
                      {job.error ?? (job.status === 'processing' ? 'Processing…' : '')}
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: borderColor }}>
                      {job.progress}%
                    </span>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
