-- =========================================================
-- Family Fund Passbook — Supabase schema
-- Run this in Supabase Dashboard → SQL Editor → New query
-- =========================================================

create extension if not exists "uuid-ossp";

-- 1. Family members (viewers, no login needed for them)
create table if not exists family_members (
  id uuid primary key default uuid_generate_v4(),
  full_name text not null,
  role text not null default 'viewer', -- 'viewer' (default) — admin is via Supabase Auth
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 2. Contributions (money coming in)
create table if not exists contributions (
  id uuid primary key default uuid_generate_v4(),
  member_id uuid references family_members(id) on delete set null,
  amount numeric(12,2) not null check (amount >= 0),
  month date not null, -- store as first-of-month, e.g. 2026-07-01
  paid_at timestamptz not null default now(),
  proof_url text,
  notes text,
  created_at timestamptz not null default now()
);

-- 3. Expenses (money going out)
create table if not exists expenses (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  amount numeric(12,2) not null check (amount >= 0),
  category text not null default 'other',
  paid_by uuid references family_members(id) on delete set null,
  spent_at date not null default current_date,
  receipt_url text,
  created_at timestamptz not null default now()
);

-- 4. Savings goal (optional, single active goal for MVP)
create table if not exists goals (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  target_amount numeric(12,2) not null check (target_amount >= 0),
  target_date date,
  created_at timestamptz not null default now()
);

-- =========================================================
-- Row Level Security
-- Everyone (including anonymous visitors) can VIEW everything.
-- Only signed-in users (your admin account) can add/edit/delete.
-- =========================================================

alter table family_members enable row level security;
alter table contributions  enable row level security;
alter table expenses       enable row level security;
alter table goals          enable row level security;

-- Public read access
create policy "Public can view members" on family_members
  for select using (true);
create policy "Public can view contributions" on contributions
  for select using (true);
create policy "Public can view expenses" on expenses
  for select using (true);
create policy "Public can view goals" on goals
  for select using (true);

-- Admin (any authenticated user) can write
create policy "Admin can insert members" on family_members
  for insert to authenticated with check (true);
create policy "Admin can update members" on family_members
  for update to authenticated using (true);
create policy "Admin can delete members" on family_members
  for delete to authenticated using (true);

create policy "Admin can insert contributions" on contributions
  for insert to authenticated with check (true);
create policy "Admin can update contributions" on contributions
  for update to authenticated using (true);
create policy "Admin can delete contributions" on contributions
  for delete to authenticated using (true);

create policy "Admin can insert expenses" on expenses
  for insert to authenticated with check (true);
create policy "Admin can update expenses" on expenses
  for update to authenticated using (true);
create policy "Admin can delete expenses" on expenses
  for delete to authenticated using (true);

create policy "Admin can insert goals" on goals
  for insert to authenticated with check (true);
create policy "Admin can update goals" on goals
  for update to authenticated using (true);
create policy "Admin can delete goals" on goals
  for delete to authenticated using (true);

-- =========================================================
-- Realtime: let the dashboard auto-update when data changes
-- =========================================================
alter publication supabase_realtime add table contributions;
alter publication supabase_realtime add table expenses;
alter publication supabase_realtime add table family_members;
alter publication supabase_realtime add table goals;
