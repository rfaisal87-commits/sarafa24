import { revalidateTag } from "next/cache";
// eslint-disable-next-line @typescript-eslint/no-require-imports
const webpush = require("web-push") as typeof import("web-push");
import { createClient } from "@supabase/supabase-js";
export const dynamic = "force-dynamic";
export const maxDuration = 60;
const SIX = 12 * 3600e3;
export async function POST(req: Request) {
  const token = (req.headers.get("authorization") ?? "").replace(/^Bearer /i, "");
  if (!token) return Response.json({ error: "no token" }, { status: 401 });
  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { global: { headers: { Authorization: `Bearer ${token}` } }, auth: { persistSession: false } });
  const { data: adm } = await sb.from("admins").select("email").limit(1);
  if (!adm?.length) return Response.json({ error: "not admin" }, { status: 403 });
  const body = (await req.json().catch(() => ({}))) as { cities?: unknown }; const cities = (Array.isArray(body.cities) ? body.cities : []).filter((c): c is string => typeof c === "string").slice(0, 10);
  revalidateTag("rates"); // show the new rates to visitors straight away
  const { data: sec } = await sb.from("push_secret").select("private_key").limit(1).single();
  const { data: pk } = await sb.from("push_keys").select("public_key").limit(1).single();
  if (!sec || !pk) return Response.json({ sent: 0, error: "no keys" });
  webpush.setVapidDetails("mailto:info@puregoldpk.com", pk.public_key, sec.private_key);
  let sent = 0;
  for (const city of cities) {
    const { data: r } = await sb.from("rates").select("gold24,silver").eq("city", city).order("published_at", { ascending: false }).limit(1);
    const rate = r?.[0]; if (!rate) continue;
    const { data: alerts } = await sb.from("alerts").select("*").eq("city", city).eq("active", true);
    for (const a of alerts ?? []) {
      const val = Number(a.metal === "silver" ? rate.silver : rate.gold24);
      const hit = a.direction === "below" ? val <= Number(a.price) : val >= Number(a.price);
      if (!hit || (a.last_sent && Date.now() - new Date(a.last_sent).getTime() < SIX)) continue;
      const { data: subs } = await sb.from("push_subscriptions").select("*").eq("user_id", a.user_id);
      const payload = JSON.stringify({ title: `${a.metal === "silver" ? "Silver" : "24K gold"} · ${city}`, body: `Now Rs ${Math.round(val).toLocaleString("en-PK")} per tola (your alert: ${a.direction} Rs ${Math.round(Number(a.price)).toLocaleString("en-PK")})`, url: `/en?city=${city}` });
      let ok = false;
      const list = subs ?? [];
      for (let i = 0; i < list.length; i += 20) {
        await Promise.all(list.slice(i, i + 20).map(async (s) => {
          try { await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, payload, { TTL: 3600 }); ok = true; sent++; }
          catch (e) { const code = (e as { statusCode?: number }).statusCode; if (code === 404 || code === 410) await sb.from("push_subscriptions").delete().eq("id", s.id); }
        }));
      }
      if (ok) await sb.from("alerts").update({ last_sent: new Date().toISOString() }).eq("id", a.id);
    }
  }
  return Response.json({ sent });
}
