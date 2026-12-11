export type Spot = { price: number; changePct: number; at: string; manual?: boolean };
// One shared fetch for all visitors, refreshed about every 4 hours (fits the free plan of 200 requests a month).
export async function getSpot(manual: number | null): Promise<Spot | null> {
  const key = process.env.METALCHARTS_API_KEY;
  if (key) {
    try {
      const r = await fetch("https://api.metalcharts.org/v1/prices", { headers: { Authorization: `Bearer ${key}` }, next: { revalidate: 14400 } });
      const j = await r.json();
      const g = j?.data?.XAU;
      if (j?.success && g && !g.stale) return { price: g.price, changePct: g.changePercent24h, at: g.timestamp };
    } catch {}
  }
  return manual ? { price: manual, changePct: 0, at: "", manual: true } : null;
}
