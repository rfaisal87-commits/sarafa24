# TolaX (صرافہ 24) – project handoff

Gold and silver rate app and website for Pakistan, built for Faisal, owner of Pure Gold Jewellers (Faisalabad). It promotes his shop. Live: https://sarafa24.vercel.app

## How to work with Faisal
- He writes Roman Urdu. Reply in Roman Urdu, short and clear. He does not write code.
- Flow: listen, summarise, get confirmation, give a plan, get approval, then build. Do not build before the plan is approved. Report findings before changing anything when he asks for a review.
- Save credits. Deliver to a high standard. Say honestly what was not tested.
- Never ask him to paste keys in chat. Only the public Supabase URL and anon key are used in the app. No service_role key. `METALCHARTS_API_KEY` is a Vercel secret and stays out of client code and GitHub.

## Stack
Next.js 15 App Router, React 19, TypeScript, Tailwind 3, Supabase (Postgres, RLS, magic-link auth, Realtime, Storage), Vercel Hobby (region icn1), GitHub `rfaisal87-commits/sarafa24` (push to main deploys). PWA with web push. Tests: `npm test` (vitest). Lint: `npm run lint`. CI in `.github/workflows/ci.yml`.

Supabase project: `hvxpjvwqfzkssnnixfsn` (name `sarafa24`). Never touch his other projects (`karobar-ai`, `Faisal Jewellers`).

## Routes
- `/` English landing page, `/ur/welcome` Urdu landing page (`components/Landing.tsx`, copy in `lib/land.ts`).
- App: `/en` and `/ur`: rates, trends, calculator, zakat, vault, learn, showroom, alerts, account, purchases, visit, lock, feedback, help, privacy.
- Admin (`/{lang}/admin/...`): Rates (publish, live spot test), People, Visits, Locks, Service, Analytics, Photos, Feedback, QR codes.
- Admin = email listed in table `admins`. All checks are done by RLS.

## Key design decisions
- English and Urdu fully separate (RTL for Urdu). Fonts: Inter + Cinzel headings (EN), Noto Nastaliq Urdu (UR), loaded with next/font/google. Emerald + champagne gold theme, dark mode.
- Admin types only 24K per tola and silver per tola per city (6 cities). 22K/21K/18K = 24K × k / 24 plus optional adjust. 1 tola = 11.664 g.
- World gold XAU/USD from MetalCharts free plan (200 requests a month, cached 4 h, credit link required). Manual USD fallback. **Currently the live feed shows "Updated by us" on production, so it is falling back to manual. Cause not yet found. Use Admin > Rates > "Live world gold feed" > Test now.**
- AI rate reader: skipped by Faisal. Do not build.
- Rates are published by hand by the shop (like the Pakistani sarafa association rate). Automatic rates were researched: local rate = ounce × USD/PKR × 0.375 + local premium (about Rs 6,000–8,000 per tola in Nov 2026, per pakgoldprice.pk). Not approved yet. Would need paid API, scheduler and his premium.
- Version 1 is free. TolaX Plus (paid) comes later. Backlog is in Faisal's memory file `/areas/sarafa24-roadmap.md`.

## Database notes
RLS on every table. Policies wrap `auth.uid()` as `(select auth.uid())`. Abuse limits: `cap_rows` triggers, `feedback_limit` (5 an hour per IP), `events_guard` (300 an hour per IP, 90-day cleanup). Storage bucket `showroom` is public read, admin write. Realtime is on for `rates`. Migrations were applied through the Supabase connector (SQL files in `supabase/` are older).

## Deploy and test
- Local build: `npm run build`. Screenshots were taken with Playwright against a fake PostgREST server.
- Push: sync to the GitHub clone and `git push origin HEAD:main`. Vercel deploys in 1–2 minutes. Check status with `gh api repos/rfaisal87-commits/sarafa24/commits/<sha>/status`.

## Open items (waiting on Faisal)
1. Correct shop address text. The app still says "Shop 5, Chase Up Plaza, Satiana Road, Faisalabad", which he says is wrong. The map button already uses his own link https://maps.app.goo.gl/q1Jm1xKRuZLCfXZc7. Address text appears in `lib/t.ts` (`disc`, `SHOP`), JSON-LD in `app/[lang]/page.tsx`, share image `app/api/share/route.tsx`, privacy text.
2. Result of "Test now" for the live gold feed.
3. Google review link (Admin > Feedback). Real showroom photos (Admin > Photos). His own logo if he has one (current logo is a generated gold ingot mark).
4. Landing page refresh reportedly opens the app on his computer. Server returns 200 with no redirect, so it is probably his installed PWA or browser autocomplete. He was asked to test in an incognito window. Result not yet known.
5. Money decisions: Vercel Pro (Hobby is non-commercial), Supabase backups (free plan has none), second admin email, uptime monitor.
6. Landing page screenshots are sample data. Replace with real rates if he wants.

## Not tested end to end (no real login or phone available)
Login and Vault, goals, push delivery, admin People/Visits/Locks/Service/Analytics/QR/Photos upload, feedback submit on production, realtime update on publish.

## Caveats to repeat
Privacy policy needs a lawyer. Zakat needs an aalim's confirmation. Re-check MetalCharts terms before launch. Rate-lock terms are his decision (feature is OFF by default, toggle in Admin > Locks). The share image is English only.

## TolaX update (2026-12-18)
- Brand is now TolaX (ٹولا ایکس). Repo, Supabase project and Vercel URL still say sarafa24.
- Tokens: light #FAF8F5/#FFFFFF/#E7E2D8, brand #043927, elevated #074933, accents #D4AF37/#E5C158, up #15803D, down #B91C1C, stale #B45309 (rates older than 4h).
- Rate basis switcher on Rates: board (typed by shop), formula (world gold x settings.usd_pkr + settings.formula_premium), counter (board + settings.counter_premium). A basis with missing inputs is hidden and falls back to board. Inputs are edited in Admin > Rates.
- supabase/schema_tolax.sql (rate_history view, rate_basis, cron_log_basis) is NOT applied to the live database yet. Run it, then insert the hash of CRON_SECRET into cron_auth.
- vercel.json cron runs daily (Hobby limit). Change to "0 */4 * * *" only after upgrading to Vercel Pro.
- Share image Urdu uses Vazirmatn because Satori cannot read Noto Naskh/Nastaliq GSUB tables; Urdu word order is reversed in code for the same reason.
- Local `next build` needs Google Fonts; in a sandbox set NEXT_FONT_GOOGLE_MOCKED_RESPONSES to a mock module.
