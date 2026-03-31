# Kapic Media Client Portal
Live at: clients.kapicmedia.com

---

## STEP 1 — Push to GitHub

1. Go to github.com → click "+" → "New repository"
2. Name it: kapic-portal → set to Private → click "Create repository"
3. On the next screen, copy the two commands under "push an existing repository"
4. Open Terminal (Mac) or PowerShell (Windows)
5. cd into this folder, then run those two commands

---

## STEP 2 — Deploy to Vercel

1. Go to vercel.com → "Add New Project"
2. Import your kapic-portal GitHub repo
3. Click Deploy — leave all settings default
4. Wait ~60 seconds. You'll get a live URL like kapic-portal.vercel.app

---

## STEP 3 — Set up Supabase database

1. supabase.com → open kapic-portal project → SQL Editor → New Query
2. Open supabase-schema.sql from this folder
3. Copy everything → paste into SQL editor → click Run
4. You should see "Success. No rows returned."

---

## STEP 4 — Add environment variables to Vercel

Go to vercel.com → your project → Settings → Environment Variables. Add these four:

  NEXT_PUBLIC_SUPABASE_URL
  → Supabase: Settings → API → Project URL

  NEXT_PUBLIC_SUPABASE_ANON_KEY
  → Supabase: Settings → API → anon public key

  SUPABASE_SERVICE_ROLE_KEY
  → Supabase: Settings → API → service_role key (keep this private)

  NEXT_PUBLIC_SITE_URL
  → Value: https://clients.kapicmedia.com

After adding all four: Deployments → three dots on latest → Redeploy

---

## STEP 5 — Connect clients.kapicmedia.com

In Squarespace:
1. Settings → Domains → kapicmedia.com → DNS Settings
2. Add a record:
   Type: CNAME
   Host: clients
   Value: cname.vercel-dns.com
   TTL: 3600
3. Save

In Vercel:
1. Settings → Domains → Add Domain
2. Type: clients.kapicmedia.com → Add
3. SSL cert issues automatically (5-10 min)

Portal is live at clients.kapicmedia.com

---

## STEP 6 — Invite your first client

1. Go to clients.kapicmedia.com/admin (bookmark this)
2. Fill in name, company, email, package
3. Click "Create Client & Send Invite"
4. Client gets an email with a magic login link — one click, they're in

---

## ADDING CLIENT DATA IN SUPABASE

After inviting a client, go to Supabase → Table Editor to add their data:

TIMELINE (timeline_items table):
  Add rows with step_number, label, date_label, status (done/active/pending)

DELIVERABLES (deliverables table):
  Add rows with name, file_type (video/doc/img), status (delivered/pending)
  Paste Google Drive share link into drive_url

INVOICES (invoices table):
  amount is in CENTS — $2,500 = 250000
  status: pending / paid / overdue

ONBOARDING (onboarding_steps table):
  Auto-seeded when you invite a client
  Update status to done/active/pending as they complete steps
  Add real URLs to action_url (Google Doc links, calendar links, etc.)

---

## FILE STRUCTURE

app/login/page.tsx          Client login screen
app/dashboard/page.tsx      Main portal (all tabs)
app/admin/page.tsx          Invite new clients (you only — not linked publicly)
app/api/invite/route.ts     Creates client record + sends invite email
app/api/messages/route.ts   Saves client messages to database
components/Sidebar.tsx      Left navigation
components/Overview.tsx     Dashboard tab
components/Onboarding.tsx   Onboarding checklist tab
components/ProjectStatus.tsx Timeline and deliverable breakdown tab
components/Deliverables.tsx File download tab
components/Invoices.tsx     Invoice history tab
components/Messages.tsx     Real-time messaging tab
lib/supabase.ts             Database connection
lib/types.ts                TypeScript types
supabase-schema.sql         Run this once in Supabase SQL editor
