import Link from "next/link";
import type { Metadata } from "next";
import { T, toL, SHOP } from "@/lib/t";
import { GOLD, EVERYDAY, IGI, Cat } from "@/lib/showroom";
import { Header, Page } from "@/components/Shell";
import Art from "@/components/Art";
import { unstable_cache } from "next/cache";
import { db } from "@/lib/db";
import Icon from "@/components/Icon";
import TrustStrip from "@/components/TrustStrip";
export const metadata: Metadata = { title: "Showroom – Pure Gold Jewellers, Faisalabad" };
const photos = unstable_cache(async () => { const { data } = await db().from("showroom_photos").select("cat_id,path").order("created_at", { ascending: false }); const m: Record<string, string> = {}; for (const r of data ?? []) if (!m[r.cat_id]) m[r.cat_id] = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/showroom/${r.path}`; return m; }, ["showroom-photos"], { revalidate: 60, tags: ["photos"] });
export default async function Showroom({ params, searchParams }: { params: Promise<{ lang: string }>; searchParams: Promise<{ tab?: string }> }) {
  const l = toL((await params).lang); const t = T[l]; const dia = (await searchParams).tab === "diamonds"; const pm = await photos();
  const card = (c: Cat, i: number, seal = false) => (<a key={c.id} style={{ animationDelay: `${i * 60}ms` }} href={`https://wa.me/${SHOP.wa}?text=${encodeURIComponent(`${c.name[l]} – TolaX`)}`} className="press animate-up overflow-hidden rounded-3xl border border-line bg-card">
    {c.img || pm[c.id] ? <img src={c.img ?? pm[c.id]} loading="lazy" alt={c.name[l]} className="aspect-[4/3] w-full object-cover" /> : <div className="ph relative flex aspect-[4/3] flex-col items-center justify-center gap-1"><div className="h-24 w-24"><Art id={c.id} /></div>{seal && <span className="absolute end-2 top-2 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-card text-[10px] font-extrabold text-gold">IGI</span>}</div>}
    <div className="p-3"><p className="font-bold leading-tight">{c.name[l]}</p><p className="mt-0.5 text-xs text-mute">{c.desc[l]}</p><p className="mt-2 flex items-center gap-1 text-xs font-bold text-gold"><Icon n="wa" s={14} />{t.enquire}</p></div></a>);
  const sec = (title: string, d: string, list: Cat[], tag?: string) => (<section className="flex flex-col gap-3"><div><div className="flex items-center gap-2"><h2 className="text-lg font-extrabold">{title}</h2>{tag && <span className="rounded-full bg-sand px-2.5 py-0.5 text-[11px] font-bold text-gold">{tag}</span>}</div><p className="mt-1 text-sm text-mute">{d}</p></div><div className="grid grid-cols-2 gap-3">{list.map((c, i) => card(c, i, tag === "IGI"))}</div></section>);
  const tab = (on: boolean) => `press flex-1 rounded-full py-2.5 text-center text-sm font-bold ${on ? "bg-ink text-paper" : "text-mute"}`;
  return (<><Header lang={l} title={t.showT} sub={t.promo} /><Page>
    <TrustStrip t={t as never} />
    <div className="flex rounded-full bg-chip p-1"><Link href={`/${l}/showroom`} className={tab(!dia)}>{t.goldTab}</Link><Link href={`/${l}/showroom?tab=diamonds`} className={tab(dia)}>{t.diaTab}</Link></div>
    {!dia ? sec(t.goldTab, t.promo2, GOLD) : (<>{sec(t.everyday, t.everydayD, EVERYDAY)}{sec(t.igi, t.igiD, IGI, "IGI")}<p className="flex items-start gap-2 rounded-2xl bg-sand p-3 text-xs"><Icon n="shield" s={16} className="mt-0.5 flex-none text-gold" />{t.natural}</p></>)}
    <div className="rounded-3xl border border-line bg-card p-4 text-sm"><p className="font-bold">{t.promo}</p><p className="mt-1 text-mute">{t.disc}</p>
      <div className="mt-3 grid grid-cols-2 gap-2.5"><a href={SHOP.map} className="press flex items-center justify-center gap-2 rounded-full bg-chip py-2.5 font-bold"><Icon n="pin" s={16} />{t.visit}</a><a href={`tel:${SHOP.tel}`} className="press flex items-center justify-center gap-2 rounded-full bg-chip py-2.5 font-bold"><Icon n="phone" s={16} />{t.tel}</a></div></div></Page></>);
}
