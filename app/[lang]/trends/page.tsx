import Link from "next/link";
import type { Metadata } from "next";
import { T, CITY_UR, toL } from "@/lib/t";
import { CITIES, cityOf, fmt } from "@/lib/rates";
import { history } from "@/lib/data";
import { Header, Page } from "@/components/Shell";
import LiveRefresh from "@/components/LiveRefresh";
import CityPicker from "@/components/CityPicker";
import TrendChart from "@/components/TrendChart";
export const revalidate = 300;
export const metadata: Metadata = { title: "Gold price trend in Pakistan" };
type P = { params: Promise<{ lang: string }>; searchParams: Promise<{ city?: string; range?: string; m?: string }> };
export default async function Trends({ params, searchParams }: P) {
  const l = toL((await params).lang); const t = T[l]; const sp = await searchParams; const city = cityOf(sp.city);
  const range = [7, 30, 90].includes(Number(sp.range)) ? Number(sp.range) : 30; const metal = sp.m === "silver" ? "silver" : "gold24";
  const h = await history(city, range); const vals = h.map((x) => x[metal]);
  const hi = vals.length ? Math.max(...vals) : 0, lo = vals.length ? Math.min(...vals) : 0;
  const ch = vals.length > 1 ? vals[vals.length - 1] - vals[0] : 0; const chp = vals.length > 1 && vals[0] ? (ch / vals[0]) * 100 : 0;
  const q = (o: Record<string, string>) => `/${l}/trends?${new URLSearchParams({ city, range: String(range), m: metal, ...o })}`;
  const cn = (c: string) => (l === "ur" ? CITY_UR[c] : c);
  const chip = (on: boolean) => `press flex-none rounded-full px-4 py-2 text-sm font-semibold ${on ? "bg-ink text-paper" : "bg-chip"}`;
  const day = (d: string) => new Date(d).toLocaleDateString("en-PK", { day: "numeric", month: "short", timeZone: "Asia/Karachi" });
  return (<><LiveRefresh label={t.refreshing} /><Header lang={l} title={t.trendsT} sub={cn(city)} city={city} />
    <Page>
      <CityPicker label={t.cityLbl} current={cn(city)} items={CITIES.map((c) => ({ name: cn(c), href: q({ city: c }), on: c === city }))} />
      <div className="flex flex-wrap gap-2"><Link href={q({ m: "gold24" })} className={chip(metal === "gold24")}>{t.k24}</Link><Link href={q({ m: "silver" })} className={chip(metal === "silver")}>{t.silver}</Link>
        {([7, 30, 90] as const).map((d) => <Link key={d} href={q({ range: String(d) })} className={chip(range === d)}>{d === 7 ? t.d7 : d === 30 ? t.d30 : t.d90}</Link>)}</div>
      <section className="animate-up rounded-3xl border border-line bg-card p-5">
        {vals.length < 2 ? <p className="py-10 text-center text-sm text-mute">{t.notEnough}</p> : (<>
          <p className="text-sm font-semibold text-mute">{t.per}</p>
          <p dir="ltr" className="num text-3xl font-extrabold">Rs {fmt(vals[vals.length - 1])}</p>
          <p dir="ltr" className={`num text-sm font-bold ${ch >= 0 ? "text-emerald-600" : "text-red-500"}`}>{ch >= 0 ? "▲" : "▼"} Rs {fmt(Math.abs(ch))} ({Math.abs(chp).toFixed(2)}%)</p>
          <div className="mt-4"><TrendChart data={h.map((x) => ({ v: x[metal], at: x.at }))} /></div>
          <div dir="ltr" className="mt-1 flex justify-between text-[11px] text-mute"><span>{day(h[0].at)}</span><span>{day(h[h.length - 1].at)}</span></div></>)}
      </section>
      {vals.length > 1 && <div className="grid grid-cols-3 gap-2.5">{[[t.high, hi], [t.low, lo], [t.change, ch]].map(([a, b]) => (<div key={a as string} className="rounded-2xl border border-line bg-card p-3 text-center"><p className="text-xs text-mute">{a}</p><p dir="ltr" className="num mt-1 text-[15px] font-extrabold">{(b as number) < 0 ? "-" : ""}{fmt(Math.abs(b as number))}</p></div>))}</div>}
      <p className="text-center text-xs text-mute">{t.note}</p></Page></>);
}
