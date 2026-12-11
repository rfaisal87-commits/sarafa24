import { unstable_cache } from "next/cache";
export type Spot = { price: number; changePct: number; at: string; manual?: boolean };
export type Probe = { keyPresent: boolean; ok: boolean; status?: number; message: string; price?: number; at?: string };
const URL_ = "https://api.metalcharts.org/v1/prices?symbols=XAU";
// Calls MetalCharts once and says exactly what happened. Never includes the key.
export async function probeSpot(): Promise<Probe & { spot?: Spot }> {
  const key = (process.env.METALCHARTS_API_KEY ?? "").trim();
  if (!key) return { keyPresent: false, ok: false, message: "METALCHARTS_API_KEY is not set in this deployment. Add it in Vercel (Settings > Environment Variables, Production) and redeploy." };
  try {
    const r = await fetch(URL_, { headers: { Authorization: `Bearer ${key}` }, cache: "no-store", signal: AbortSignal.timeout(8000) });
    const text = await r.text(); let j: { success?: boolean; data?: { XAU?: { price?: number; changePercent24h?: number | null; timestamp?: string; stale?: boolean } }; error?: unknown; message?: string } = {};
    try { j = JSON.parse(text); } catch { /* not json */ }
    if (!r.ok) {
      const why = r.status === 401 ? "Key rejected (missing or invalid). Check the key value in Vercel." : r.status === 403 ? "Plan does not allow this request." : r.status === 429 ? "Request limit reached (free plan is 200 a month)." : "API error.";
      return { keyPresent: true, ok: false, status: r.status, message: `${why} ${String(j.message ?? (typeof j.error === "string" ? j.error : "")).slice(0, 160)}`.trim() };
    }
    const g = j.data?.XAU;
    if (!j.success || !g || typeof g.price !== "number") return { keyPresent: true, ok: false, status: r.status, message: `Unexpected reply: ${text.slice(0, 160)}` };
    if (g.stale) return { keyPresent: true, ok: false, status: r.status, message: "The feed says this gold price is stale (not updated for 5+ days).", price: g.price, at: g.timestamp };
    return { keyPresent: true, ok: true, status: r.status, message: "Live price received.", price: g.price, at: g.timestamp, spot: { price: g.price, changePct: g.changePercent24h ?? 0, at: g.timestamp ?? new Date().toISOString() } };
  } catch (e) { return { keyPresent: true, ok: false, message: `Could not reach MetalCharts: ${(e as Error).message}` }; }
}
let coolUntil = 0;
// Only a good answer is kept (4 hours, shared by all visitors). A failure is not kept, but we wait 10 minutes before asking again so a broken key cannot use up the monthly quota.
const live = unstable_cache(async () => { const p = await probeSpot(); if (!p.spot) throw new Error(p.message); return p.spot; }, ["spot-xau"], { revalidate: 14400 });
export async function getSpot(manual: number | null): Promise<Spot | null> {
  if (Date.now() > coolUntil) {
    try { return await live(); } catch (e) { coolUntil = Date.now() + 10 * 60e3; console.error("SPOT", (e as Error).message); }
  }
  return manual ? { price: manual, changePct: 0, at: "", manual: true } : null;
}
