import { T, toL } from "@/lib/t";
import { cityOf } from "@/lib/rates";
import { Header, Page } from "@/components/Shell";
import AuthGate from "@/components/AuthGate";
import LockView from "@/components/LockView";
export default async function P({ params, searchParams }: { params: Promise<{ lang: string }>; searchParams: Promise<{ city?: string; kind?: string }> }) {
  const l = toL((await params).lang); const t = T[l]; const sp = await searchParams; const city = cityOf(sp.city); const kind = ["gold", "diamond", "service", "other"].includes(sp.kind ?? "") ? sp.kind! : "gold"; void kind; void city;
  return (<><Header lang={l} title={t.lockT} sub={t.brand} city={city} /><Page><AuthGate t={t as never} lang={l}><LockView t={t as never} lang={l} defCity={city} /></AuthGate></Page></>);
}
