import Icon from "./Icon";
import { SHOP } from "@/lib/t";
// Sticky Pure Gold Jewellers strip. Address, phone and Instagram are the shop's own details.
export default function TrustStrip({ t }: { t: Record<string, string> }) {
  return (<aside className="glass sticky top-2 z-30 flex flex-col gap-1 rounded-2xl border border-line px-4 py-2.5 text-xs shadow-sm">
    <p className="flex items-center justify-between gap-2"><b className="text-[13px]">{t.trustT}</b><span className="rounded-full bg-sand px-2.5 py-0.5 text-[11px] font-bold text-gold">{t.trustIGI}</span></p>
    <p className="text-mute">{t.trustA}</p>
    <p dir="ltr" className="num flex flex-wrap gap-x-4 gap-y-1 font-bold"><a href={`tel:${SHOP.tel}`} className="flex items-center gap-1"><Icon n="wa" s={13} />041-8717508</a>
      <a href="https://instagram.com/puregoldfsd" rel="noopener" className="underline">@puregoldfsd</a><a href={SHOP.map} className="flex items-center gap-1"><Icon n="pin" s={13} />Map</a></p></aside>);
}
