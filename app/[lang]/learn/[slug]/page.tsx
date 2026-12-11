import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { T, toL, SHOP } from "@/lib/t";
import { ARTICLES } from "@/lib/learn";
import { Page } from "@/components/Shell";
import Icon from "@/components/Icon";
type P = { params: Promise<{ lang: string; slug: string }> };
export function generateStaticParams() { return ["en", "ur"].flatMap((lang) => ARTICLES.map((a) => ({ lang, slug: a.slug }))); }
export async function generateMetadata({ params }: P): Promise<Metadata> { const { lang, slug } = await params; const a = ARTICLES.find((x) => x.slug === slug); return a ? { title: a.title[toL(lang)], description: a.intro[toL(lang)] } : {}; }
export default async function Art({ params }: P) {
  const { lang, slug } = await params; const l = toL(lang); const t = T[l]; const a = ARTICLES.find((x) => x.slug === slug); if (!a) notFound();
  return (<Page><div className="pt-6"><Link href={`/${l}/learn`} className="press inline-flex items-center gap-1 text-sm font-semibold text-gold"><Icon n="chev" s={16} className="flip rotate-180" />{t.back}</Link></div>
    <h1 className="text-[28px] font-extrabold leading-tight tracking-tight">{a.title[l]}</h1><p className="text-mute">{a.intro[l]}</p>
    <div className="flex flex-col gap-3 text-[16px] leading-relaxed">{a.body[l].map((p, i) => <p key={i}>{p}</p>)}</div>
    <a href={`https://wa.me/${SHOP.wa}`} className="press mt-2 flex items-center justify-center gap-2 rounded-full bg-ink py-3.5 font-bold text-paper"><Icon n="wa" s={18} />{t.wa}</a></Page>);
}
