"use client";
import { useState } from "react";
const f = (n: number) => Math.round(n).toLocaleString("en-PK");
export default function ZakatCalc({ g24, silver, t }: { g24: number; silver: number; t: Record<string, string> }) {
  const [v, setV] = useState({ gold: "", sil: "", cash: "", biz: "", debt: "" });
  const n = (s: string) => Number(s.replace(/,/g, "")) || 0;
  const wealth = n(v.gold) * g24 + n(v.sil) * silver + n(v.cash) + n(v.biz) - n(v.debt);
  const nisab = 52.5 * silver; const nisabG = 7.5 * g24; const due = wealth >= nisab && nisab > 0 ? wealth * 0.025 : 0;
  const fld = (k: keyof typeof v, label: string) => (<div className="rounded-2xl border border-line bg-card p-3"><label className="text-xs font-bold text-mute">{label}</label>
    <input inputMode="decimal" dir="ltr" value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })} placeholder="0" className="num mt-1 w-full bg-transparent text-lg font-bold outline-none" /></div>);
  return (<div className="flex flex-col gap-3"><p className="text-sm text-mute">{t.zakatIntro}</p>
    {fld("gold", t.gold24g)}{fld("sil", t.silverT)}{fld("cash", `${t.cash} (${t.rs})`)}{fld("biz", `${t.biz} (${t.rs})`)}{fld("debt", `${t.debts} (${t.rs})`)}
    <div className="rounded-2xl bg-sand p-4 text-sm"><div className="flex justify-between"><span>{t.nisab}</span><b dir="ltr" className="num">Rs {f(nisab)}</b></div><div className="mt-1 flex justify-between text-mute"><span>{t.nisabG}</span><span dir="ltr" className="num">Rs {f(nisabG)}</span></div></div>
    <div className="goldcard rounded-[28px] p-5"><p className="text-xs font-bold">{t.netW}</p><p dir="ltr" className="num text-xl font-extrabold">Rs {f(wealth)}</p>
      <div className="mt-3 border-t border-black/15 pt-3"><p className="text-xs font-bold">{t.zDue}</p><p dir="ltr" className="num text-[38px] font-extrabold leading-tight">Rs {f(due)}</p>
        {wealth > 0 && due === 0 && <p className="mt-1 text-sm font-semibold">{t.belowN}</p>}</div></div>
    <p className="text-center text-xs text-mute">{t.zNote}</p></div>);
}
