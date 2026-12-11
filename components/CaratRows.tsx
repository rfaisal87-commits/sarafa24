"use client";
import { useState } from "react";
import Icon from "./Icon";
const f = (n: number) => Math.round(n).toLocaleString("en-PK");
export type RowData = { key: string; label: string; price: number; prev?: number };
export default function CaratRows({ rows, units, perLabel }: { rows: RowData[]; units: { tola: string; g10: string; g: string }; perLabel: string }) {
  const [open, setOpen] = useState<string | null>(null);
  return (<div className="flex flex-col gap-2.5">
    {rows.map((r, i) => { const d = r.prev === undefined ? 0 : r.price - r.prev; const on = open === r.key; return (
      <div key={r.key} style={{ animationDelay: `${i * 70}ms` }} className="animate-up overflow-hidden rounded-2xl border border-line bg-card">
        <button onClick={() => setOpen(on ? null : r.key)} aria-expanded={on} className="press flex w-full items-center justify-between px-4 py-3.5 text-start">
          <span className="flex items-center gap-3"><span className="flex h-10 min-w-10 items-center justify-center rounded-xl bg-sand px-2 text-sm font-extrabold text-gold">{r.key}</span>
            <span><span className="block text-[15px] font-bold">{r.label}</span><span className="block text-xs text-mute">{perLabel}</span></span></span>
          <span className="flex items-center gap-2"><span className="text-end"><span dir="ltr" className="num block text-lg font-extrabold">Rs {f(r.price)}</span>
            {d !== 0 && <span dir="ltr" className={`num block text-[11px] font-bold ${d > 0 ? "text-emerald-600" : "text-red-500"}`}>{d > 0 ? "▲" : "▼"} {f(Math.abs(d))}</span>}</span>
            <Icon n="down" s={16} className={`text-mute transition-transform ${on ? "rotate-180" : ""}`} /></span>
        </button>
        <div className={`grid transition-all duration-300 ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}><div className="overflow-hidden">
          <div className="grid grid-cols-3 gap-2 border-t border-line px-4 py-3 text-center text-xs">
            {[[units.tola, r.price], [units.g10, (r.price / 11.664) * 10], [units.g, r.price / 11.664]].map(([l, v]) => (<div key={l as string} className="rounded-xl bg-chip py-2"><p className="text-mute">{l}</p><p dir="ltr" className="num mt-0.5 text-sm font-bold">Rs {f(v as number)}</p></div>))}
          </div></div></div>
      </div>); })}
  </div>);
}
