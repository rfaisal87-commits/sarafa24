-- Release 2. Safe to run more than once. Supabase: SQL Editor > New query > paste > Run
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, name text, mobile text, city text,
  wa_consent boolean not null default false,
  source text,
  created_at timestamptz not null default now()
);
create table if not exists public.vault_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text, metal text not null, k numeric, w numeric not null, unit text not null, paid numeric,
  created_at timestamptz not null default now()
);
create table if not exists public.events (
  id bigint generated always as identity primary key,
  name text not null, path text, src text, lang text,
  created_at timestamptz not null default now()
);
create index if not exists events_time on public.events (created_at desc);
alter table public.profiles enable row level security;
alter table public.vault_items enable row level security;
alter table public.events enable row level security;
drop policy if exists "own profile read" on public.profiles;
create policy "own profile read" on public.profiles for select using (id = auth.uid() or exists (select 1 from public.admins a where a.email = (auth.jwt() ->> 'email')));
drop policy if exists "own profile insert" on public.profiles;
create policy "own profile insert" on public.profiles for insert with check (id = auth.uid());
drop policy if exists "own profile update" on public.profiles;
create policy "own profile update" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());
drop policy if exists "own vault" on public.vault_items;
create policy "own vault" on public.vault_items for all using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists "anyone can log events" on public.events;
create policy "anyone can log events" on public.events for insert with check (true);
drop policy if exists "admins read events" on public.events;
create policy "admins read events" on public.events for select using (exists (select 1 from public.admins a where a.email = (auth.jwt() ->> 'email')));
