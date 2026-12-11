import Link from "next/link";
import { db } from "@/lib/db";
import { getSpot } from "@/lib/spot";
import { T, CITY_UR } from "@/lib/t";
import { CARATS, CITIES, Row, adjOf, caratPrice, fmt } from "@/lib/rates";
export const revalidate = 60;
export default async function Rates({ params, searchParams }: { params: Promise<{ lang: string }>; searchParams: Promise<{ city?: string }> }) {
  const { lang } = await params; const l = lang === "ur" ? "ur" : "en"; const t = T[l];
  const q = (await searchParams).city; const city = CITIES.includes(q as never) ? (q as string) : "Faisalabad";
  const { data } = await db().from("rates").select("*").eq("city", city).order("published_at", { ascending: false }).limit(2);
  const [cur, prev] = (data ?? []) as Row[];
  const spot = await getSpot(cur?.spot_manual ?? null);
  const cn = (c: string) => (l === "ur" ? CITY_UR[c] : c);
  const when = cur ? new Date(cur.published_at).toLocaleTimeString("en-PK", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Karachi" }) : "";
  const arrow = (a: number, b?: number) => (b === undefined || a === b ? "" : a > b ? "▲" : "▼");
  const col = (a: number, b?: number) => (b === undefined || a === b ? "" : a > b ? "text-green-700" : "text-red-700");
  return (
    <main className="flex flex-col gap-3 px-5 pb-8 pt-6">
      <div className="flex items-center justify-between">
        <div><p className="text-[13px] font-semibold text-mute">{t.kick}</p><h1 className="text-3xl font-extrabold">{l === "ur" ? "صرافہ 24" : "Sarafa24"}</h1></div>
        <Link href={`/${l === "ur" ? "en" : "ur"}?city=${city}`} className="rounded-full bg-chip px-3.5 py-2 text-[13px] font-bold">{t.other}</Link>
      </div>
      {spot && (<div className="flex items-center justify-between rounded-2xl bg-ink px-4 py-2.5 text-white">
        <div><p className="text-xs font-semibold text-[#D9C79A]">{t.spot}</p><p dir="ltr" className="num text-[22px] font-extrabold">${spot.price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p></div>
        <div className="text-end"><p dir="ltr" className={`num text-sm font-bold ${spot.changePct < 0 ? "text-[#F2A199]" : "text-[#7FD6A0]"}`}>{spot.manual ? "" : `${spot.changePct < 0 ? "▼" : "▲"} ${Math.abs(spot.changePct).toFixed(2)}%`}</p>
          <p className="text-xs text-[#D9C79A]">{spot.manual ? t.manual : new Date(spot.at).toLocaleTimeString("en-PK", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Karachi" })}</p></div></div>)}
      {spot && !spot.manual && <a href="https://metalcharts.org" rel="noopener" className="text-[11px] text-mute">{t.credit}</a>}
      <div className="-mx-5 flex gap-2 overflow-x-auto px-5">{CITIES.map((c) => (<Link key={c} href={`/${l}?city=${c}`} className={`flex-none rounded-full px-4 py-2.5 text-sm font-semibold ${c === city ? "bg-ink text-white" : "bg-chip"}`}>{cn(c)}</Link>))}</div>
      {!cur ? <p className="rounded-2xl bg-white p-5 text-sm text-mute">{t.none}</p> : (<>
        <section className="rounded-3xl border border-[#E8E4DA] bg-white p-5 shadow-sm">
          <p className="text-sm font-bold text-[#7A5F2A]">{t.k24} · {cn(city)} · {t.per}</p>
          <p className="num text-[44px] font-extrabold leading-tight tracking-tight">Rs {fmt(cur.gold24)}</p>
          <div className="flex items-center justify-between"><p className={`text-sm font-bold ${col(cur.gold24, prev?.gold24)}`}>{arrow(cur.gold24, prev?.gold24)} {prev && cur.gold24 !== prev.gold24 ? `Rs ${fmt(Math.abs(cur.gold24 - prev.gold24))}` : ""}</p><p className="text-xs text-mute">{t.updated}: {when}</p></div>
        </section>
        <div className="flex flex-col gap-2">
          {CARATS.map((k) => { const p = caratPrice(cur.gold24, k, adjOf(cur, k)); const o = prev ? caratPrice(prev.gold24, k, adjOf(prev, k)) : undefined; return (
            <div key={k} className="flex h-[52px] items-center justify-between rounded-2xl bg-white px-4"><div><p className="font-bold">{l === "ur" ? `${k} قیراط` : `${k}K`}</p><p className="text-xs text-mute">{t.per}</p></div><p className="flex items-center gap-2"><span className={`text-xs ${col(p, o)}`}>{arrow(p, o)}</span><span className="num text-lg font-bold">Rs {fmt(p)}</span></p></div>); })}
          <div className="flex h-[52px] items-center justify-between rounded-2xl bg-white px-4"><div><p className="font-bold">{t.silver}</p><p className="text-xs text-mute">{t.per}</p></div><p className="flex items-center gap-2"><span className={`text-xs ${col(cur.silver, prev?.silver)}`}>{arrow(cur.silver, prev?.silver)}</span><span className="num text-lg font-bold">Rs {fmt(cur.silver)}</span></p></div>
        </div></>)}
      <p className="text-center text-xs text-mute">{t.note}</p>
      <div className="flex items-center justify-between rounded-2xl bg-sand px-4 py-3"><div><p className="text-[15px] font-extrabold">{t.promo}</p><p className="text-xs">{t.promo2}</p></div>
        <a href="https://wa.me/923009665770" className="rounded-full bg-ink px-4 py-3 text-sm font-bold text-white">{t.wa}</a></div>
    </main>);
}
