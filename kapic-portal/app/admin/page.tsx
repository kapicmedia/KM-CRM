'use client'
import { useState } from 'react'

export default function AdminInvite() {
  const [form, setForm] = useState({ name: '', company: '', email: '', package: 'Retainer', notes: '' })
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<{ ok?: boolean; error?: string } | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setResult(null)

    const res = await fetch('/api/invite', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    const data = await res.json()
    setResult(data)
    if (data.ok) setForm({ name: '', company: '', email: '', package: 'Retainer', notes: '' })
    setLoading(false)
  }

  const inputStyle = {
    background: 'rgba(255,255,255,0.07)',
    border: '1px solid var(--border)',
    borderRadius: 8,
    padding: '10px 14px',
    color: '#fff',
    width: '100%',
    fontSize: 14,
    fontFamily: 'inherit',
  }

  const labelStyle = {
    display: 'block',
    fontSize: 11,
    textTransform: 'uppercase' as const,
    letterSpacing: '0.1em',
    color: 'var(--muted)',
    marginBottom: 6,
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: 'var(--navy)' }}>
      <div className="w-full max-w-md">
        <div className="mb-8">
          <div className="font-bebas text-3xl tracking-widest">KAPIC MEDIA</div>
          <div className="text-sm mt-1" style={{ color: 'var(--muted)' }}>Admin — Invite a New Client</div>
        </div>

        <form onSubmit={handleSubmit} className="rounded-xl p-7 space-y-5"
          style={{ background: 'var(--card-bg)', border: '1px solid var(--border)' }}>

          <div>
            <label style={labelStyle}>Client Name</label>
            <input required style={inputStyle} value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="John Smith" />
          </div>

          <div>
            <label style={labelStyle}>Company</label>
            <input required style={inputStyle} value={form.company}
              onChange={e => setForm(f => ({ ...f, company: e.target.value }))} placeholder="Acme Inc." />
          </div>

          <div>
            <label style={labelStyle}>Email</label>
            <input required type="email" style={inputStyle} value={form.email}
              onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="john@acme.com" />
          </div>

          <div>
            <label style={labelStyle}>Package</label>
            <select style={{ ...inputStyle }}
              value={form.package} onChange={e => setForm(f => ({ ...f, package: e.target.value }))}>
              <option>Retainer</option>
              <option>Full Production Video</option>
              <option>Premium Promo</option>
              <option>Event Coverage</option>
            </select>
          </div>

          <div>
            <label style={labelStyle}>Notes from Will (shown in portal)</label>
            <textarea rows={3} style={{ ...inputStyle, resize: 'vertical' }} value={form.notes}
              onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
              placeholder="Any notes visible to the client on their dashboard..." />
          </div>

          {result?.error && (
            <p className="text-sm" style={{ color: '#ef4444' }}>Error: {result.error}</p>
          )}
          {result?.ok && (
            <p className="text-sm" style={{ color: '#22c87a' }}>
              Client created. Invite email sent.
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-lg text-sm font-semibold"
            style={{ background: 'var(--blue)', color: '#fff', opacity: loading ? 0.7 : 1 }}
          >
            {loading ? 'Sending invite...' : 'Create Client & Send Invite'}
          </button>
        </form>

        <p className="text-xs text-center mt-4" style={{ color: 'var(--muted)' }}>
          This page is not linked publicly. Bookmark it for internal use.
        </p>
      </div>
    </div>
  )
}
