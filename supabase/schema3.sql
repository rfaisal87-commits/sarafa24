-- Release 3 (already applied through the Supabase connector). Safe to re-run.

create table if not exists public.alerts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  city text not null, metal text not null check (metal in ('gold24','silver')),
  direction text not null check (direction in ('below','above')),
  price numeric not null, active boolean not null default true,
  last_sent timestamptz, created_at timestamptz not null default now()
);
create table if not exists public.push_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  endpoint text not null unique, p256dh text not null, auth text not null,
  created_at timestamptz not null default now()
);
create table if not exists public.goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null, target_tola numeric not null, saved_tola numeric not null default 0,
  created_at timestamptz not null default now()
);
create table if not exists public.push_keys (public_key text primary key);
create table if not exists public.push_secret (private_key text primary key);
create index if not exists alerts_city on public.alerts (city) where active;
alter table public.alerts enable row level security;
alter table public.push_subscriptions enable row level security;
alter table public.goals enable row level security;
alter table public.push_keys enable row level security;
alter table public.push_secret enable row level security;
drop policy if exists "own alerts" on public.alerts;
create policy "own alerts" on public.alerts for all using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists "admin read alerts" on public.alerts;
create policy "admin read alerts" on public.alerts for select using (exists (select 1 from public.admins a where a.email = (auth.jwt() ->> 'email')));
drop policy if exists "admin update alerts" on public.alerts;
create policy "admin update alerts" on public.alerts for update using (exists (select 1 from public.admins a where a.email = (auth.jwt() ->> 'email')));
drop policy if exists "own subs" on public.push_subscriptions;
create policy "own subs" on public.push_subscriptions for all using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists "admin read subs" on public.push_subscriptions;
create policy "admin read subs" on public.push_subscriptions for select using (exists (select 1 from public.admins a where a.email = (auth.jwt() ->> 'email')));
drop policy if exists "admin delete subs" on public.push_subscriptions;
create policy "admin delete subs" on public.push_subscriptions for delete using (exists (select 1 from public.admins a where a.email = (auth.jwt() ->> 'email')));
drop policy if exists "own goals" on public.goals;
create policy "own goals" on public.goals for all using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists "anyone reads public key" on public.push_keys;
create policy "anyone reads public key" on public.push_keys for select using (true);
drop policy if exists "admin reads private key" on public.push_secret;
create policy "admin reads private key" on public.push_secret for select using (exists (select 1 from public.admins a where a.email = (auth.jwt() ->> 'email')));
