import Link from "next/link";
import type { Metadata } from "next";
import { getSpot } from "@/lib/spot";
import { T, CITY_UR, SHOP, toL } from "@/lib/t";
import { CITIES, caratPrice, adjOf, cityOf, fmt } from "@/lib/rates";
import { history, latest, lockEnabled } from "@/lib/data";
import { Masthead, Page } from "@/components/Shell";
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
  const date = new Date().toLocaleDateString(l === "ur" ? "ur-PK" : "en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Karachi" });
  const diff = cur && prev ? cur.gold24 - prev.gold24 : 0; const pct = cur && prev && prev.gold24 ? (diff / prev.gold24) * 100 : 0;
  const staleH = cur ? (Date.now() - new Date(cur.published_at).getTime()) / 36e5 : 0;
  const g = hist.map((h) => h.gold24); const lo = g.length ? Math.min(...g) : 0, hi = g.length ? Math.max(...g) : 0; const pos = cur && hi > lo ? (cur.gold24 - lo) / (hi - lo) : null;
  const q = `?city=${city}`;
  const tiles = [["calculator", "calc", t.calc], ["zakat", "zakat", t.zakat], ["vault", "vault", t.vault], ["alerts", "bell", t.alertsShort], ["trends", "trends", t.tabs.trends], ["visit", "pin", t.visitT]] as const;
  const idx = cur ? [[l === "ur" ? "22 قیراط" : "22 carat", caratPrice(cur.gold24, 22, adjOf(cur, 22))], [l === "ur" ? "21 قیراط" : "21 carat", caratPrice(cur.gold24, 21, adjOf(cur, 21))], [l === "ur" ? "18 قیراط" : "18 carat", caratPrice(cur.gold24, 18, adjOf(cur, 18))], [t.silver, cur.silver]] as const : [];
  return (<>
    <LiveRefresh label={t.refreshing} />
    <Masthead lang={l} city={city} date={date} />
    <Page>
      <h2 className="sr-only">{l === "ur" ? `${CITY_UR[city]} میں آج سونے چاندی کا بھاؤ` : `Gold and silver rate in ${city} today`}</h2>
      <div className="flex justify-center"><CityPicker label={t.cityLbl} current={cn(city)} items={CITIES.map((c) => ({ name: cn(c), href: `/${l}?city=${c}`, on: c === city }))} /></div>
      {!cur ? <p className="border border-line bg-card p-5 text-sm text-mute">{t.none}</p> : (<>
        {staleH > 4 && <p role="status" className="stale border border-stale px-4 py-2.5 text-sm font-bold">{t.staleBanner}</p>}
        <Link href={`/${l}/rates${q}`} className="press block bg-[#043927] p-2.5 text-[#F7F0DA]">
          <div className="border border-[#D4AF37]/60 px-5 py-8 text-center">
            <p className="serif text-[19px] italic text-[#E5C158]">{t.k24} · {cn(city)} · {t.per}</p>
            <p className="mt-3 text-[54px] font-semibold leading-none tracking-wide text-[#F1D984]" style={{ fontFamily: "var(--fd)" }}><CountUp to={cur.gold24} /></p>
            <div className="mx-auto mt-5 h-px w-16 bg-[#D4AF37]/60" />
            <p dir="ltr" className="num mt-4 text-[14px] font-semibold">{diff === 0 ? t.unchanged : `${diff > 0 ? "▲" : "▼"} Rs ${fmt(Math.abs(diff))} (${Math.abs(pct).toFixed(2)}%)`}</p>
            <p className="serif mt-1 text-[14px] italic text-[#F7F0DA]/75"><Ago at={cur.published_at} lang={l} label={t.updated} stale={t.staleRate} staleHours={4} align="center" /></p>
            <p className="serif mt-5 text-[15px] italic text-[#E5C158]">{t.homeAll}</p></div></Link>
        <ul className="border-y border-line">{[...idx, ...(spot ? [[t.spot, 0]] : [])].map(([n, v], i) => (<li key={String(n)} className={`flex items-baseline justify-between gap-4 py-3.5 ${i ? "border-t border-line" : ""}`}>
          <span className="serif text-[18px] italic">{n}</span>
          {spot && i === idx.length ? <span dir="ltr" className="num text-[17px] font-semibold">${spot.price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span> : <span dir="ltr" className="num text-[17px] font-semibold">Rs {fmt(Number(v))}</span>}</li>))}</ul>
        <blockquote className="border-s-2 border-[#D4AF37] ps-4"><p className="text-xs text-mute">{t.verdictT}</p>
          <p className="serif mt-1 text-[24px] italic leading-snug">{diff > 0 ? t.vUp : diff < 0 ? t.vDown : t.vFlat}{pos !== null && hist.length >= 3 ? ` ${pos < 0.25 ? t.rNearLow : pos > 0.75 ? t.rNearHigh : t.rMid}` : ""}</p></blockquote></>)}
      <section><h2 className="serif mb-3 text-center text-[20px] italic">{t.tools}</h2>
        <div className="grid grid-cols-3 gap-px border border-line bg-line">{tiles.map(([href, ic, name]) => (<Link key={href} href={`/${l}/${href}${q}`} className="press flex flex-col items-center gap-2 bg-paper px-2 py-5 text-center text-gold"><Icon n={ic} s={22} w={1.4} /><span className="serif text-[16px] text-ink">{name}</span></Link>))}</div></section>
      {lockOn && <Link href={`/${l}/lock${q}`} className="press border border-line p-4 text-center"><b className="serif block text-[18px]">{t.lockT}</b><span className="text-sm text-mute">{t.lockD}</span></Link>}
      <Link href={`/${l}/visit${q}&kind=gold`} className="press border border-[#D4AF37]/70 p-5 text-center"><b className="serif block text-[22px] italic">{t.viewT}</b><span className="text-sm text-mute">{t.viewD}</span></Link>
      <section className="bg-sand px-5 py-8 text-center">
        <p className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37] text-[11px] font-extrabold tracking-wide text-gold">IGI</p>
        <h2 className="mt-3 text-[22px] font-semibold tracking-wide" style={{ fontFamily: "var(--fd)" }}>{t.promo}</h2><p className="serif mt-1 text-[16px] italic text-mute">{t.promo2}</p>
        <div className="mt-5 grid grid-cols-2 gap-2.5"><a href={`https://wa.me/${SHOP.wa}`} className="press flex items-center justify-center gap-2 bg-ink py-3 text-sm font-bold text-paper"><Icon n="wa" s={17} />{t.wa}</a>
          <a href={SHOP.map} className="press flex items-center justify-center gap-2 border border-ink py-3 text-sm font-bold"><Icon n="pin" s={17} />{t.visit}</a></div></section>
      <p className="serif text-center text-[14px] italic text-mute">{t.note}</p></Page></>);
}
