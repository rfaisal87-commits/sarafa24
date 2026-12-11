# Sarafa24 – Marhala A-1 setup (Rates + Admin)

## 1. Supabase (database)
1. supabase.com > aap ka `sarafa24` project > **SQL Editor** > New query.
2. `supabase/schema.sql` ka poora text paste karein > **Run**.
3. Phir nayi query ma ye likh kar Run karein (apni asal email ke sath):
   `insert into public.admins (email) values ('YOUR_EMAIL_HERE');`
4. **Authentication > URL Configuration:** Site URL ma apna Vercel link daalein (deploy ke baad), aur Redirect URLs ma `https://aap-ka-link/**`.
5. **Project Settings > API:** do cheezen copy karein: **Project URL** aur **anon public key**.

## 2. GitHub
Is zip ke andar ki files repository `sarafa24` (private) ma upload karein
(Add file > Upload files, `node_modules` upload nahi karni).

## 3. Vercel
1. Vercel > Add New > Project > repository `sarafa24` chunein > Deploy se pehle **Environment Variables** ma ye teen daalein:
   - `NEXT_PUBLIC_SUPABASE_URL` = Project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = anon public key
   - `METALCHARTS_API_KEY` = aap ki MetalCharts key
2. Deploy dabayein. Link khulne par `/en` aur `/ur` dekhein.

## 4. Pehla rate
`aap-ka-link/en/admin` kholein > email dalein > email ka link kholein > 24K aur silver daalein > **Publish rates**.

Note: free plan ki wajah se world gold har 4 ghante ma update hota hai. Key kabhi chat ma ya GitHub ma na daalein.
