'use client'
import { useState, useEffect, useRef } from 'react'
import { supabase } from '@/lib/supabase'
import { Message, Client } from '@/lib/types'

interface Props {
  initialMessages: Message[]
  client: Client
}

export default function Messages({ initialMessages, client }: Props) {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [body, setBody] = useState('')
  const [sending, setSending] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    const channel = supabase
      .channel('messages')
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'messages',
        filter: `client_id=eq.${client.id}`,
      }, payload => {
        setMessages(prev => [...prev, payload.new as Message])
      })
      .subscribe()
    return () => { supabase.removeChannel(channel) }
  }, [client.id])

  async function sendMessage(e: React.FormEvent) {
    e.preventDefault()
    if (!body.trim() || sending) return
    setSending(true)

    const res = await fetch('/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ client_id: client.id, body: body.trim(), sender_name: client.name }),
    })

    if (res.ok) setBody('')
    setSending(false)
  }

  function formatTime(str: string) {
    return new Date(str).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })
  }

  const initials = client.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)

  return (
    <div>
      <div className="mb-7">
        <div className="font-bebas text-4xl tracking-wide">Messages</div>
        <div className="text-sm mt-1" style={{ color: 'var(--muted)' }}>Direct line to Will and the Kapic Media team.</div>
      </div>

      <div className="rounded-xl flex flex-col" style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', minHeight: 400 }}>
        <div className="flex-1 overflow-y-auto p-6 space-y-4" style={{ maxHeight: 420 }}>
          {messages.length === 0 && (
            <div className="text-center py-10 text-sm" style={{ color: 'var(--muted)' }}>
              No messages yet. Send us a message below.
            </div>
          )}
          {messages.map(msg => {
            const isKapic = msg.sender === 'kapic'
            return (
              <div key={msg.id} className={`flex gap-3 ${isKapic ? 'flex-row-reverse' : ''}`}>
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                  style={{ background: isKapic ? 'var(--blue)' : 'rgba(255,255,255,0.15)' }}
                >
                  {isKapic ? 'WK' : initials}
                </div>
                <div className={`max-w-[72%] ${isKapic ? 'items-end' : 'items-start'} flex flex-col`}>
                  <div
                    className="px-4 py-2.5 rounded-xl text-sm leading-relaxed"
                    style={{
                      background: isKapic ? 'var(--blue)' : 'rgba(255,255,255,0.08)',
                      color: '#fff',
                    }}
                  >
                    {msg.body}
                  </div>
                  <div className="text-xs mt-1 px-1" style={{ color: 'var(--muted)' }}>
                    {formatTime(msg.created_at)} · {msg.sender_name}
                  </div>
                </div>
              </div>
            )
          })}
          <div ref={bottomRef} />
        </div>

        <form
          onSubmit={sendMessage}
          className="flex gap-3 p-4"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          <input
            type="text"
            value={body}
            onChange={e => setBody(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 rounded-lg px-4 py-2.5 text-sm text-white"
            style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid var(--border)' }}
          />
          <button
            type="submit"
            disabled={sending || !body.trim()}
            className="px-5 py-2.5 rounded-lg text-sm font-semibold transition-opacity"
            style={{ background: 'var(--blue)', color: '#fff', opacity: sending || !body.trim() ? 0.5 : 1 }}
          >
            {sending ? '...' : 'Send'}
          </button>
        </form>
      </div>
    </div>
  )
}
