-- TolaX additions. Safe to run more than once. Supabase: SQL Editor > New query > paste > Run.
-- Run this only on the TolaX project (name: sarafa24).

-- 1. rate_history: read-only view over the real published rates. No fake or back-filled points.
create or replace view public.rate_history with (security_invoker = true) as
  select city, gold24, silver, published_at from public.rates;
grant select on public.rate_history to anon, authenticated;

-- 2. rate_basis: daily snapshots of the APGJSA / Formula estimate, written by the cron route.
create table if not exists public.rate_basis (
  id bigint generated always as identity primary key,
  city text not null,
  basis text not null check (basis in ('formula','counter')),
  gold24 numeric not null,
  spot_usd numeric,
  usd_pkr numeric,
  premium numeric,
  published_at timestamptz not null default now()
);
create index if not exists rate_basis_city_time on public.rate_basis (city, basis, published_at desc);
alter table public.rate_basis enable row level security;
drop policy if exists "anyone can read rate_basis" on public.rate_basis;
create policy "anyone can read rate_basis" on public.rate_basis for select using (true);
drop policy if exists "admins can write rate_basis" on public.rate_basis;
create policy "admins can write rate_basis" on public.rate_basis for insert
  with check (exists (select 1 from public.admins a where a.email = ((select auth.jwt()) ->> 'email')));

-- 3. Cron write path without a service_role key.
-- cron_auth keeps only a SHA-256 hash of CRON_SECRET. No policies, so nobody can read it through the API.
create table if not exists public.cron_auth (hash text primary key);
alter table public.cron_auth enable row level security;
-- After running this file, store the hash of the secret you set in Vercel as CRON_SECRET:
--   insert into public.cron_auth (hash) values (encode(sha256(convert_to('PASTE_YOUR_CRON_SECRET', 'utf8')), 'hex'));
create or replace function public.cron_log_basis(p_secret text, p_city text, p_basis text, p_gold24 numeric, p_spot numeric, p_fx numeric, p_premium numeric)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.cron_auth where hash = encode(sha256(convert_to(coalesce(p_secret, ''), 'utf8')), 'hex')) then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  if p_basis not in ('formula','counter') or p_gold24 <= 0 then raise exception 'bad input'; end if;
  insert into public.rate_basis (city, basis, gold24, spot_usd, usd_pkr, premium) values (p_city, p_basis, p_gold24, p_spot, p_fx, p_premium);
  delete from public.rate_basis where published_at < now() - interval '400 days';
end $$;
revoke all on function public.cron_log_basis(text, text, text, numeric, numeric, numeric, numeric) from public;
grant execute on function public.cron_log_basis(text, text, text, numeric, numeric, numeric, numeric) to anon, authenticated;

-- 4. The admin-editable basis inputs live in the existing public.settings table
-- (keys: usd_pkr, formula_premium, counter_premium). No change needed.
