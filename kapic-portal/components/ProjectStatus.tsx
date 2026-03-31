import { TimelineItem, Deliverable, Client } from '@/lib/types'

interface Props {
  timeline: TimelineItem[]
  deliverables: Deliverable[]
  client: Client
}

export default function ProjectStatus({ timeline, deliverables, client }: Props) {
  return (
    <div>
      <div className="mb-7">
        <div className="font-bebas text-4xl tracking-wide">Project Status</div>
        <div className="text-sm mt-1" style={{ color: 'var(--muted)' }}>{client.package} — Active</div>
      </div>

      <div className="grid grid-cols-2 gap-5">
        <div className="rounded-xl p-6" style={{ background: 'var(--card-bg)', border: '1px solid var(--border)' }}>
          <div className="text-xs uppercase tracking-widest mb-5" style={{ color: 'var(--muted)' }}>Timeline</div>
          <div className="relative">
            {timeline.map((item, i) => (
              <div key={item.id} className="flex gap-4 mb-5 last:mb-0">
                <div className="flex flex-col items-center flex-shrink-0">
                  <div
                    className="w-3.5 h-3.5 rounded-full mt-0.5 flex-shrink-0"
                    style={{
                      background: item.status === 'done' ? '#22c87a' : item.status === 'active' ? 'var(--blue)' : 'rgba(255,255,255,0.15)',
                      boxShadow: item.status === 'active' ? '0 0 0 3px rgba(27,111,212,0.25)' : 'none',
                    }}
                  />
                  {i < timeline.length - 1 && (
                    <div className="w-px flex-1 mt-1" style={{ background: 'var(--border)', minHeight: 24 }} />
                  )}
                </div>
                <div className="pb-1">
                  <div className="text-sm font-medium" style={{ color: item.status === 'pending' ? 'var(--muted)' : '#fff' }}>
                    {item.label}
                  </div>
                  {item.date_label && (
                    <div className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>{item.date_label}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-xl p-6" style={{ background: 'var(--card-bg)', border: '1px solid var(--border)' }}>
            <div className="text-xs uppercase tracking-widest mb-4" style={{ color: 'var(--muted)' }}>Deliverable Breakdown</div>
            <div className="space-y-3">
              {deliverables.map(d => (
                <div key={d.id} className="flex items-center justify-between">
                  <span className="text-sm" style={{ color: d.status === 'pending' ? 'var(--muted)' : '#fff' }}>{d.name}</span>
                  <span
                    className="text-xs px-2 py-1 rounded-full"
                    style={{
                      background: d.status === 'delivered' ? 'rgba(34,200,122,0.15)' : 'rgba(245,158,11,0.15)',
                      color: d.status === 'delivered' ? '#22c87a' : '#f59e0b',
                    }}
                  >
                    {d.status === 'delivered' ? 'Delivered' : 'In progress'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl p-6" style={{ background: 'var(--card-bg)', border: '1px solid var(--border)' }}>
            <div className="text-xs uppercase tracking-widest mb-3" style={{ color: 'var(--muted)' }}>Notes from Will</div>
            <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.8)' }}>
              {client.notes ?? 'No notes yet. Check back after your kickoff call.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
