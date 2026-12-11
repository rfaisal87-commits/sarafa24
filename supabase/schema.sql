-- Safe to run more than once. Supabase: SQL Editor > New query > paste > Run
create table if not exists public.rates (
  id bigint generated always as identity primary key,
  city text not null,
  gold24 numeric not null,           -- 24K price per tola, typed by admin
  silver numeric not null,           -- silver price per tola
  adj22 numeric not null default 0,  -- optional adjustments added to the calculated carat price
  adj21 numeric not null default 0,
  adj18 numeric not null default 0,
  spot_manual numeric,               -- world gold USD per ounce, used if the live feed is unavailable
  published_at timestamptz not null default now()
);
create index if not exists rates_city_time on public.rates (city, published_at desc);
create table if not exists public.admins (email text primary key);
alter table public.rates enable row level security;
alter table public.admins enable row level security;
drop policy if exists "anyone can read rates" on public.rates;
create policy "anyone can read rates" on public.rates for select using (true);
drop policy if exists "admins can publish rates" on public.rates;
create policy "admins can publish rates" on public.rates for insert
  with check (exists (select 1 from public.admins a where a.email = (auth.jwt() ->> 'email')));
drop policy if exists "admins can read admin list" on public.admins;
create policy "admins can read admin list" on public.admins for select using (email = (auth.jwt() ->> 'email'));
-- After running, add yourself as admin (replace with your real email):
-- insert into public.admins (email) values ('YOUR_EMAIL_HERE');
