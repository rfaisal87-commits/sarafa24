import Link from "next/link";
import { LAND } from "@/lib/land";
import { SHOP, T } from "@/lib/t";
import { latest } from "@/lib/data";
import { adjOf, caratPrice, fmt } from "@/lib/rates";
import Icon from "./Icon";
import { Wordmark } from "./Shell";
import TrustStrip from "./TrustStrip";
export default async function Landing({ lang }: { lang: "en" | "ur" }) {
  const c = LAND[lang]; const t = T[lang]; const ur = lang === "ur"; const app = `/${lang}`;
  const { cur } = await latest("Faisalabad").catch(() => ({ cur: null }));
  const live = cur ? [[c.k24, cur.gold24], [c.k22, caratPrice(cur.gold24, 22, adjOf(cur, 22))], [c.ag, cur.silver]] as const : null;
  const btn = "press inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-bold";
  return (<div dir={c.dir} lang={lang} style={{ ["--f" as string]: ur ? "var(--font-nastaliq), 'Noto Nastaliq Urdu'" : "var(--font-inter), Inter", ["--fd" as string]: ur ? "var(--font-nastaliq), 'Noto Nastaliq Urdu'" : "var(--font-cinzel), Cinzel, Georgia", lineHeight: ur ? 1.9 : undefined }} className="min-h-screen bg-paper text-ink">
    <header className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-5">
      <Link href={ur ? "/ur/welcome" : "/"} className="flex items-center gap-2 text-xl font-bold"><Wordmark size={26} /></Link>
      <nav className="hidden items-center gap-6 text-sm font-semibold text-mute md:flex"><a href="#features" className="hover:text-ink">{c.nav[0]}</a><a href="#install" className="hover:text-ink">{c.nav[1]}</a><a href="#faq" className="hover:text-ink">{c.nav[2]}</a></nav>
      <div className="flex items-center gap-2"><Link href={c.otherHref} hrefLang={ur ? "en" : "ur"} className="press rounded-full bg-chip px-3.5 py-2 text-[13px] font-bold">{c.other}</Link><Link href={app} className="press rounded-full bg-ink px-4 py-2 text-sm font-bold text-paper">{c.open}</Link></div></header>

    <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-6 md:grid-cols-[1.1fr_.9fr] md:pt-14">
      <div><p className="text-sm font-semibold text-gold">{c.kick}</p>
        <h1 className="mt-3 text-[40px] font-bold leading-[1.1] tracking-tight md:text-[60px]">{c.h1}</h1>
        <p className="mt-5 max-w-xl text-lg text-mute">{c.sub}</p>
        <div className="mt-7 flex flex-wrap gap-3"><Link href={app} className={`${btn} bg-ink text-paper`}>{c.open}</Link><a href="#install" className={`${btn} bg-chip`}>{c.install}</a></div></div>
      <div className="relative mx-auto flex w-full max-w-sm justify-center md:max-w-none">
        {cur && live ? (<div className="goldcard w-full max-w-sm rounded-[28px] p-6 shadow-[0_18px_40px_-18px_rgba(184,148,31,.7)]"><p className="text-sm font-bold">{c.k24} · {ur ? "فیصل آباد" : "Faisalabad"}</p>
          <p dir="ltr" className="num mt-2 text-[44px] font-extrabold leading-none">Rs {fmt(cur.gold24)}</p>
          <div className="mt-4 flex flex-col gap-1.5 text-sm font-semibold">{live.slice(1).map(([n, v]) => (<p key={n} className="flex justify-between"><span>{n}</span><span dir="ltr" className="num">Rs {fmt(v)}</span></p>))}</div>
          <p dir="ltr" className="num mt-3 text-xs font-medium opacity-80">{new Date(cur.published_at).toLocaleString("en-PK", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Karachi" })}</p>
          {Date.now() - new Date(cur.published_at).getTime() > 4 * 36e5 && <p role="status" className="mt-2 rounded-xl bg-black/15 px-3 py-2 text-xs font-bold">{T[lang].staleBanner}</p>}</div>)
          : <p className="w-full max-w-sm rounded-2xl border border-line bg-card p-5 text-sm text-mute">{T[lang].none}</p>}</div></section>

    {live && <section className="mx-auto max-w-6xl px-5"><div className="goldcard flex flex-wrap items-center justify-between gap-4 rounded-[28px] px-6 py-5">
      <div><p className="text-sm font-bold">{c.live}</p><p className="text-xs opacity-80">{c.liveSub}</p></div>
      <div className="flex flex-wrap gap-x-8 gap-y-2">{live.map(([n, v]) => <div key={n}><p className="text-xs font-semibold opacity-80">{n}</p><p dir="ltr" className="num text-2xl font-extrabold">Rs {fmt(v)}</p></div>)}</div>
      <Link href={app} className="press rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-paper">{c.liveCta}</Link></div></section>}

    <section id="features" className="mx-auto max-w-6xl scroll-mt-6 px-5 py-20">
      <h2 className="max-w-xl text-3xl font-bold tracking-tight md:text-4xl">{c.fH}</h2><p className="mt-3 max-w-xl text-mute">{c.fSub}</p>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        <div className="goldcard rounded-[28px] p-6 md:col-span-2 md:flex md:flex-col md:justify-between"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-black/10"><Icon n={c.f[0][0]} s={26} /></span><div className="mt-8"><h3 className="text-2xl font-bold">{c.f[0][1]}</h3><p className="mt-2 max-w-md opacity-85">{c.f[0][2]}</p></div></div>
        {c.f.slice(1).map(([ic, h, d]) => (<div key={h} className="rounded-3xl border border-line bg-card p-5"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sand text-gold"><Icon n={ic} s={22} /></span><h3 className="mt-4 font-bold">{h}</h3><p className="mt-1 text-sm text-mute">{d}</p></div>))}</div></section>

    <section className="bg-sand"><div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2">
      <div><h2 className="text-3xl font-bold tracking-tight md:text-4xl">{c.sH}</h2>
        <ol className="mt-8 flex flex-col gap-6">{c.s.map(([h, d], i) => (<li key={h} className="flex gap-4"><span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-ink text-sm font-bold text-paper">{i + 1}</span><div><p className="font-bold">{h}</p><p className="text-sm text-mute">{d}</p></div></li>))}</ol></div>
      <div className="mx-auto w-full max-w-sm"><TrustStrip t={T[lang] as never} /></div></div></section>

    <section id="install" className="mx-auto max-w-6xl scroll-mt-6 px-5 py-20">
      <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{c.iH}</h2><p className="mt-3 text-mute">{c.iSub}</p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[c.ia, c.ii].map(([n, steps]) => (<div key={n as string} className="rounded-3xl border border-line bg-card p-6"><h3 className="text-lg font-bold">{n as string}</h3><ol className="mt-4 flex flex-col gap-3">{(steps as readonly string[]).map((s, i) => <li key={s} className="flex gap-3 text-sm"><span className="font-bold text-gold">{i + 1}.</span><span>{s}</span></li>)}</ol></div>))}
        <div className="rounded-3xl border border-dashed border-line p-6"><h3 className="text-lg font-bold">{c.stores}</h3><p className="mt-2 text-sm text-mute">{c.storesD}</p><div className="mt-4 flex flex-wrap gap-2">{["Google Play", "App Store"].map((s) => <span key={s} aria-disabled className="rounded-full bg-chip px-4 py-2 text-xs font-bold text-mute">{s} · {c.soon}</span>)}</div></div></div></section>

    <section className="mx-auto max-w-6xl px-5 pb-20"><div className="grid gap-6 rounded-[32px] border border-[#D4AF37]/50 bg-sand p-7 md:grid-cols-[auto_1fr_auto] md:items-center md:p-9">
      <span className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-card text-sm font-extrabold tracking-wide text-gold">IGI</span>
      <div><h2 className="text-2xl font-bold">{c.tH}</h2><p className="mt-2 max-w-2xl text-sm text-mute">{c.tD}</p><p className="mt-2 text-sm font-semibold">{t.disc}</p></div>
      <div className="flex flex-wrap gap-2 md:flex-col"><a href={`https://wa.me/${SHOP.wa}`} className={`${btn} bg-ink text-paper`}>{c.wa}</a><a href={SHOP.map} className={`${btn} bg-card`}>{c.visit}</a><a href={`tel:${SHOP.tel}`} className={`${btn} bg-card`}>{c.call}</a></div></div></section>

    <section id="faq" className="mx-auto max-w-3xl scroll-mt-6 px-5 pb-20"><h2 className="text-3xl font-bold tracking-tight">{c.qH}</h2>
      <div className="mt-6 flex flex-col gap-2">{c.q.map(([q, a]) => (<details key={q} className="rounded-2xl border border-line bg-card p-4"><summary className="cursor-pointer font-bold">{q}</summary><p className="mt-2 text-sm text-mute">{a}</p></details>))}</div></section>

    <footer className="border-t border-line"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-sm text-mute">
      <p>© Pure Gold Jewellers, Faisalabad</p>
      <nav className="flex flex-wrap gap-x-5 gap-y-2 font-semibold"><Link href={app}>{c.fApp}</Link><Link href={`/${lang}/privacy`}>{c.fPriv}</Link><Link href={`/${lang}/help`}>{c.fHelp}</Link><Link href={`/${lang}/feedback`}>{c.fFeed}</Link></nav>
      <a href="https://metalcharts.org" rel="noopener" className="text-xs">{c.credit}</a></div></footer>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebApplication", name: "TolaX", applicationCategory: "FinanceApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "PKR" }, publisher: { "@type": "Organization", name: "Pure Gold Jewellers" } }).replace(/</g, "\\u003c") }} />
  </div>);
}
