import { T, toL } from "@/lib/t";
import { Header, Page } from "@/components/Shell";
import FeedbackView from "@/components/FeedbackView";
export default async function P({ params, searchParams }: { params: Promise<{ lang: string }>; searchParams: Promise<{ rating?: string }> }) {
  const l = toL((await params).lang); const t = T[l]; const r = Number((await searchParams).rating);
  return (<><Header lang={l} title={t.feedT} sub={t.brand} /><Page><FeedbackView t={t as never} lang={l} rating0={r >= 1 && r <= 5 ? r : 0} /></Page></>);
}
