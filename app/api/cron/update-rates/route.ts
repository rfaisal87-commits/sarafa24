import { timingSafeEqual } from "crypto";
import { db } from "@/lib/db";
import { CITIES } from "@/lib/rates";
import { basisSettings, counterGold24, formulaGold24 } from "@/lib/basis";
import { getSpot } from "@/lib/spot";
export const dynamic = "force-dynamic";
export const maxDuration = 60;
// Vercel Cron calls this with "Authorization: Bearer <CRON_SECRET>". It never publishes the shop's board rate;
// it only logs the formula and counter estimates into rate_basis, through a secret-checked database function.
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET ?? "";
  const got = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  const a = Buffer.from(got), b = Buffer.from(secret);
  if (!secret || a.length !== b.length || !timingSafeEqual(a, b)) return Response.json({ ok: false }, { status: 401 });
  const sb = db(); const s = await basisSettings(); const out: Record<string, string> = {};
  const errors: string[] = []; const skipped: string[] = [];
  for (const city of CITIES) {
    const { data } = await sb.from("rates").select("gold24,spot_manual").eq("city", city).order("published_at", { ascending: false }).limit(1);
    const r = data?.[0]; if (!r) { out[city] = "no board rate"; skipped.push(`${city}: no board rate`); continue; }
    const spot = await getSpot(r.spot_manual ?? null); const f = formulaGold24(spot?.price ?? null, s); const c = counterGold24(Number(r.gold24), s); const done: string[] = [];
    if (f) {
      const { error } = await sb.rpc("cron_log_basis", { p_secret: secret, p_city: city, p_basis: "formula", p_gold24: f, p_spot: spot?.price ?? null, p_fx: Number(s.usd_pkr) || null, p_premium: Number(s.formula_premium) || 0 });
      if (error) { errors.push(`${city} formula: ${error.message}`); done.push("formula: write failed"); } else done.push("formula ok");
    } else skipped.push(`${city}: formula inputs missing`);
    if (c) {
      const { error } = await sb.rpc("cron_log_basis", { p_secret: secret, p_city: city, p_basis: "counter", p_gold24: c, p_spot: null, p_fx: null, p_premium: Number(s.counter_premium) || 0 });
      if (error) { errors.push(`${city} counter: ${error.message}`); done.push("counter: write failed"); } else done.push("counter ok");
    } else skipped.push(`${city}: counter inputs missing`);
    out[city] = done.join(", ") || "inputs missing";
  }
  const ok = errors.length === 0 && skipped.length === 0;
  return Response.json({ ok, out, errors, skipped }, { status: ok ? 200 : 500 });
}
