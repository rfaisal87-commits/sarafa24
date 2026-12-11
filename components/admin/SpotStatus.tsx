"use client";
import { useState } from "react";
type DB = ReturnType<typeof import("@/lib/db").db>;
type R = { keyPresent: boolean; ok: boolean; status?: number; message: string; price?: number; at?: string };
export default function SpotStatus({ sb }: { sb: DB }) {
  const [r, setR] = useState<R | null>(null); const [busy, setBusy] = useState(false);
  async function test() { setBusy(true); const { data: s } = await sb.auth.getSession(); try { const res = await fetch("/api/spot-status", { method: "POST", headers: { Authorization: `Bearer ${s.session?.access_token}` } }); setR(await res.json()); } catch { setR({ keyPresent: false, ok: false, message: "Could not reach the app." }); } setBusy(false); }
  return (<section className="flex flex-col gap-2 rounded-2xl border border-line bg-card p-4"><div className="flex items-center justify-between"><p className="text-[13px] font-bold text-gold">Live world gold feed</p><button onClick={test} disabled={busy} className="press rounded-full bg-chip px-3.5 py-1.5 text-xs font-bold disabled:opacity-60">{busy ? "Testing…" : "Test now"}</button></div>
    {!r ? <p className="text-sm text-mute">Press Test now to check the MetalCharts connection (uses 1 of 200 monthly requests).</p> : (<p className={`text-sm font-semibold ${r.ok ? "text-emerald-600" : "text-red-600"}`}>{r.ok ? `Working. $${r.price?.toLocaleString("en-US")} per ounce` : r.message}{r.status ? ` (code ${r.status})` : ""}</p>)}</section>);
}
