-- ------------------------------------------------------------------
-- LSBAI — Supabase schema
-- ------------------------------------------------------------------
-- Run this in the Supabase SQL editor (or via `supabase db push`)
-- for the project referenced by SUPABASE_URL / SUPABASE_ANON_KEY.
-- ------------------------------------------------------------------

create extension if not exists "pgcrypto";

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text not null,
  zip_code text not null,
  property_type text check (property_type in ('residential', 'commercial')),
  service text check (
    service in ('roof_repair', 'roof_replacement', 'storm_damage', 'roof_inspection', 'not_sure')
  ),
  project_description text default '',
  urgency text check (
    urgency in ('emergency', 'within_a_few_days', 'within_a_few_weeks', 'just_researching')
  ),
  lead_status text not null default 'NEW' check (
    lead_status in ('NEW', 'QUALIFIED', 'CONTACTED', 'APPOINTMENT_BOOKED', 'WON', 'LOST')
  ),
  is_demo boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_status_idx on public.leads (lead_status);

-- Row Level Security
-- ------------------------------------------------------------------
-- This demo uses the Supabase anon key directly from Next.js API
-- routes (server-side only — never exposed to the browser). The
-- policies below allow the anon role to insert and read leads,
-- which is appropriate for a single-tenant demo deployment.
--
-- Before deploying for a real, paying client with a dashboard that
-- is reachable by more than one trusted operator, replace this with
-- authenticated policies scoped to that business's rows (e.g. a
-- `business_id` column + auth-based policies), rather than open
-- anon access.
-- ------------------------------------------------------------------

alter table public.leads enable row level security;

create policy "Allow anon insert" on public.leads
  for insert
  to anon
  with check (true);

create policy "Allow anon select" on public.leads
  for select
  to anon
  using (true);

create policy "Allow anon update" on public.leads
  for update
  to anon
  using (true)
  with check (true);
