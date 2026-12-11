"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { db } from "@/lib/db";
// Keeps the page fresh without a manual reload: timer while visible, on return to the tab, on reconnect,
// instantly when the shop publishes (Supabase Realtime), and pull-down on touch screens.
export default function LiveRefresh({ label }: { label: string }) {
  const r = useRouter(); const [pull, setPull] = useState(0); const [busy, setBusy] = useState(false); const last = useRef(0);
  useEffect(() => {
    const go = () => { if (document.visibilityState !== "visible" || !navigator.onLine) return; if (Date.now() - last.current < 5000) return; last.current = Date.now(); r.refresh(); };
    const id = setInterval(go, 90_000);
    document.addEventListener("visibilitychange", go); window.addEventListener("online", go); window.addEventListener("focus", go);
    const sb = db(); let t1: ReturnType<typeof setTimeout>, t2: ReturnType<typeof setTimeout>;
    const ch = sb.channel("rates-live").on("postgres_changes", { event: "INSERT", schema: "public", table: "rates" }, () => {
      // the server cache is cleared a moment after the shop publishes, so ask twice
      clearTimeout(t1); clearTimeout(t2); t1 = setTimeout(() => { last.current = 0; go(); }, 2500); t2 = setTimeout(() => { last.current = 0; go(); }, 7000);
    }).subscribe();
    let y0 = 0, dy = 0;
    const ts = (e: TouchEvent) => { y0 = window.scrollY <= 0 ? e.touches[0].clientY : -1; dy = 0; };
    const tm = (e: TouchEvent) => { if (y0 < 0) return; dy = Math.max(0, e.touches[0].clientY - y0); setPull(Math.min(dy, 90)); };
    const te = () => { if (y0 >= 0 && dy > 80) { setBusy(true); last.current = 0; go(); setTimeout(() => setBusy(false), 1200); } setPull(0); y0 = -1; };
    window.addEventListener("touchstart", ts, { passive: true }); window.addEventListener("touchmove", tm, { passive: true }); window.addEventListener("touchend", te);
    return () => { clearInterval(id); clearTimeout(t1); clearTimeout(t2); document.removeEventListener("visibilitychange", go); window.removeEventListener("online", go); window.removeEventListener("focus", go); window.removeEventListener("touchstart", ts); window.removeEventListener("touchmove", tm); window.removeEventListener("touchend", te); sb.removeChannel(ch); };
  }, [r]);
  if (!pull && !busy) return null;
  return <div aria-live="polite" className="pointer-events-none fixed inset-x-0 top-2 z-40 flex justify-center"><span className="rounded-full bg-ink px-4 py-1.5 text-xs font-bold text-paper shadow-lg" style={{ opacity: busy ? 1 : Math.min(1, pull / 80) }}>{label}</span></div>;
}
