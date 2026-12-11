import { T, CITY_UR, toL } from "@/lib/t";
import { cityOf } from "@/lib/rates";
import { latest } from "@/lib/data";
import { Header, Page } from "@/components/Shell";
import AuthGate from "@/components/AuthGate";
import VaultApp from "@/components/VaultApp";
export const revalidate = 60;
export default async function Tool({ params, searchParams }: { params: Promise<{ lang: string }>; searchParams: Promise<{ city?: string }> }) {
  const l = toL((await params).lang); const t = T[l]; const city = cityOf((await searchParams).city);
  const { cur, prev } = await latest(city); const g24 = Number(cur?.gold24 ?? 0), silver = Number(cur?.silver ?? 0), prev24 = Number(prev?.gold24 ?? 0), prevSilver = Number(prev?.silver ?? 0);
  return (<><Header lang={l} title={t.vaultT} sub={l === "ur" ? CITY_UR[city] : city} city={city} /><Page>{g24 ? <AuthGate t={t as never} lang={l}><VaultApp g24={g24} silver={silver} prev24={prev24} prevSilver={prevSilver} t={t as never} /></AuthGate> : <p className="rounded-2xl border border-line bg-card p-5 text-sm text-mute">{t.none}</p>}</Page></>);
}
