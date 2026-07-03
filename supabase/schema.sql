-- KINETIK Supabase schema.
-- Run this in the Supabase SQL editor (Project > SQL Editor > New query) once,
-- against project wrcpwdctehjsvulcgfpk. Safe to re-run (uses IF NOT EXISTS / OR REPLACE).

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  order_number text not null,
  status text not null default 'pending', -- pending | paid | cod | failed
  payment_method text not null,           -- card | cod
  items jsonb not null,
  subtotal numeric not null,
  delivery numeric not null,
  total numeric not null,
  shipping jsonb not null,
  created_at timestamptz not null default now()
);

alter table public.orders enable row level security;

drop policy if exists "Users can view their own orders" on public.orders;
create policy "Users can view their own orders"
  on public.orders for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert their own orders" on public.orders;
create policy "Users can insert their own orders"
  on public.orders for insert
  with check (auth.uid() = user_id);

-- Newsletter signups (Home page footer form). Public insert, no public read.
create table if not exists public.subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

alter table public.subscribers enable row level security;

drop policy if exists "Anyone can subscribe" on public.subscribers;
create policy "Anyone can subscribe"
  on public.subscribers for insert
  with check (true);
