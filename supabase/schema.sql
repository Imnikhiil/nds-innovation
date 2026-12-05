-- NDS Innovation — Supabase schema
-- Supabase Dashboard -> SQL Editor -> New query -> ye poora paste karo -> Run.

create extension if not exists pgcrypto;

-- ---------- Leads ----------
create table if not exists public.leads (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  source      text not null default 'contact' check (source in ('contact', 'quote')),
  name        text not null,
  email       text,
  phone       text,
  service     text,
  budget      text,
  message     text,
  quote       jsonb,                       -- calculator ke chune hue options
  status      text not null default 'new' check (status in ('new', 'contacted', 'won', 'lost')),
  notes       text not null default '',
  ip_hash     text                         -- rate limiting ke liye (hashed, raw IP nahi)
);

create index if not exists leads_created_idx  on public.leads (created_at desc);
create index if not exists leads_status_idx   on public.leads (status);
create index if not exists leads_iphash_idx   on public.leads (ip_hash, created_at desc);

-- RLS ON + koi policy nahi = anon/logged-in users leads ko na padh sakte, na likh sakte.
-- Site server pe service-role key se likhti/padhti hai (wo RLS bypass karti hai).
alter table public.leads enable row level security;

-- ---------- Testimonials ----------
create table if not exists public.testimonials (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null,
  role        text not null default '',
  quote       text not null,
  approved    boolean not null default false   -- true hone par hi site pe dikhega
);

alter table public.testimonials enable row level security;

drop policy if exists "public can read approved testimonials" on public.testimonials;
create policy "public can read approved testimonials"
  on public.testimonials for select
  to anon, authenticated
  using (approved = true);