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
revoke all on public.leads from anon, authenticated;

-- ---------- Testimonials ----------
create table if not exists public.testimonials (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null,
  role        text not null default '',
  quote       text not null,
  approved    boolean not null default false,  -- true hone par hi site pe dikhega
  rating      smallint not null default 5 check (rating between 1 and 5),
  email       text,                            -- private (sirf admin)
  project     text,
  source      text not null default 'admin' check (source in ('admin', 'form')),
  ip_hash     text                             -- rate limiting ke liye (hashed)
);

-- Purani DB ke liye (table pehle se ho): naye columns jodo
alter table public.testimonials
  add column if not exists rating   smallint not null default 5 check (rating between 1 and 5),
  add column if not exists email    text,
  add column if not exists project  text,
  add column if not exists source   text not null default 'admin' check (source in ('admin', 'form')),
  add column if not exists ip_hash  text;

create index if not exists testimonials_iphash_idx on public.testimonials (ip_hash, created_at desc);

-- RLS ON + koi policy nahi + anon/authenticated ke grants hata diye = sirf server (service-role) padh/likh sakta hai.
alter table public.testimonials enable row level security;
drop policy if exists "public can read approved testimonials" on public.testimonials;
revoke all on public.testimonials from anon, authenticated;

-- ---------- Subscribers (free checklist) ----------
create table if not exists public.subscribers (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  email       text not null,
  source      text not null default 'checklist',
  ip_hash     text
);
create unique index if not exists subscribers_email_key on public.subscribers (lower(email));
create index if not exists subscribers_iphash_idx on public.subscribers (ip_hash, created_at desc);
alter table public.subscribers enable row level security;
revoke all on public.subscribers from anon, authenticated;

-- ---------- Admin login attempts (brute-force lockout) ----------
create table if not exists public.auth_attempts (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  ip_hash     text not null
);
create index if not exists auth_attempts_ip_idx on public.auth_attempts (ip_hash, created_at desc);
alter table public.auth_attempts enable row level security;
revoke all on public.auth_attempts from anon, authenticated;