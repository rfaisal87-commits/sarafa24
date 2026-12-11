import { db } from "@/lib/db";
import { Row } from "@/lib/rates";
export async function latest(city: string) {
  const { data } = await db().from("rates").select("*").eq("city", city).order("published_at", { ascending: false }).limit(2);
  const [cur, prev] = (data ?? []) as Row[]; return { cur, prev };
}
// One point per day (the last rate published that day), oldest first.
export async function history(city: string, days: number) {
  const since = new Date(Date.now() - days * 864e5).toISOString();
  const { data } = await db().from("rates").select("gold24,silver,published_at").eq("city", city).gte("published_at", since).order("published_at", { ascending: true }).limit(1000);
  const byDay = new Map<string, { gold24: number; silver: number; at: string }>();
  for (const r of (data ?? []) as { gold24: number; silver: number; published_at: string }[]) byDay.set(r.published_at.slice(0, 10), { gold24: Number(r.gold24), silver: Number(r.silver), at: r.published_at });
  return [...byDay.values()];
}
