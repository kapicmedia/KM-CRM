import { Client, Invoice, OnboardingStep, Deliverable } from '@/lib/types'

interface Props {
  client: Client
  invoices: Invoice[]
  onboarding: OnboardingStep[]
  deliverables: Deliverable[]
}

export default function Overview({ client, invoices, onboarding, deliverables }: Props) {
  const dueInvoice = invoices.find(i => i.status === 'pending' || i.status === 'overdue')
  const nextDeliverable = deliverables.find(d => d.status === 'pending')
  const completedSteps = onboarding.filter(s => s.status === 'done').length
  const totalSteps = onboarding.length

  function formatDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  function formatAmount(cents: number) {
    return '$' + (cents / 100).toLocaleString()
  }

  const recentMessages = [
    { text: 'Brand video script sent — awaiting approval', date: 'Mar 28', color: 'var(--blue)' },
    { text: dueInvoice ? `Invoice ${dueInvoice.invoice_number} due ${formatDate(dueInvoice.due_date)}` : 'All invoices paid', date: 'Mar 28', color: dueInvoice ? '#f59e0b' : '#22c87a' },
    { text: 'Contract executed — retainer active', date: 'Mar 15', color: '#22c87a' },
  ]

  return (
    <div>
      <div className="mb-7">
        <div className="font-bebas text-4xl tracking-wide">Welcome back</div>
        <div className="text-sm mt-1" style={{ color: 'var(--muted)' }}>Here's where things stand with your project.</div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="rounded-xl p-5" style={{ background: 'var(--card-bg)', border: '1px solid var(--border)' }}>
          <div className="text-xs uppercase tracking-widest mb-2" style={{ color: 'var(--muted)' }}>Onboarding</div>
          <div className="font-bebas text-4xl">{completedSteps}/{totalSteps}</div>
          <span className="inline-block text-xs px-2 py-1 rounded-full mt-2" style={{ background: 'rgba(34,200,122,0.15)', color: '#22c87a' }}>
            Steps complete
          </span>
        </div>

        <div className="rounded-xl p-5" style={{ background: 'var(--card-bg)', border: '1px solid var(--border)' }}>
          <div className="text-xs uppercase tracking-widest mb-2" style={{ color: 'var(--muted)' }}>Next Deliverable</div>
          <div className="font-bebas text-2xl leading-tight mt-1">{nextDeliverable?.name ?? 'All delivered'}</div>
          <span className="inline-block text-xs px-2 py-1 rounded-full mt-2" style={{ background: 'rgba(27,111,212,0.2)', color: '#74b3ff' }}>
            {nextDeliverable ? 'In progress' : 'Complete'}
          </span>
        </div>

        <div className="rounded-xl p-5" style={{ background: 'var(--card-bg)', border: '1px solid var(--border)' }}>
          <div className="text-xs uppercase tracking-widest mb-2" style={{ color: 'var(--muted)' }}>Balance Due</div>
          <div className="font-bebas text-4xl">{dueInvoice ? formatAmount(dueInvoice.amount) : '$0'}</div>
          <span className="inline-block text-xs px-2 py-1 rounded-full mt-2" style={{ background: dueInvoice ? 'rgba(245,158,11,0.15)' : 'rgba(34,200,122,0.15)', color: dueInvoice ? '#f59e0b' : '#22c87a' }}>
            {dueInvoice ? `Due ${formatDate(dueInvoice.due_date)}` : 'Paid up'}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-5">
        <div className="rounded-xl p-5" style={{ background: 'var(--card-bg)', border: '1px solid var(--border)' }}>
          <div className="text-xs uppercase tracking-widest mb-4" style={{ color: 'var(--muted)' }}>Onboarding Progress</div>
          <div className="space-y-3">
            {onboarding.slice(0, 4).map(step => (
              <div key={step.id} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold"
                  style={{
                    background: step.status === 'done' ? '#22c87a' : step.status === 'active' ? 'var(--blue)' : 'rgba(255,255,255,0.1)',
                    color: step.status === 'pending' ? 'var(--muted)' : '#0d1b2e',
                  }}>
                  {step.status === 'done' ? '✓' : step.step_number}
                </div>
                <div>
                  <div className="text-sm" style={{ color: step.status === 'pending' ? 'var(--muted)' : '#fff' }}>{step.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl p-5" style={{ background: 'var(--card-bg)', border: '1px solid var(--border)' }}>
          <div className="text-xs uppercase tracking-widest mb-4" style={{ color: 'var(--muted)' }}>Recent Activity</div>
          <div className="space-y-4">
            {recentMessages.map((msg, i) => (
              <div key={i} className="flex gap-3">
                <div className="w-2 h-2 rounded-full flex-shrink-0 mt-1.5" style={{ background: msg.color }} />
                <div>
                  <div className="text-sm text-white">{msg.text}</div>
                  <div className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>{msg.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
