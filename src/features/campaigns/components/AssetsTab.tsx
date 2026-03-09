import { useState } from 'react'
import type { Campaign } from '@/types'
import { Btn, Modal, ProgressBar } from '@/components/ui'
import { simulateDelay } from '@/data/serviceLayer'

interface Asset {
  id: string
  name: string
  size: string
  type: 'image' | 'doc' | 'data'
  uploaded: string
}

interface UploadingFile {
  id: string
  name: string
  progress: number
}

const SEED_ASSETS: Asset[] = [
  { id: 'a1', name: 'hero-banner-1920x600.png', size: '2.4 MB', type: 'image', uploaded: '2024-10-14' },
  { id: 'a2', name: 'campaign-brief-v3.pdf',    size: '840 KB', type: 'doc',   uploaded: '2024-10-10' },
  { id: 'a3', name: 'audience-segments.csv',    size: '156 KB', type: 'data',  uploaded: '2024-10-08' },
]

const FILE_ICON: Record<string, string> = { image: '🖼', doc: '📄', data: '📊' }

function guessType(name: string): Asset['type'] {
  if (/\.(png|jpg|jpeg|gif|webp|svg)$/i.test(name)) return 'image'
  if (/\.(pdf|doc|docx|txt)$/i.test(name)) return 'doc'
  return 'data'
}

interface Props {
  campaign: Campaign
}

export default function AssetsTab({ campaign: _campaign }: Props) {
  const [assets, setAssets]         = useState<Asset[]>(SEED_ASSETS)
  const [uploading, setUploading]   = useState<UploadingFile[]>([])
  const [dragOver, setDragOver]     = useState(false)
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null)

  const simulateUpload = (files: FileList | File[]) => {
    const newUploads: UploadingFile[] = Array.from(files).map((f) => ({
      id: 'u' + Date.now() + Math.random(),
      name: f.name || `file-${Date.now()}.bin`,
      progress: 0,
    }))
    setUploading((u) => [...u, ...newUploads])

    newUploads.forEach(async (file) => {
      const steps = [10, 25, 40, 58, 72, 85, 95, 100]
      for (const progress of steps) {
        await simulateDelay(150 + Math.random() * 300)
        setUploading((u) => u.map((x) => (x.id === file.id ? { ...x, progress } : x)))
      }
      setUploading((u) => u.filter((x) => x.id !== file.id))
      setAssets((a) => [
        ...a,
        {
          id: file.id,
          name: file.name,
          size: (Math.random() * 3 + 0.1).toFixed(1) + ' MB',
          type: guessType(file.name),
          uploaded: new Date().toISOString().slice(0, 10),
        },
      ])
    })
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    simulateUpload(e.dataTransfer.files)
  }

  const handleClick = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.multiple = true
    input.onchange = (e) => {
      const files = (e.target as HTMLInputElement).files
      if (files) simulateUpload(files)
    }
    input.click()
  }

  const deleteAsset = (id: string) => {
    setAssets((a) => a.filter((x) => x.id !== id))
    setConfirmDelete(null)
  }

  return (
    <div>
      {/* Drop zone */}
      <div
        onClick={handleClick}
        onDrop={handleDrop}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
        onDragLeave={() => setDragOver(false)}
        style={{
          border: `2px dashed ${dragOver ? 'var(--accent)' : 'var(--border-hover)'}`,
          borderRadius: 8, padding: 36, textAlign: 'center', cursor: 'pointer',
          marginBottom: 20, background: dragOver ? 'var(--accent-dim)' : 'transparent',
          transition: 'all 0.2s',
        }}
      >
        <div style={{ fontSize: 28, marginBottom: 8 }}>⬆</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-soft)' }}>
          Drop files here or click to upload
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
          PNG, JPG, PDF, CSV · up to 50 MB each
        </div>
      </div>

      {/* Active uploads */}
      {uploading.map((f) => (
        <div key={f.id} style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 6, padding: '12px 16px', marginBottom: 8,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text)' }}>{f.name}</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--accent)' }}>{f.progress}%</span>
          </div>
          <ProgressBar value={f.progress} />
        </div>
      ))}

      {/* Asset list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {assets.length === 0 && (
          <div style={{ textAlign: 'center', padding: 32, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: 12 }}>
            No assets yet. Upload your first file above.
          </div>
        )}
        {assets.map((a) => (
          <div key={a.id} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 6, padding: '10px 14px',
          }}>
            <span style={{ fontSize: 18 }}>{FILE_ICON[a.type] ?? '📁'}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text)' }}>{a.name}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>
                {a.size} · {a.uploaded}
              </div>
            </div>
            <Btn variant="danger" small onClick={() => setConfirmDelete(a.id)}>Delete</Btn>
          </div>
        ))}
      </div>

      {/* Confirm delete modal */}
      {confirmDelete && (
        <Modal onClose={() => setConfirmDelete(null)}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>🗑</div>
            <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--text)', marginBottom: 8, fontSize: 14 }}>
              Delete this asset?
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)', marginBottom: 24 }}>
              This action cannot be undone.
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
              <Btn variant="ghost" onClick={() => setConfirmDelete(null)}>Cancel</Btn>
              <Btn variant="danger" onClick={() => deleteAsset(confirmDelete)}>Delete</Btn>
            </div>
          </div>
        </Modal>
      )}
    </div>
  )
}
