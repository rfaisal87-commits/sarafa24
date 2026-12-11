import type { Metadata } from "next";
import { toL } from "@/lib/t";
import { PRIVACY } from "@/lib/privacy";
import { Page } from "@/components/Shell";
export const metadata: Metadata = { title: "Privacy policy" };
export default async function Privacy({ params }: { params: Promise<{ lang: string }> }) {
  const l = toL((await params).lang); const p = PRIVACY[l];
  return (<Page><h1 className="pt-6 text-[28px] font-extrabold tracking-tight">{p.title}</h1><p className="text-sm text-mute">{p.updated}</p>
    {p.sections.map(([h, b]) => (<section key={h}><h2 className="text-lg font-extrabold">{h}</h2><p className="mt-1 leading-relaxed">{b}</p></section>))}</Page>);
}
