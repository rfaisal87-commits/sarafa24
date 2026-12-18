import Link from "next/link";
import type { Metadata } from "next";
import { getSpot } from "@/lib/spot";
import { T, CITY_UR, SHOP, toL } from "@/lib/t";
import { CARATS, CITIES, adjOf, caratPrice, cityOf, fmt } from "@/lib/rates";
import { history, latest, lockEnabled } from "@/lib/data";
import { Header, Page } from "@/components/Shell";
import CountUp from "@/components/CountUp";
import Spark from "@/components/Spark";
import CaratRows from "@/components/CaratRows";
import Icon from "@/components/Icon";
import Ago from "@/components/Ago";
import LiveRefresh from "@/components/LiveRefresh";
import CityPicker from "@/components/CityPicker";
import ShareBar from "@/components/ShareBar";
import { BASES, basisGold24, basisSettings, formulaGold24, toBasis } from "@/lib/basis";
export const revalidate = 60;
type P = { params: Promise<{ lang: string }>; searchParams: Promise<{ city?: string; basis?: string }> };
export async function generateMetadata({ params, searchParams }: P): Promise<Metadata> {
  const l = toL((await params).lang); const city = cityOf((await searchParams).city);
  const alternates = { canonical: `/${l}/gold-rate-in-${city.toLowerCase()}`, languages: { en: `/en/gold-rate-in-${city.toLowerCase()}`, ur: `/ur/gold-rate-in-${city.toLowerCase()}` } };
  return l === "ur" ? { alternates, title: `${CITY_UR[city]} میں آج سونے چاندی کا بھاؤ`, description: `${CITY_UR[city]} میں آج کا 24، 22، 21 اور 18 قیراط سونے اور چاندی کا فی تولہ بھاؤ۔` }
    : { alternates, title: `Gold rate in ${city} today`, description: `Today's 24K, 22K, 21K and 18K gold and silver rate per tola in ${city}, Pakistan.` };
}
export default async function Rates({ params, searchParams }: P) {
  const l = toL((await params).lang); const t = T[l]; const sp = await searchParams; const city = cityOf(sp.city); const want = toBasis(sp.basis);
  const [{ cur, prev }, hist, lockOn, bs] = await Promise.all([latest(city), history(city, 30), lockEnabled(), basisSettings()]);
  const spot = await getSpot(cur?.spot_manual ?? null);
  const spotUsd = spot?.price ?? null; const formula = cur ? formulaGold24(spotUsd, bs) : null;
  const wantGold = cur ? basisGold24(want, cur.gold24, spotUsd, bs) : null; const basis = wantGold === null ? "board" : want; const baseGold = wantGold ?? cur?.gold24 ?? 0;
  const staleH = cur ? (Date.now() - new Date(cur.published_at).getTime()) / 36e5 : 0;
  const delta = cur && formula ? cur.gold24 - formula : null;
  const cn = (c: string) => (l === "ur" ? CITY_UR[c] : c);
  const fmtT = (d: string) => new Date(d).toLocaleString("en-PK", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Karachi" });
  const diff = basis === "board" && cur && prev ? cur.gold24 - prev.gold24 : 0;
  const pct = basis === "board" && cur && prev && prev.gold24 ? (diff / prev.gold24) * 100 : 0;
  const rows = cur ? [...CARATS.map((k) => ({ key: `${k}K`, label: l === "ur" ? `${k} قیراط` : `${k} carat`, price: caratPrice(baseGold, k, basis === "board" ? adjOf(cur, k) : 0), prev: basis === "board" && prev ? caratPrice(prev.gold24, k, adjOf(prev, k)) : undefined })),
    { key: "Ag", label: t.silver, price: cur.silver, prev: basis === "board" ? prev?.silver : undefined }] : [];
  const tools = [["calculator", "calc", t.calc], ["zakat", "zakat", t.zakat], ["vault", "vault", t.vault], ["alerts", "bell", t.alertsShort]] as const;
  const g = hist.map((h) => h.gold24); const lo = g.length ? Math.min(...g) : 0, hi = g.length ? Math.max(...g) : 0; const pos = cur && hi > lo ? Math.min(1, Math.max(0, (cur.gold24 - lo) / (hi - lo))) : null;
  return (<>
    <LiveRefresh label={t.refreshing} />
    <Header lang={l} city={city} wide />
    <Page wide>
      <h2 className="sr-only">{l === "ur" ? `${CITY_UR[city]} میں آج سونے چاندی کا بھاؤ` : `Gold and silver rate in ${city} today`}</h2>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "JewelryStore", name: "Pure Gold Jewellers", telephone: "+92-300-9665770", address: { "@type": "PostalAddress", streetAddress: "Shop 5, Chase Up Plaza, Satiana Road", addressLocality: "Faisalabad", addressCountry: "PK" } }).replace(/</g, "\\u003c") }} />
      {spot && (<div className="animate-up flex items-center justify-between rounded-2xl border border-line md:col-span-2 bg-card px-4 py-2.5">
        <div><p className="text-[11px] font-semibold text-mute">{t.spot}</p><p dir="ltr" className="num text-lg font-extrabold">${spot.price.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p></div>
        <div className="text-end"><p dir="ltr" className={`num text-sm font-bold ${spot.changePct < 0 ? "down" : "up"}`}>{spot.manual ? "" : `${spot.changePct < 0 ? "▼" : "▲"} ${Math.abs(spot.changePct).toFixed(2)}%`}</p>
          <p className="text-[11px] text-mute">{spot.manual ? t.manual : new Date(spot.at).toLocaleTimeString("en-PK", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Karachi" })}</p></div></div>)}
      {delta !== null && (<div className="md:col-span-2 -mt-2 rounded-2xl border border-line bg-card px-4 py-2.5"><p className="text-[11px] font-semibold text-mute">{t.deltaT}</p>
        <p dir="ltr" className={`num text-sm font-extrabold ${delta > 0 ? "up" : delta < 0 ? "down" : ""}`}>{delta >= 0 ? "▲" : "▼"} Rs {fmt(Math.abs(delta))} <span className="font-semibold text-mute">{delta > 0 ? t.deltaAbove : t.deltaBelow}</span></p></div>)}
      <CityPicker className="md:col-span-2" label={t.cityLbl} current={cn(city)} items={CITIES.map((c) => ({ name: cn(c), href: `/${l}/rates?city=${c}`, on: c === city }))} />
      {!cur ? <p className="md:col-span-2 rounded-2xl border border-line bg-card p-5 text-sm text-mute">{t.none}</p> : (<>
        <nav aria-label={t.basisT} className="md:col-span-2 -mb-1 flex gap-2 overflow-x-auto">{BASES.map((b) => (<Link key={b} replace scroll={false} href={`/${l}/rates?city=${city}&basis=${b}`} className={`press flex-none rounded-full px-4 py-2 text-[13px] font-bold ${basis === b ? "bg-ink text-paper" : "bg-chip"}`}>{b === "board" ? t.basisBoard : b === "formula" ? t.basisFormula : t.basisCounter}</Link>))}</nav>
        {want !== basis && <p className="md:col-span-2 rounded-2xl border border-line bg-card px-4 py-2.5 text-sm font-semibold text-mute">{t.basisNA}</p>}
        {staleH > 4 && <p role="status" className="stale md:col-span-2 rounded-2xl border border-stale px-4 py-2.5 text-sm font-bold">{t.staleBanner}</p>}
        <section className="goldcard animate-up relative overflow-hidden rounded-[28px] p-5 shadow-[0_18px_40px_-18px_rgba(168,123,30,.7)]">
          <div className="pointer-events-none absolute -end-10 -top-10 h-40 w-40 rounded-full bg-white/25 blur-2xl" />
          <div className="flex items-center justify-between"><p className="text-sm font-bold">{t.k24} · {cn(city)}</p><span className="rounded-full bg-black/10 px-3 py-1 text-xs font-bold">{t.per}</span></div>
          <p className="mt-2 text-[44px] font-extrabold leading-none tracking-tight"><CountUp to={baseGold} /></p>
          <div className="mt-2 flex items-center justify-between text-[13px] font-bold">
            <span dir="ltr" className="num">{diff === 0 ? t.unchanged : `${diff > 0 ? "▲" : "▼"} Rs ${fmt(Math.abs(diff))} (${Math.abs(pct).toFixed(2)}%)`}</span>
            <span className="text-end font-semibold opacity-80"><Ago at={cur.published_at} lang={l} label={t.updated} stale={t.staleRate} staleHours={4} /><bdi dir="ltr" className="block text-[11px] font-medium opacity-80">{fmtT(cur.published_at)}</bdi></span></div>
          {hist.length > 1 && <div className="-mx-1 mt-3 text-[#2A1D04]"><Spark data={hist.map((h) => h.gold24)} h={56} stroke="#2A1D04" /></div>}
        </section>
        <p className="-mt-2 text-center text-xs text-mute md:col-span-2">{basis === "formula" ? t.basisFormulaNote : basis === "counter" ? t.basisCounterNote : t.basisBoardNote}</p>
        <CaratRows rows={rows} units={{ tola: t.per, g10: t.per10, g: t.perG }} perLabel={t.per} />
        <p className="-mt-1 text-center text-xs text-mute md:col-span-2">{t.tap}</p>
        <Link href={`/${l}/trends?city=${city}`} className="press flex items-center justify-between gap-3 rounded-2xl border border-line bg-card p-4 md:col-span-2"><b className="text-[15px]">{t.tabs.trends}</b><Icon n="trends" s={22} /></Link>
        <Link href={`/${l}/visit?city=${city}&kind=gold`} className="press flex items-center justify-between gap-3 rounded-2xl border border-line bg-card p-4 md:col-span-2"><span><b className="block text-[15px]">{t.viewT}</b><span className="text-sm text-mute">{t.viewD}</span></span><Icon n="pin" s={22} /></Link>
        {pos !== null && hist.length >= 3 && (<section className="rounded-2xl border border-line bg-card p-4 md:col-span-2"><p className="text-sm font-bold">{t.verdictT}</p><p className="mt-1 text-sm font-semibold">{diff > 0 ? t.vUp : diff < 0 ? t.vDown : t.vFlat}</p><p className="mt-2 text-xs font-bold text-mute">{t.rangeT}</p>
          <div className="relative mt-3 h-2.5 rounded-full bg-gradient-to-r from-emerald-400/70 via-amber-300/70 to-red-400/70"><span className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-card bg-ink" style={{ left: `${pos * 100}%` }} /></div>
          <div dir="ltr" className="num mt-2 flex justify-between text-xs text-mute"><span>{t.rLow} {fmt(lo)}</span><span>{t.rHigh} {fmt(hi)}</span></div>
          <p className="mt-1 text-sm font-semibold">{pos < 0.25 ? t.rNearLow : pos > 0.75 ? t.rNearHigh : t.rMid}</p><p className="mt-0.5 text-xs text-mute">{t.rNote}</p></section>)}
        <ShareBar city={city} lang={l} basis={basis} label={t.sharet} dl={t.dl} text={`${l === "ur" ? "ٹولا ایکس" : "TolaX"} – ${cn(city)} · ${basis === "board" ? t.basisBoard : basis === "formula" ? t.basisFormula : t.basisCounter}\n24K: Rs ${fmt(baseGold)}\n22K: Rs ${fmt(caratPrice(baseGold, 22, basis === "board" ? adjOf(cur, 22) : 0))}\n${t.silver}: Rs ${fmt(cur.silver)}\n(${t.per})\n${fmtT(cur.published_at)}\nTolaX • Pure Gold Jewellers`} /></>)}
      <section className="md:col-span-2"><h2 className="mb-2 text-sm font-bold text-mute">{t.tools}</h2>
        <div className="grid grid-cols-4 gap-2">{tools.map(([href, ic, name]) => (<Link key={href} href={`/${l}/${href}?city=${city}`} className="press flex flex-col items-center gap-2 rounded-2xl border border-line bg-card px-2 py-4 text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sand text-gold"><Icon n={ic} s={22} /></span><span className="text-[12px] font-bold">{name}</span></Link>))}</div></section>
      <section className="md:col-span-2"><h2 className="mb-2 text-sm font-bold text-mute">{t.services}</h2>
        <div className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-card">{([["purchases", "vault", t.purchasesT, t.purchasesD], ["visit", "pin", t.visitT, t.visitD], ...(lockOn ? [["lock", "shield", t.lockT, t.lockD]] : [])] as const).map(([href, ic, name, d]) => (<Link key={href} href={`/${l}/${href}?city=${city}`} className="press flex items-center gap-3 px-4 py-3.5"><span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-sand text-gold"><Icon n={ic} s={20} /></span><span className="min-w-0 flex-1"><span className="block text-[15px] font-bold">{name}</span><span className="block truncate text-xs text-mute">{d}</span></span><Icon n="chev" s={18} className="flip flex-none text-mute" /></Link>))}</div></section>
      <section className="rounded-3xl border border-[#D4AF37]/50 bg-sand p-5 md:col-span-2">
        <div className="flex items-center gap-3"><span className="flex h-12 w-12 flex-none items-center justify-center rounded-full border-2 border-[#D4AF37] bg-card text-[11px] font-extrabold tracking-wide text-gold">IGI</span><div><p className="text-[16px] font-extrabold">{t.promo}</p><p className="text-xs text-mute">{t.promo2}</p></div></div>
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <a href={`https://wa.me/${SHOP.wa}`} className="press flex items-center justify-center gap-2 rounded-full bg-ink py-3 text-sm font-bold text-paper"><Icon n="wa" s={18} />{t.wa}</a>
          <a href={SHOP.map} className="press flex items-center justify-center gap-2 rounded-full bg-card py-3 text-sm font-bold"><Icon n="pin" s={18} />{t.visit}</a></div></section>
      {spot && !spot.manual && <a href="https://metalcharts.org" rel="noopener" className="text-center text-[11px] text-mute md:col-span-2">{t.credit}</a>}
      <p className="text-center text-xs text-mute md:col-span-2">{t.note} · <Link href={`/${l}/feedback`} className="underline">{t.fFeedL}</Link> · <Link href={`/${l}/help`} className="underline">{t.helpL}</Link></p>
    </Page></>);
}
