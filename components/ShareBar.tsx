"use client";
import Icon from "./Icon";
export default function ShareBar({ text, city, label, dl, lang = "en", basis = "board" }: { text: string; city: string; label: string; dl: string; lang?: string; basis?: string }) {
  const url = typeof window === "undefined" ? "" : `${location.origin}${location.pathname}`;
  const share = async () => { try { if (navigator.share) { await navigator.share({ title: "TolaX", text, url }); return; } } catch { return; } window.open(`https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`, "_blank"); };
  return (<div className="grid grid-cols-2 gap-2.5 md:col-span-2"><button onClick={share} className="press flex items-center justify-center gap-2 rounded-full bg-ink py-3 text-sm font-bold text-paper"><Icon n="share" s={18} />{label}</button>
    <a href={`/api/share?city=${city}&lang=${lang}&basis=${basis}`} download={`tolax-${city.toLowerCase()}.png`} className="press flex items-center justify-center gap-2 rounded-full bg-chip py-3 text-sm font-bold"><Icon n="gem" s={18} />{dl}</a></div>);
}
