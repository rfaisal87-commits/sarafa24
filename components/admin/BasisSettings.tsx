"use client";
import { useEffect, useState } from "react";
type DB = ReturnType<typeof import("@/lib/db").db>;
const KEYS = [["usd_pkr", "USD to PKR (interbank or open market)"], ["formula_premium", "Formula premium, Rs per tola (APGJSA gap)"], ["counter_premium", "Pure Gold counter premium, Rs per tola (can be minus)"]] as const;
export default function BasisSettings({ sb }: { sb: DB }) {
  const [v, setV] = useState<Record<string, string>>({}); const [msg, setMsg] = useState("");
  useEffect(() => { sb.from("settings").select("key,value").in("key", KEYS.map((k) => k[0])).then(({ data }) => setV(Object.fromEntries(((data ?? []) as { key: string; value: string }[]).map((r) => [r.key, r.value])))); }, [sb]);
  const save = async () => { const rows = KEYS.filter(([k]) => (v[k] ?? "").trim() !== "").map(([k]) => ({ key: k, value: v[k].trim() })); const { error } = await sb.from("settings").upsert(rows); setMsg(error ? error.message : "Saved. Rate basis updates within a minute."); };
  const inp = "num w-full rounded-xl border border-line bg-card px-3 py-3 font-bold outline-none focus:border-[#D4AF37]";
  return (<section className="flex flex-col gap-2 rounded-2xl border border-line bg-card p-4"><p className="text-[13px] font-bold text-gold">Rate basis inputs</p>
    <p className="text-sm text-mute">The APGJSA / Formula tab shows nothing until USD to PKR is filled. Leave the counter premium empty to hide the Pure Gold Counter tab.</p>
    {KEYS.map(([k, lb]) => (<div key={k}><label className="text-xs font-bold text-mute">{lb}</label><input inputMode="decimal" dir="ltr" value={v[k] ?? ""} onChange={(e) => setV({ ...v, [k]: e.target.value })} className={`${inp} mt-1`} /></div>))}
    <button onClick={save} className="press rounded-full bg-ink py-3 font-bold text-paper">Save</button>{msg && <p className="text-sm font-semibold text-gold">{msg}</p>}</section>);
}
