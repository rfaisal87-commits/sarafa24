import { T, CITY_UR, toL } from "@/lib/t";
import { cityOf } from "@/lib/rates";
import { latest } from "@/lib/data";
import { Header, Page } from "@/components/Shell";
import Calculator from "@/components/Calculator";
export const revalidate = 60;
export default async function Tool({ params, searchParams }: { params: Promise<{ lang: string }>; searchParams: Promise<{ city?: string }> }) {
  const l = toL((await params).lang); const t = T[l]; const city = cityOf((await searchParams).city);
  const { cur } = await latest(city); const g24 = Number(cur?.gold24 ?? 0), silver = Number(cur?.silver ?? 0);
  return (<><Header lang={l} title={t.calcT} sub={l === "ur" ? CITY_UR[city] : city} city={city} /><Page>{g24 ? <Calculator g24={g24} t={t as never} /> : <p className="rounded-2xl border border-line bg-card p-5 text-sm text-mute">{t.none}</p>}</Page></>);
}
