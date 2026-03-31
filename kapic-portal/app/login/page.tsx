'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/dashboard`,
      },
    })

    if (error) {
      setError('Something went wrong. Check your email and try again.')
    } else {
      setSent(true)
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: 'var(--navy)' }}>
      <div className="w-full max-w-sm">

        <div className="mb-10 text-center">
          <div className="font-bebas text-4xl tracking-widest text-white mb-1">KAPIC MEDIA</div>
          <div className="text-xs tracking-widest uppercase" style={{ color: 'var(--muted)' }}>Client Portal</div>
        </div>

        {!sent ? (
          <form onSubmit={handleLogin}>
            <div className="rounded-xl p-8" style={{ background: 'var(--card-bg)', border: '1px solid var(--border)' }}>
              <p className="text-sm mb-6" style={{ color: 'var(--muted)' }}>
                Enter your email. We'll send you a secure login link — no password needed.
              </p>

              <label className="block text-xs uppercase tracking-widest mb-2" style={{ color: 'var(--muted)' }}>
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@yourcompany.com"
                className="w-full rounded-lg px-4 py-3 text-sm text-white mb-4"
                style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid var(--border)' }}
              />

              {error && (
                <p className="text-xs mb-4" style={{ color: '#ef4444' }}>{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-lg text-sm font-semibold text-white transition-opacity"
                style={{ background: 'var(--blue)', opacity: loading ? 0.7 : 1 }}
              >
                {loading ? 'Sending...' : 'Send Login Link'}
              </button>
            </div>

            <p className="text-center text-xs mt-6" style={{ color: 'var(--muted)' }}>
              Access is invite-only. Contact <span style={{ color: '#74b3ff' }}>will@kapicmedia.com</span> if you need access.
            </p>
          </form>
        ) : (
          <div className="rounded-xl p-8 text-center" style={{ background: 'var(--card-bg)', border: '1px solid var(--border)' }}>
            <div className="text-3xl mb-4">✓</div>
            <h2 className="text-lg font-semibold mb-2">Check your inbox</h2>
            <p className="text-sm" style={{ color: 'var(--muted)' }}>
              We sent a login link to <span className="text-white font-medium">{email}</span>. Click it to access your portal.
            </p>
            <p className="text-xs mt-4" style={{ color: 'var(--muted)' }}>
              Didn't get it? Check your spam folder or{' '}
              <button onClick={() => setSent(false)} className="underline" style={{ color: '#74b3ff' }}>try again</button>.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
