"use client";
import { useRef, useState } from "react";
const f = (n: number) => Math.round(n).toLocaleString("en-PK");
export default function TrendChart({ data, h = 190 }: { data: { v: number; at: string }[]; h?: number }) {
  const ref = useRef<HTMLDivElement>(null); const [i, setI] = useState<number | null>(null);
  const w = 300, vals = data.map((d) => d.v), min = Math.min(...vals), max = Math.max(...vals), r = max - min || 1, pad = 10;
  const pt = (k: number) => [(k / (data.length - 1)) * w, h - pad - ((vals[k] - min) / r) * (h - pad * 2)] as const;
  const line = data.map((_, k) => `${k ? "L" : "M"}${pt(k)[0].toFixed(1)} ${pt(k)[1].toFixed(1)}`).join(" ");
  const move = (x: number) => { const b = ref.current!.getBoundingClientRect(); setI(Math.round(Math.min(1, Math.max(0, (x - b.left) / b.width)) * (data.length - 1))); };
  const day = (d: string) => new Date(d).toLocaleDateString("en-PK", { day: "numeric", month: "short", timeZone: "Asia/Karachi" });
  const sel = i === null ? null : { x: pt(i)[0] / w, y: pt(i)[1], d: data[i] };
  return (<div dir="ltr" className="relative text-gold">
    <div className="absolute inset-x-0 top-0 flex items-center justify-between text-[10px] text-mute"><span className="num rounded bg-card/80 px-1">{f(max)}</span></div>
    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between text-[10px] text-mute"><span className="num rounded bg-card/80 px-1">{f(min)}</span></div>
    <div ref={ref} className="relative touch-pan-y" style={{ height: h }} onPointerMove={(e) => move(e.clientX)} onPointerDown={(e) => move(e.clientX)} onPointerLeave={() => setI(null)}>
      <svg viewBox={`0 0 ${w} ${h}`} className="block w-full" style={{ height: h }} preserveAspectRatio="none" role="img" aria-label="Price chart">
        {[0.25, 0.5, 0.75].map((g) => <line key={g} x1="0" x2={w} y1={h * g} y2={h * g} stroke="var(--line)" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />)}
        <defs><linearGradient id="tc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="currentColor" stopOpacity=".25" /><stop offset="1" stopColor="currentColor" stopOpacity="0" /></linearGradient></defs>
        <path d={`${line} L${w} ${h} L0 ${h}Z`} fill="url(#tc)" /><path d={line} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
      {sel && (<><div className="pointer-events-none absolute top-0 h-full w-px bg-ink/30" style={{ left: `${sel.x * 100}%` }} /><span className="pointer-events-none absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-card bg-current" style={{ left: `${sel.x * 100}%`, top: sel.y }} />
        <div className="pointer-events-none absolute top-1 rounded-xl bg-ink px-2.5 py-1 text-xs font-bold text-paper" style={{ left: `${Math.min(70, Math.max(0, sel.x * 100 - 15))}%` }}><span className="num">Rs {f(sel.d.v)}</span><span className="block text-[10px] font-normal opacity-70">{day(sel.d.at)}</span></div></>)}
    </div></div>);
}
