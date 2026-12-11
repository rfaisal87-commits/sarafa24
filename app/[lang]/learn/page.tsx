import Link from "next/link";
import type { Metadata } from "next";
import { T, toL } from "@/lib/t";
import { ARTICLES } from "@/lib/learn";
import { Header, Page } from "@/components/Shell";
import Icon from "@/components/Icon";
export const metadata: Metadata = { title: "Gold and diamond buying guides" };
export default async function Learn({ params }: { params: Promise<{ lang: string }> }) {
  const l = toL((await params).lang); const t = T[l];
  return (<><Header lang={l} title={t.learnT} sub={t.learnIntro} /><Page>
    {ARTICLES.map((a, i) => (<Link key={a.slug} href={`/${l}/learn/${a.slug}`} style={{ animationDelay: `${i * 60}ms` }} className="press animate-up flex items-center gap-4 rounded-3xl border border-line bg-card p-4">
      <span className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-sand text-gold"><Icon n={a.icon} /></span>
      <span className="flex-1"><span className="block font-bold leading-snug">{a.title[l]}</span><span className="mt-0.5 block text-xs text-mute">{a.min} {t.min}</span></span>
      <Icon n="chev" s={18} className="flip text-mute" /></Link>))}</Page></>);
}
