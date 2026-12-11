"use client";
import { useEffect, useState } from "react";
import { db } from "@/lib/db";
import { CITIES } from "@/lib/rates";
import { CITY_UR } from "@/lib/t";
const f = (n: number) => Math.round(n).toLocaleString("en-PK");
type K = { id: string; city: string; carat: number; tola: number | null; rate_per_tola: number; code: string; status: string; expires_at: string };
export default function LockView({ t, lang, defCity }: { t: Record<string, string>; lang: string; defCity: string }) {
  const sb = db(); const [on, setOn] = useState<boolean | null>(null); const [list, setList] = useState<K[]>([]); const [city, setCity] = useState(defCity); const [carat, setCarat] = useState(22); const [tola, setTola] = useState(""); const [msg, setMsg] = useState("");
  const load = async () => { const { data } = await sb.from("rate_locks").select("*").order("created_at", { ascending: false }).limit(10); setList((data ?? []) as K[]); };
  useEffect(() => { sb.from("settings").select("value").eq("key", "rate_lock_enabled").maybeSingle().then(({ data }) => setOn(data?.value === "true")); load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  async function lock() { setMsg(""); const w = Number(tola.replace(/,/g, "")); const { error } = await sb.from("rate_locks").insert({ city, carat, tola: w > 0 ? w : null }); if (error) setMsg(error.message); else { setTola(""); load(); } }
  const seg = (a: boolean) => `press flex-1 rounded-xl py-2.5 text-sm font-bold ${a ? "bg-ink text-paper" : "bg-chip"}`; const cn = (c: string) => (lang === "ur" ? CITY_UR[c] : c);
  const fmtT = (d: string) => new Date(d).toLocaleString("en-PK", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Karachi" });
  if (on === null) return <div className="skel h-32" />;
  return (<div className="flex flex-col gap-4"><p className="text-sm text-mute">{t.lockD}</p>
    {!on ? <p className="rounded-2xl bg-sand p-4 text-sm font-semibold">{t.lockOff}</p> : (<div className="flex flex-col gap-2.5 rounded-3xl border border-line bg-card p-4">
      <select value={city} onChange={(e) => setCity(e.target.value)} aria-label={t.alertCity} className="w-full rounded-xl border border-line bg-card px-3 py-3 font-bold">{CITIES.map((c) => <option key={c} value={c}>{cn(c)}</option>)}</select>
      <div className="flex gap-2">{[24, 22, 21, 18].map((c) => <button key={c} onClick={() => setCarat(c)} className={seg(carat === c)}>{c}K</button>)}</div>
      <input inputMode="decimal" dir="ltr" placeholder={t.lockTola} aria-label={t.lockTola} value={tola} onChange={(e) => setTola(e.target.value)} className="num w-full rounded-xl border border-line bg-card px-3 py-3 font-bold outline-none focus:border-[#D4A73C]" />
      <button onClick={lock} className="press rounded-full bg-ink py-3.5 font-bold text-paper">{t.lockBtn}</button>{msg && <p className="text-sm font-semibold text-red-500">{msg}</p>}<p className="text-xs text-mute">{t.lockTerms}</p></div>)}
    {list.length > 0 && <section className="flex flex-col gap-3"><h2 className="text-sm font-bold text-mute">{t.myLocks}</h2>{list.map((k) => { const exp = k.status === "active" && new Date(k.expires_at) < new Date(); const live = k.status === "active" && !exp; return (
      <div key={k.id} className={`animate-up rounded-3xl p-4 ${live ? "goldcard" : "border border-line bg-card"}`}><div className="flex items-center justify-between"><p className="font-bold">{k.carat}K · {cn(k.city)}</p><span className="rounded-full bg-black/10 px-3 py-1 text-xs font-bold">{live ? t.lockCode : exp ? t.lockExpired : k.status === "used" ? t.lockUsed : t.stCancelled}</span></div>
        <p dir="ltr" className="num mt-1 text-3xl font-extrabold tracking-wider">{k.code}</p><p dir="ltr" className="num text-sm font-semibold">{t.lockRate}: Rs {f(k.rate_per_tola)} {t.per}{k.tola ? ` · ${k.tola} ${t.tola}` : ""}</p><p className="text-xs opacity-80">{t.lockExp}: <bdi dir="ltr">{fmtT(k.expires_at)}</bdi></p></div>); })}</section>}</div>);
}
