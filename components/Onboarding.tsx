"use client";
import { Suspense, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CITIES } from "@/lib/rates";
import { CITY_UR } from "@/lib/t";
import { isIOS, isStandalone } from "@/lib/push";
import Icon from "./Icon";
function O({ lang, t }: { lang: string; t: Record<string, string> }) {
  const path = usePathname(); const sp = useSearchParams(); const router = useRouter(); const q = sp.get("city");
  const root = path === `/${lang}`; const [step, setStep] = useState(-1); const [msg, setMsg] = useState("");
  useEffect(() => {
    try {
      if (q) { localStorage.setItem("city", q); }
      else if (root) { const c = localStorage.getItem("city"); if (c) router.replace(`/${lang}?city=${c}`); }
      if (root && !localStorage.getItem("onb")) setStep((s) => (s < 0 ? 0 : s));
    } catch {}
  }, [q, root, lang, router]);
  if (step < 0 || !root) return null;
  const done = () => { try { localStorage.setItem("onb", "1"); } catch {} setStep(-1); };
  const pick = (c: string) => { try { localStorage.setItem("city", c); } catch {} router.replace(`/${lang}?city=${c}`); setStep(2); };
  const install = async () => { const e = (window as unknown as { __bip?: { prompt: () => Promise<void> } }).__bip; if (e) { await e.prompt(); setMsg(t.installed); } else setMsg(isIOS() ? t.iosInstall : t.androidInstall); };
  const screens = [
    <div key="0" className="text-center"><img src="/icons/icon-192.png" alt="" width={80} height={80} className="mx-auto rounded-3xl" /><h2 className="mt-5 text-2xl font-extrabold">{t.onb1T}</h2><p className="mt-2 text-mute">{t.onb1D}</p></div>,
    <div key="1"><h2 className="text-2xl font-extrabold">{t.onb2T}</h2><p className="mt-1 text-mute">{t.onb2D}</p><div className="mt-4 grid grid-cols-2 gap-2.5">{CITIES.map((c) => <button key={c} onClick={() => pick(c)} className="press rounded-2xl bg-chip py-3.5 font-bold">{lang === "ur" ? CITY_UR[c] : c}</button>)}</div></div>,
    <div key="2" className="text-center"><span className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-sand text-gold"><Icon n="bell" s={36} /></span><h2 className="mt-5 text-2xl font-extrabold">{t.onb3T}</h2><p className="mt-2 text-mute">{t.onb3D}</p>
      {!isStandalone() && <button onClick={install} className="press mt-4 rounded-full bg-chip px-5 py-3 font-bold">{t.install}</button>}{msg && <p className="mt-2 text-sm font-semibold text-gold">{msg}</p>}</div>,
  ];
  return (<div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 md:items-center" role="dialog" aria-modal>
    <div className="animate-up w-full max-w-md rounded-t-[32px] bg-paper p-6 pb-8 md:rounded-[32px]">{screens[step]}
      <div className="mt-6 flex items-center justify-between"><button onClick={done} className="press -m-2 p-2 text-sm font-semibold text-mute">{t.skip}</button>
        <div className="flex gap-1.5">{[0, 1, 2].map((i) => <span key={i} className={`h-1.5 w-6 rounded-full ${i === step ? "bg-gold" : "bg-line"}`} />)}</div>
        {step !== 1 && <button onClick={() => { if (step === 2) done(); else if (step === 0) { let has = false; try { has = !!localStorage.getItem("city"); } catch {} setStep(has ? 2 : 1); } else setStep(step + 1); }} className="press rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-paper">{step === 2 ? t.start : t.next}</button>}{step === 1 && <span className="w-16" />}</div></div></div>);
}
export default function Onboarding(p: { lang: string; t: Record<string, string> }) { return <Suspense fallback={null}><O {...p} /></Suspense>; }
