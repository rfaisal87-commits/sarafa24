import Link from "next/link";
import type { Metadata } from "next";
import { getSpot } from "@/lib/spot";
import { T, CITY_UR, SHOP, toL } from "@/lib/t";
import { CITIES, caratPrice, adjOf, cityOf, fmt } from "@/lib/rates";
import { history, latest, lockEnabled } from "@/lib/data";
import { Header, Page } from "@/components/Shell";
import CountUp from "@/components/CountUp";
import Icon from "@/components/Icon";
import Ago from "@/components/Ago";
import LiveRefresh from "@/components/LiveRefresh";
import CityPicker from "@/components/CityPicker";
export const revalidate = 60;
type P = { params: Promise<{ lang: string }>; searchParams: Promise<{ city?: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const l = toL((await params).lang);
  return { alternates: { canonical: `/${l}`, languages: { en: "/en", ur: "/ur" } }, title: l === "ur" ? "ٹولا ایکس – آج کا سونا چاندی کا بھاؤ" : "TolaX – today's gold and silver rate" };
}
export default async function Home({ params, searchParams }: P) {
  const l = toL((await params).lang); const t = T[l]; const city = cityOf((await searchParams).city);
  const [{ cur, prev }, hist, lockOn] = await Promise.all([latest(city), history(city, 30), lockEnabled()]);
  const spot = await getSpot(cur?.spot_manual ?? null);
  const cn = (c: string) => (l === "ur" ? CITY_UR[c] : c);
  const diff = cur && prev ? cur.gold24 - prev.gold24 : 0; const pct = cur && prev && prev.gold24 ? (diff / prev.gold24) * 100 : 0;
  const staleH = cur ? (Date.now() - new Date(cur.published_at).getTime()) / 36e5 : 0;
  const g = hist.map((h) => h.gold24); const lo = g.length ? Math.min(...g) : 0, hi = g.length ? Math.max(...g) : 0; const pos = cur && hi > lo ? (cur.gold24 - lo) / (hi - lo) : null;
  const tiles = [["calculator", "calc", t.calc], ["zakat", "zakat", t.zakat], ["vault", "vault", t.vault], ["alerts", "bell", t.alertsShort], ["trends", "trends", t.tabs.trends], ["visit", "pin", t.visitT]] as const;
  const q = `?city=${city}`;
  return (<>
    <LiveRefresh label={t.refreshing} />
    <Header lang={l} city={city} />
    <Page>
      <h1 className="sr-only">{l === "ur" ? `${CITY_UR[city]} میں آج سونے چاندی کا بھاؤ` : `Gold and silver rate in ${city} today`}</h1>
      <CityPicker label={t.cityLbl} current={cn(city)} items={CITIES.map((c) => ({ name: cn(c), href: `/${l}?city=${c}`, on: c === city }))} />
      {!cur ? <p className="rounded-2xl border border-line bg-card p-5 text-sm text-mute">{t.none}</p> : (<>
        {staleH > 4 && <p role="status" className="stale rounded-2xl border border-stale px-4 py-2.5 text-sm font-bold">{t.staleBanner}</p>}
        <Link href={`/${l}/rates${q}`} className="goldcard press animate-up relative block overflow-hidden rounded-[28px] p-5 shadow-[0_18px_40px_-18px_rgba(184,148,31,.7)]">
          <div className="pointer-events-none absolute -end-10 -top-10 h-40 w-40 rounded-full bg-white/25 blur-2xl" />
          <div className="flex items-center justify-between"><p className="text-sm font-bold">{t.k24} · {cn(city)}</p><span className="rounded-full bg-black/10 px-3 py-1 text-xs font-bold">{t.per}</span></div>
          <p className="mt-2 text-[44px] font-extrabold leading-none tracking-tight"><CountUp to={cur.gold24} /></p>
          <div className="mt-2 flex items-center justify-between text-[13px] font-bold">
            <span dir="ltr" className="num">{diff === 0 ? t.unchanged : `${diff > 0 ? "▲" : "▼"} Rs ${fmt(Math.abs(diff))} (${Math.abs(pct).toFixed(2)}%)`}</span>
            <span className="text-end font-semibold opacity-80"><Ago at={cur.published_at} lang={l} label={t.updated} stale={t.staleRate} staleHours={4} /></span></div>
          <p className="mt-3 flex items-center justify-between text-sm font-bold"><span>{t.homeAll}</span><Icon n="rates" s={18} /></p>
        </Link>
        <div className="grid grid-cols-3 gap-2.5">{[["22K", caratPrice(cur.gold24, 22, adjOf(cur, 22))], ["21K", caratPrice(cur.gold24, 21, adjOf(cur, 21))], [t.silver, cur.silver]].map(([n, v]) => (
          <div key={String(n)} className="rounded-2xl border border-line bg-card p-3 text-center"><p className="text-xs text-mute">{n}</p><p dir="ltr" className="num mt-1 whitespace-nowrap text-[14px] font-extrabold">Rs {fmt(Number(v))}</p></div>))}</div>
        <section className="rounded-2xl border border-line bg-card p-4"><p className="text-sm font-bold">{t.verdictT}</p>
          <p className="mt-1 text-sm font-semibold">{diff > 0 ? t.vUp : diff < 0 ? t.vDown : t.vFlat}{pos !== null && hist.length >= 3 ? ` ${pos < 0.25 ? t.rNearLow : pos > 0.75 ? t.rNearHigh : t.rMid}` : ""}</p></section></>)}
      {spot && (<div className="flex items-center justify-between rounded-2xl border border-line bg-card px-4 py-2.5"><div><p className="text-[11px] font-semibold text-mute">{t.spot}</p><p dir="ltr" className="num text-lg font-extrabold">${spot.price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p></div>
        <p className="text-[11px] text-mute">{spot.manual ? t.manual : `${spot.changePct < 0 ? "▼" : "▲"} ${Math.abs(spot.changePct).toFixed(2)}%`}</p></div>)}
      <section><h2 className="mb-2 text-sm font-bold text-mute">{t.tools}</h2>
        <div className="grid grid-cols-3 gap-2.5">{tiles.map(([href, ic, name]) => (<Link key={href} href={`/${l}/${href}${q}`} className="press flex flex-col items-center gap-2 rounded-2xl border border-line bg-card px-2 py-4 text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sand text-gold"><Icon n={ic} s={22} /></span><span className="text-[12px] font-bold">{name}</span></Link>))}</div></section>
      {lockOn && <Link href={`/${l}/lock${q}`} className="press flex items-center gap-3 rounded-2xl border border-line bg-card p-4"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-sand text-gold"><Icon n="shield" s={20} /></span><span><b className="block text-[15px]">{t.lockT}</b><span className="text-sm text-mute">{t.lockD}</span></span></Link>}
      <Link href={`/${l}/visit${q}&kind=gold`} className="press flex items-center justify-between gap-3 rounded-2xl border border-line bg-card p-4"><span><b className="block text-[15px]">{t.viewT}</b><span className="text-sm text-mute">{t.viewD}</span></span><Icon n="pin" s={22} /></Link>
      <section className="rounded-3xl border border-[#D4AF37]/50 bg-sand p-5">
        <div className="flex items-center gap-3"><span className="flex h-12 w-12 flex-none items-center justify-center rounded-full border-2 border-[#D4AF37] bg-card text-[11px] font-extrabold tracking-wide text-gold">IGI</span><div><p className="text-[16px] font-extrabold">{t.promo}</p><p className="text-xs text-mute">{t.promo2}</p></div></div>
        <div className="mt-4 grid grid-cols-2 gap-2.5"><a href={`https://wa.me/${SHOP.wa}`} className="press flex items-center justify-center gap-2 rounded-full bg-ink py-3 text-sm font-bold text-paper"><Icon n="wa" s={18} />{t.wa}</a>
          <a href={SHOP.map} className="press flex items-center justify-center gap-2 rounded-full bg-card py-3 text-sm font-bold"><Icon n="pin" s={18} />{t.visit}</a></div></section>
      <p className="text-center text-xs text-mute">{t.note}</p></Page></>);
}
