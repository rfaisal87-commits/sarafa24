"use client";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
export default function RatePrompt({ lang, t }: { lang: string; t: Record<string, string> }) {
  const r = useRouter(); const path = usePathname() ?? ""; const [show, setShow] = useState(false);
  const skip = /\/(admin|feedback|help|welcome)/.test(path);
  useEffect(() => {
    if (skip) return;
    try {
      const today = new Date().toISOString().slice(0, 10); const days: string[] = JSON.parse(localStorage.getItem("s24_days") || "[]");
      if (!days.includes(today)) { days.push(today); localStorage.setItem("s24_days", JSON.stringify(days.slice(-30))); }
      const asked = Number(localStorage.getItem("s24_rate_asked") || 0);
      if (days.length >= 5 && Date.now() - asked > 60 * 864e5) { const id = setTimeout(() => setShow(true), 8000); return () => clearTimeout(id); }
    } catch { /* storage blocked */ }
  }, [skip]);
  const close = () => { try { localStorage.setItem("s24_rate_asked", String(Date.now())); } catch { /* ignore */ } setShow(false); };
  if (!show || skip) return null;
  return (<div role="dialog" aria-label={t.rpT} className="fixed inset-x-4 bottom-24 z-40 mx-auto max-w-sm rounded-3xl border border-line bg-card p-4 shadow-xl">
    <p className="text-center font-extrabold">{t.rpT}</p>
    <div dir="ltr" className="mt-2 flex justify-center gap-1">{[1, 2, 3, 4, 5].map((n) => <button key={n} aria-label={`${n}`} onClick={() => { close(); r.push(`/${lang}/feedback?rating=${n}`); }} className="press text-4xl leading-none text-[#D4A73C]">★</button>)}</div>
    <button onClick={close} className="press mx-auto mt-2 block text-sm font-semibold text-mute underline">{t.rpLater}</button></div>);
}
