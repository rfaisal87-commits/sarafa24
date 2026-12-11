import { T, toL } from "@/lib/t";
import { cityOf } from "@/lib/rates";
import { Header, Page } from "@/components/Shell";
import AuthGate from "@/components/AuthGate";
import AlertsView from "@/components/AlertsView";
export default async function Alerts({ params, searchParams }: { params: Promise<{ lang: string }>; searchParams: Promise<{ city?: string }> }) {
  const l = toL((await params).lang); const t = T[l]; const city = cityOf((await searchParams).city);
  return (<><Header lang={l} title={t.alertsT} sub={t.brand} city={city} /><Page><AuthGate t={t as never} lang={l}><AlertsView t={t as never} lang={l} defCity={city} /></AuthGate></Page></>);
}
