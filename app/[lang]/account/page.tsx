import { T, toL } from "@/lib/t";
import { Header, Page } from "@/components/Shell";
import AccountView from "@/components/AccountView";
export default async function Account({ params }: { params: Promise<{ lang: string }> }) {
  const l = toL((await params).lang); const t = T[l];
  return (<><Header lang={l} title={t.acct} sub="Sarafa24" /><Page><AccountView t={t as never} lang={l} /></Page></>);
}
