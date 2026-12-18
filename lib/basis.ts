import { unstable_cache } from "next/cache";
import { db } from "@/lib/db";
import { TOLA_G } from "@/lib/rates";
export const BASES = ["board", "formula", "counter"] as const;
export type Basis = (typeof BASES)[number];
export const toBasis = (s?: string): Basis => (BASES as readonly string[]).includes(s ?? "") ? (s as Basis) : "board";
const OZ_G = 31.1035;
export type BasisSettings = { usd_pkr?: string; formula_premium?: string; counter_premium?: string };
export const basisSettings = () => unstable_cache(async () => {
  const { data } = await db().from("settings").select("key,value").in("key", ["usd_pkr", "formula_premium", "counter_premium"]);
  return Object.fromEntries(((data ?? []) as { key: string; value: string }[]).map((r) => [r.key, r.value])) as BasisSettings;
}, ["basis-settings"], { revalidate: 60, tags: ["settings"] })();
const n = (v?: string) => { const x = Number((v ?? "").replace(/,/g, "")); return v !== undefined && v.trim() !== "" && Number.isFinite(x) ? x : null; };
// 24K per tola for each basis. Returns null when the inputs for that basis are missing, so the page never invents a rate.
export function formulaGold24(spotUsdPerOz: number | null, s: BasisSettings): number | null {
  const fx = n(s.usd_pkr); if (!spotUsdPerOz || !fx || fx <= 0) return null;
  return Math.round((spotUsdPerOz * fx * TOLA_G) / OZ_G + (n(s.formula_premium) ?? 0));
}
export function counterGold24(board: number, s: BasisSettings): number | null { const p = n(s.counter_premium); return p === null ? null : Math.round(board + p); }
export function basisGold24(b: Basis, board: number, spotUsdPerOz: number | null, s: BasisSettings): number | null {
  return b === "board" ? board : b === "formula" ? formulaGold24(spotUsdPerOz, s) : counterGold24(board, s);
}
