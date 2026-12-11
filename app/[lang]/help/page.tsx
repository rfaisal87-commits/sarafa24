import Link from "next/link";
import { T, toL, SHOP } from "@/lib/t";
import { Header, Page } from "@/components/Shell";
export default async function P({ params }: { params: Promise<{ lang: string }> }) {
  const l = toL((await params).lang); const t = T[l] as unknown as Record<string, string>;
  return (<><Header lang={l} title={t.helpT} sub={t.brand} /><Page>
    <section className="flex flex-col gap-2"><h2 className="text-sm font-bold text-mute">{t.helpFaq}</h2>
      {[1, 2, 3, 4, 5].map((i) => (<details key={i} className="rounded-2xl border border-line bg-card p-4"><summary className="cursor-pointer font-bold">{t[`q${i}`]}</summary><p className="mt-2 text-sm text-mute">{t[`a${i}`]}</p></details>))}</section>
    <div className="grid grid-cols-2 gap-2"><a href={`https://wa.me/${SHOP.wa}`} className="press rounded-full bg-ink py-3 text-center font-bold text-paper">{t.wa}</a><a href={`tel:${SHOP.tel}`} className="press rounded-full bg-chip py-3 text-center font-bold">{t.tel}</a></div>
    <Link href={`/${l}/feedback`} className="press rounded-full bg-chip py-3 text-center font-bold">{t.fFeedL}</Link></Page></>);
}
