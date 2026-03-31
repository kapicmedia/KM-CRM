'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Client } from '@/lib/types'

type Tab = 'overview' | 'onboarding' | 'project' | 'deliverables' | 'invoices' | 'messages'

const navItems: { id: Tab; label: string; icon: string }[] = [
  { id: 'overview',     label: 'Overview',     icon: 'M2 2h5v5H2zm7 0h5v5H9zm-7 7h5v5H2zm7 0h5v5H9z' },
  { id: 'onboarding',  label: 'Onboarding',   icon: 'M8 1v14M1 8h14' },
  { id: 'project',     label: 'Project Status',icon: 'M8 1a7 7 0 100 14A7 7 0 008 1zm0 3v4l3 2' },
  { id: 'deliverables',label: 'Deliverables',  icon: 'M13 10v3H3v-3m5-9v12m-3-3 3 3 3-3' },
  { id: 'invoices',    label: 'Invoices',      icon: 'M3 1h10a1 1 0 011 1v13l-6-3-6 3V2a1 1 0 011-1z' },
  { id: 'messages',    label: 'Messages',      icon: 'M14 10c0 .6-.4 1-1 1H4l-3 3V3c0-.6.4-1 1-1h11c.6 0 1 .4 1 1v7z' },
]

interface SidebarProps {
  client: Client
  activeTab: Tab
  setActiveTab: (tab: Tab) => void
}

export default function Sidebar({ client, activeTab, setActiveTab }: SidebarProps) {
  const [signingOut, setSigningOut] = useState(false)

  async function handleSignOut() {
    setSigningOut(true)
    await supabase.auth.signOut()
    window.location.href = '/login'
  }

  const initials = client.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)

  return (
    <div className="fixed top-0 left-0 h-full flex flex-col" style={{ width: 220, background: '#122038', borderRight: '1px solid var(--border)' }}>
      
      <div className="px-5 py-6" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="font-bebas text-2xl tracking-widest text-white">KAPIC MEDIA</div>
        <div className="text-xs tracking-widest uppercase mt-1" style={{ color: 'var(--muted)' }}>Client Portal</div>
      </div>

      <nav className="flex-1 py-3">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className="w-full flex items-center gap-3 px-5 py-[10px] text-sm transition-all text-left"
            style={{
              color: activeTab === item.id ? '#fff' : 'var(--muted)',
              background: activeTab === item.id ? 'rgba(27,111,212,0.1)' : 'transparent',
              borderLeft: activeTab === item.id ? '3px solid var(--blue)' : '3px solid transparent',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" style={{ opacity: activeTab === item.id ? 1 : 0.6, flexShrink: 0 }}>
              <path d={item.icon} />
            </svg>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="px-5 py-4" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0" style={{ background: 'var(--blue)' }}>
            {initials}
          </div>
          <div className="overflow-hidden">
            <div className="text-sm font-medium text-white truncate">{client.company}</div>
            <div className="text-xs truncate" style={{ color: 'var(--muted)' }}>{client.package}</div>
          </div>
        </div>
        <button
          onClick={handleSignOut}
          disabled={signingOut}
          className="w-full text-xs py-2 rounded-lg transition-opacity"
          style={{ color: 'var(--muted)', border: '1px solid var(--border)' }}
        >
          {signingOut ? 'Signing out...' : 'Sign out'}
        </button>
      </div>
    </div>
  )
}
