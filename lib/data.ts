import { unstable_cache } from "next/cache";
import { db } from "@/lib/db";
import { Row } from "@/lib/rates";
// Cached for 60 seconds so a visit does not wait on the database every time.
export const latest = (city: string) => unstable_cache(async () => {
  const { data } = await db().from("rates").select("*").eq("city", city).order("published_at", { ascending: false }).limit(2);
  const [cur, prev] = (data ?? []) as Row[]; return { cur, prev };
}, ["latest", city], { revalidate: 60, tags: ["rates"] })();
// One point per day (the last rate published that day), oldest first.
export const history = (city: string, days: number) => unstable_cache(async () => {
  const since = new Date(Date.now() - days * 864e5).toISOString();
  const { data } = await db().from("rates").select("gold24,silver,published_at").eq("city", city).gte("published_at", since).order("published_at", { ascending: true }).limit(1000);
  const byDay = new Map<string, { gold24: number; silver: number; at: string }>();
  for (const r of (data ?? []) as { gold24: number; silver: number; published_at: string }[]) byDay.set(r.published_at.slice(0, 10), { gold24: Number(r.gold24), silver: Number(r.silver), at: r.published_at });
  return [...byDay.values()];
}, ["history", city, String(days)], { revalidate: 300, tags: ["rates"] })();
export const lockEnabled = () => unstable_cache(async () => {
  const { data } = await db().from("settings").select("value").eq("key", "rate_lock_enabled").maybeSingle(); return data?.value === "true";
}, ["lock-enabled"], { revalidate: 60, tags: ["settings"] })();
