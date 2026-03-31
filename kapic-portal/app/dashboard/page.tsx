'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { Client, OnboardingStep, Deliverable, Invoice, Message, TimelineItem } from '@/lib/types'
import Sidebar from '@/components/Sidebar'
import Overview from '@/components/Overview'
import Onboarding from '@/components/Onboarding'
import ProjectStatus from '@/components/ProjectStatus'
import Deliverables from '@/components/Deliverables'
import Invoices from '@/components/Invoices'
import Messages from '@/components/Messages'

type Tab = 'overview' | 'onboarding' | 'project' | 'deliverables' | 'invoices' | 'messages'

export default function Dashboard() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<Tab>('overview')
  const [loading, setLoading] = useState(true)
  const [client, setClient] = useState<Client | null>(null)
  const [onboarding, setOnboarding] = useState<OnboardingStep[]>([])
  const [deliverables, setDeliverables] = useState<Deliverable[]>([])
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [messages, setMessages] = useState<Message[]>([])
  const [timeline, setTimeline] = useState<TimelineItem[]>([])

  useEffect(() => {
    async function load() {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) { router.replace('/login'); return }

      const email = session.user.email!

      const { data: clientData } = await supabase
        .from('clients').select('*').eq('email', email).single()

      if (!clientData) { router.replace('/login'); return }

      setClient(clientData)

      const [ob, del, inv, msg, tl] = await Promise.all([
        supabase.from('onboarding_steps').select('*').eq('client_id', clientData.id).order('step_number'),
        supabase.from('deliverables').select('*').eq('client_id', clientData.id).order('created_at'),
        supabase.from('invoices').select('*').eq('client_id', clientData.id).order('created_at', { ascending: false }),
        supabase.from('messages').select('*').eq('client_id', clientData.id).order('created_at'),
        supabase.from('timeline_items').select('*').eq('client_id', clientData.id).order('step_number'),
      ])

      setOnboarding(ob.data ?? [])
      setDeliverables(del.data ?? [])
      setInvoices(inv.data ?? [])
      setMessages(msg.data ?? [])
      setTimeline(tl.data ?? [])
      setLoading(false)
    }
    load()
  }, [router])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--navy)' }}>
        <div className="text-center">
          <div className="font-bebas text-3xl tracking-widest mb-2">KAPIC MEDIA</div>
          <div className="text-sm" style={{ color: 'var(--muted)' }}>Loading your portal...</div>
        </div>
      </div>
    )
  }

  if (!client) return null

  return (
    <div className="flex min-h-screen" style={{ background: 'var(--navy)' }}>
      <Sidebar client={client} activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 p-8 overflow-y-auto" style={{ marginLeft: 220 }}>
        {activeTab === 'overview' && (
          <Overview client={client} invoices={invoices} onboarding={onboarding} deliverables={deliverables} />
        )}
        {activeTab === 'onboarding' && (
          <Onboarding steps={onboarding} client={client} />
        )}
        {activeTab === 'project' && (
          <ProjectStatus timeline={timeline} deliverables={deliverables} client={client} />
        )}
        {activeTab === 'deliverables' && (
          <Deliverables deliverables={deliverables} />
        )}
        {activeTab === 'invoices' && (
          <Invoices invoices={invoices} />
        )}
        {activeTab === 'messages' && (
          <Messages initialMessages={messages} client={client} />
        )}
      </main>
    </div>
  )
}
