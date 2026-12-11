Database changes (applied through the Supabase connector, in order):
schema.sql (rates, admins) > schema2.sql (profiles, vault, events) > schema3.sql (alerts, push, goals)
> audit1 (consolidated RLS policies, data checks, per-user caps) > wave2 (purchases, visits, settings, rate_locks, referral columns).
Rate lock is OFF by default (settings.rate_lock_enabled). Turn it on in Admin > Locks.
