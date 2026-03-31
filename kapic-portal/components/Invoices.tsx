import { Invoice } from '@/lib/types'

interface Props {
  invoices: Invoice[]
}

export default function Invoices({ invoices }: Props) {
  const due = invoices.filter(i => i.status === 'pending' || i.status === 'overdue')
  const paid = invoices.filter(i => i.status === 'paid')

  function formatAmount(cents: number) {
    return '$' + (cents / 100).toLocaleString()
  }

  function formatDate(str: string) {
    return new Date(str).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  return (
    <div>
      <div className="mb-7">
        <div className="font-bebas text-4xl tracking-wide">Invoices</div>
        <div className="text-sm mt-1" style={{ color: 'var(--muted)' }}>Synced from QuickBooks. Questions? Email will@kapicmedia.com</div>
      </div>

      {due.length > 0 && (
        <div className="rounded-xl p-6 mb-5" style={{ background: 'var(--card-bg)', border: '1px solid var(--border)' }}>
          <div className="text-xs uppercase tracking-widest mb-4" style={{ color: 'var(--muted)' }}>Due Now</div>
          <div className="space-y-3">
            {due.map(inv => (
              <div
                key={inv.id}
                className="flex items-center justify-between rounded-xl p-4"
                style={{
                  background: 'rgba(245,158,11,0.05)',
                  border: '1px solid rgba(245,158,11,0.2)',
                }}
              >
                <div>
                  <div className="text-sm font-medium text-white">{inv.invoice_number}</div>
                  <div className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>
                    Due {formatDate(inv.due_date)} — {inv.description}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="font-bebas text-2xl">{formatAmount(inv.amount)}</div>
                  <a
                    href="mailto:will@kapicmedia.com?subject=Invoice Payment"
                    className="text-sm px-4 py-2 rounded-lg font-medium"
                    style={{ background: 'var(--blue)', color: '#fff' }}
                  >
                    Pay Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="rounded-xl p-6" style={{ background: 'var(--card-bg)', border: '1px solid var(--border)' }}>
        <div className="text-xs uppercase tracking-widest mb-4" style={{ color: 'var(--muted)' }}>
          {paid.length > 0 ? 'Payment History' : 'No payment history yet'}
        </div>
        {paid.length > 0 && (
          <div className="divide-y" style={{ borderColor: 'var(--border)' }}>
            {paid.map(inv => (
              <div key={inv.id} className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
                <div>
                  <div className="text-sm font-medium text-white">{inv.invoice_number}</div>
                  <div className="text-xs mt-0.5" style={{ color: 'var(--muted)' }}>
                    Paid {inv.paid_at ? formatDate(inv.paid_at) : ''} — {inv.description}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="font-medium text-white">{formatAmount(inv.amount)}</div>
                  <span className="text-xs px-2 py-1 rounded-full" style={{ background: 'rgba(34,200,122,0.15)', color: '#22c87a' }}>
                    Paid
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
