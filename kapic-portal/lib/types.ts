export type Client = {
  id: string
  created_at: string
  name: string
  company: string
  email: string
  package: string
  status: string
  notes: string | null
}

export type OnboardingStep = {
  id: string
  client_id: string
  step_number: number
  label: string
  description: string | null
  status: 'pending' | 'active' | 'done'
  completed_at: string | null
  action_label: string | null
  action_url: string | null
}

export type Deliverable = {
  id: string
  client_id: string
  created_at: string
  name: string
  file_type: 'video' | 'doc' | 'img'
  status: 'delivered' | 'pending'
  drive_url: string | null
  description: string | null
  delivered_at: string | null
}

export type Invoice = {
  id: string
  client_id: string
  created_at: string
  invoice_number: string
  description: string
  amount: number
  status: 'pending' | 'paid' | 'overdue'
  due_date: string
  paid_at: string | null
  quickbooks_id: string | null
}

export type Message = {
  id: string
  client_id: string
  created_at: string
  sender: 'client' | 'kapic'
  sender_name: string
  body: string
  read: boolean
}

export type TimelineItem = {
  id: string
  client_id: string
  step_number: number
  label: string
  date_label: string | null
  status: 'done' | 'active' | 'pending'
}
