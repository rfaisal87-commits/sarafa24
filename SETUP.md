# Sarafa24 – deploy notes
- Push to GitHub main: Vercel deploys by itself.
- Database changes are already applied (see supabase/README.md).
- Vercel env vars: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY (Config type), METALCHARTS_API_KEY (Secret).
- Supabase Auth > URL Configuration: Site URL and Redirect URLs (site + /**) must match the live domain. Change them when the custom domain is connected.
