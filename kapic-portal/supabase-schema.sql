-- Run this entire file in your Supabase SQL editor (Project > SQL Editor > New Query)

-- Clients table
create table public.clients (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  company text not null,
  email text not null unique,
  package text not null default 'Retainer',
  status text not null default 'active',
  notes text
);

-- Onboarding steps table
create table public.onboarding_steps (
  id uuid default gen_random_uuid() primary key,
  client_id uuid references public.clients(id) on delete cascade not null,
  step_number integer not null,
  label text not null,
  description text,
  status text not null default 'pending', -- pending, active, done
  completed_at timestamp with time zone,
  action_label text,
  action_url text
);

-- Deliverables table
create table public.deliverables (
  id uuid default gen_random_uuid() primary key,
  client_id uuid references public.clients(id) on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  file_type text not null default 'doc', -- video, doc, img
  status text not null default 'pending', -- delivered, pending
  drive_url text,
  description text,
  delivered_at timestamp with time zone
);

-- Invoices table
create table public.invoices (
  id uuid default gen_random_uuid() primary key,
  client_id uuid references public.clients(id) on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  invoice_number text not null,
  description text not null,
  amount integer not null, -- stored in cents
  status text not null default 'pending', -- pending, paid, overdue
  due_date date not null,
  paid_at timestamp with time zone,
  quickbooks_id text
);

-- Messages table
create table public.messages (
  id uuid default gen_random_uuid() primary key,
  client_id uuid references public.clients(id) on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  sender text not null, -- 'client' or 'kapic'
  sender_name text not null,
  body text not null,
  read boolean default false
);

-- Project timeline table
create table public.timeline_items (
  id uuid default gen_random_uuid() primary key,
  client_id uuid references public.clients(id) on delete cascade not null,
  step_number integer not null,
  label text not null,
  date_label text,
  status text not null default 'pending' -- done, active, pending
);

-- Enable Row Level Security
alter table public.clients enable row level security;
alter table public.onboarding_steps enable row level security;
alter table public.deliverables enable row level security;
alter table public.invoices enable row level security;
alter table public.messages enable row level security;
alter table public.timeline_items enable row level security;

-- RLS Policies: clients can only see their own data
-- Match by email from Supabase auth
create policy "Clients see own record" on public.clients
  for select using (email = auth.jwt() ->> 'email');

create policy "Clients see own onboarding" on public.onboarding_steps
  for select using (
    client_id in (select id from public.clients where email = auth.jwt() ->> 'email')
  );

create policy "Clients see own deliverables" on public.deliverables
  for select using (
    client_id in (select id from public.clients where email = auth.jwt() ->> 'email')
  );

create policy "Clients see own invoices" on public.invoices
  for select using (
    client_id in (select id from public.clients where email = auth.jwt() ->> 'email')
  );

create policy "Clients see own messages" on public.messages
  for select using (
    client_id in (select id from public.clients where email = auth.jwt() ->> 'email')
  );

create policy "Clients can send messages" on public.messages
  for insert with check (
    client_id in (select id from public.clients where email = auth.jwt() ->> 'email')
    and sender = 'client'
  );

create policy "Clients mark messages read" on public.messages
  for update using (
    client_id in (select id from public.clients where email = auth.jwt() ->> 'email')
  );

create policy "Clients see own timeline" on public.timeline_items
  for select using (
    client_id in (select id from public.clients where email = auth.jwt() ->> 'email')
  );

-- Service role bypass (for your admin API routes)
create policy "Service role full access clients" on public.clients
  for all using (auth.role() = 'service_role');
create policy "Service role full access onboarding" on public.onboarding_steps
  for all using (auth.role() = 'service_role');
create policy "Service role full access deliverables" on public.deliverables
  for all using (auth.role() = 'service_role');
create policy "Service role full access invoices" on public.invoices
  for all using (auth.role() = 'service_role');
create policy "Service role full access messages" on public.messages
  for all using (auth.role() = 'service_role');
create policy "Service role full access timeline" on public.timeline_items
  for all using (auth.role() = 'service_role');
