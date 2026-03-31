import { Deliverable } from '@/lib/types'

interface Props {
  deliverables: Deliverable[]
}

const fileIcons: Record<string, string> = {
  video: '🎬',
  doc: '📄',
  img: '🖼',
}

const fileColors: Record<string, string> = {
  video: 'rgba(27,111,212,0.2)',
  doc: 'rgba(34,200,122,0.15)',
  img: 'rgba(245,158,11,0.15)',
}

export default function Deliverables({ deliverables }: Props) {
  const ready = deliverables.filter(d => d.status === 'delivered')
  const pending = deliverables.filter(d => d.status === 'pending')

  function formatDate(str: string) {
    return new Date(str).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  return (
    <div>
      <div className="mb-7">
        <div className="font-bebas text-4xl tracking-wide">Deliverables</div>
        <div className="text-sm mt-1" style={{ color: 'var(--muted)' }}>All files linked from Google Drive. Download or preview anytime.</div>
      </div>

      {ready.length > 0 && (
        <div className="rounded-xl p-6 mb-5" style={{ background: 'var(--card-bg)', border: '1px solid var(--border)' }}>
          <div className="text-xs uppercase tracking-widest mb-4" style={{ color: 'var(--muted)' }}>Ready for Download</div>
          <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
            {ready.map(d => (
              <div key={d.id} className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-sm flex-shrink-0"
                    style={{ background: fileColors[d.file_type] ?? fileColors.doc }}>
                    {fileIcons[d.file_type] ?? '📄'}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">{d.name}</div>
                    <div className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>
                      {d.description} {d.delivered_at ? `· Delivered ${formatDate(d.delivered_at)}` : ''}
                    </div>
                  </div>
                </div>
                {d.drive_url && (
                  <a
                    href={d.drive_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs px-3 py-1.5 rounded-lg flex-shrink-0 font-medium"
                    style={{ background: 'rgba(27,111,212,0.15)', color: '#74b3ff', border: '1px solid rgba(27,111,212,0.3)' }}
                  >
                    {d.file_type === 'doc' ? 'View & Comment' : 'Download'}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {pending.length > 0 && (
        <div className="rounded-xl p-6" style={{ background: 'var(--card-bg)', border: '1px solid var(--border)' }}>
          <div className="text-xs uppercase tracking-widest mb-4" style={{ color: 'var(--muted)' }}>Coming Soon</div>
          <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
            {pending.map(d => (
              <div key={d.id} className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-sm flex-shrink-0 opacity-40"
                    style={{ background: fileColors[d.file_type] ?? fileColors.doc }}>
                    {fileIcons[d.file_type] ?? '📄'}
                  </div>
                  <div>
                    <div className="text-sm font-medium" style={{ color: 'var(--muted)' }}>{d.name}</div>
                    {d.description && (
                      <div className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>{d.description}</div>
                    )}
                  </div>
                </div>
                <span className="text-xs px-2 py-1 rounded-full" style={{ background: 'rgba(245,158,11,0.15)', color: '#f59e0b' }}>
                  Pending
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {ready.length === 0 && pending.length === 0 && (
        <div className="rounded-xl p-10 text-center" style={{ background: 'var(--card-bg)', border: '1px solid var(--border)' }}>
          <div className="text-sm" style={{ color: 'var(--muted)' }}>No deliverables yet. Check back after your kickoff.</div>
        </div>
      )}
    </div>
  )
}
