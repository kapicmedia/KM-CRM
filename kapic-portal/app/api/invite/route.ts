import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

export async function POST(req: NextRequest) {
  const { name, company, email, package: pkg, notes } = await req.json()

  if (!name || !company || !email) {
    return NextResponse.json({ error: 'name, company, and email are required' }, { status: 400 })
  }

  const admin = supabaseAdmin()

  // 1. Create client record
  const { data: client, error: clientError } = await admin
    .from('clients')
    .insert({ name, company, email, package: pkg ?? 'Retainer', notes: notes ?? null })
    .select()
    .single()

  if (clientError) return NextResponse.json({ error: clientError.message }, { status: 500 })

  // 2. Seed default onboarding steps
  const defaultSteps = [
    { step_number: 1, label: 'Sign service agreement', status: 'pending', action_label: 'Sign Now', action_url: '#' },
    { step_number: 2, label: 'Pay first invoice', status: 'pending', action_label: null, action_url: null },
    { step_number: 3, label: 'Complete brand intake form', status: 'pending', action_label: 'Open Form', action_url: '#' },
    { step_number: 4, label: 'Confirm shoot day logistics', status: 'pending', action_label: null, action_url: null },
    { step_number: 5, label: 'Review brand video script', status: 'pending', action_label: null, action_url: null },
    { step_number: 6, label: 'Approve final deliverables', status: 'pending', action_label: null, action_url: null },
  ]

  await admin.from('onboarding_steps').insert(
    defaultSteps.map(s => ({ ...s, client_id: client.id, description: null, completed_at: null }))
  )

  // 3. Send magic link invite via Supabase Auth
  const { error: inviteError } = await admin.auth.admin.inviteUserByEmail(email, {
    redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/dashboard`,
    data: { client_id: client.id },
  })

  if (inviteError) return NextResponse.json({ error: inviteError.message }, { status: 500 })

  return NextResponse.json({ ok: true, client_id: client.id })
}
