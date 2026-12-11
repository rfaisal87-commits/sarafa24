"use client";
import { useEffect, useRef, useState } from "react";
export default function CountUp({ to, prefix = "Rs " }: { to: number; prefix?: string }) {
  const [v, setV] = useState(to); const from = useRef(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(to); return; }
    const a = from.current || to * 0.94; const t0 = performance.now(); let raf = 0;
    const tick = (t: number) => { const p = Math.min(1, (t - t0) / 900); const e = 1 - Math.pow(1 - p, 3); setV(a + (to - a) * e); if (p < 1) raf = requestAnimationFrame(tick); else from.current = to; };
    raf = requestAnimationFrame(tick); return () => cancelAnimationFrame(raf);
  }, [to]);
  return <span dir="ltr" className="num">{prefix}{Math.round(v).toLocaleString("en-PK")}</span>;
}
