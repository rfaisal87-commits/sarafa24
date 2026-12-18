"use client";
import { useEffect, useState } from "react";
import { db } from "@/lib/db";
import { CITIES } from "@/lib/rates";
import { CITY_UR } from "@/lib/t";
import { enablePush, isIOS, isStandalone, pushSupported } from "@/lib/push";
import Link from "next/link";
import Icon from "./Icon";
type A = { id: string; city: string; metal: "gold24" | "silver"; direction: "below" | "above"; price: number; active: boolean };
const f = (n: number) => Math.round(n).toLocaleString("en-PK");
export default function AlertsView({ t, lang, defCity }: { t: Record<string, string>; lang: string; defCity: string }) {
  const sb = db(); const [list, setList] = useState<A[]>([]); const [city, setCity] = useState(defCity); const [metal, setMetal] = useState<"gold24" | "silver">("gold24");
  const [dir, setDir] = useState<"below" | "above">("below"); const [price, setPrice] = useState(""); const [msg, setMsg] = useState(""); const [on, setOn] = useState(false);
  const load = async () => { const { data } = await sb.from("alerts").select("*").order("created_at", { ascending: false }); setList((data ?? []) as A[]); };
  useEffect(() => { load(); if (pushSupported() && Notification.permission === "granted") setOn(true); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const cn = (c: string) => (lang === "ur" ? CITY_UR[c] : c);
  async function enable() { const r = await enablePush(sb); if (r === "ok") { setOn(true); setMsg(t.notifOn); } else setMsg(r === "denied" ? t.notifBlocked : t.notifUnsupported); }
  async function create() { const p = Number(price.replace(/,/g, "")); if (!p) return setMsg(t.needPrice); await sb.from("alerts").insert({ city, metal, direction: dir, price: p }); setPrice(""); setMsg(""); load(); }
  const seg = (a: boolean) => `press flex-1 rounded-xl py-2.5 text-sm font-bold ${a ? "bg-ink text-paper" : "bg-chip"}`;
  const inp = "w-full rounded-xl border border-line bg-card px-3 py-3 font-bold outline-none focus:border-[#C2A25E]";
  return (<div className="flex flex-col gap-4"><p className="text-sm text-mute">{t.alertsD}</p>
    <div className="rounded-3xl border border-line bg-card p-4">
      {on ? <p className="flex items-center gap-2 text-sm font-bold text-emerald-600"><Icon n="bell" s={18} />{t.notifOn}</p> : (<><button onClick={enable} className="press flex w-full items-center justify-center gap-2 rounded-full bg-ink py-3 font-bold text-paper"><Icon n="bell" s={18} />{t.enableNotif}</button>
        {isIOS() && !isStandalone() && <p className="mt-2 text-xs text-mute">{t.iosNote}</p>}</>)}</div>
    <div className="flex flex-col gap-2.5 rounded-3xl border border-line bg-card p-4"><p className="font-extrabold">{t.newAlert}</p>
      <select value={city} onChange={(e) => setCity(e.target.value)} className={inp} aria-label={t.alertCity}>{CITIES.map((c) => <option key={c} value={c}>{cn(c)}</option>)}</select>
      <div className="flex gap-2"><button onClick={() => setMetal("gold24")} className={seg(metal === "gold24")}>{t.metalG}</button><button onClick={() => setMetal("silver")} className={seg(metal === "silver")}>{t.silver}</button></div>
      <div className="flex gap-2"><button onClick={() => setDir("below")} className={seg(dir === "below")}>{t.below}</button><button onClick={() => setDir("above")} className={seg(dir === "above")}>{t.above}</button></div>
      <input inputMode="numeric" dir="ltr" placeholder={t.priceLbl} aria-label={t.priceLbl} value={price} onChange={(e) => setPrice(e.target.value)} className={`${inp} num`} />
      <button onClick={create} className="press rounded-full bg-ink py-3 font-bold text-paper">{t.createAlert}</button></div>
    {msg && <p className="text-sm font-semibold text-gold">{msg}</p>}
    <Link href={`/${lang}/visit?city=${city}&kind=gold`} className="press flex items-center justify-between gap-3 rounded-2xl border border-line bg-card p-4"><span><b className="block text-[15px]">{t.viewT}</b><span className="text-sm text-mute">{t.viewD}</span></span><Icon n="pin" s={22} /></Link>
    {list.length === 0 ? <p className="text-center text-sm text-mute">{t.noAlerts}</p> : list.map((a) => (<div key={a.id} className="flex items-center justify-between rounded-2xl border border-line bg-card p-3.5">
      <div><p className="font-bold">{a.metal === "gold24" ? t.metalG : t.silver} · {cn(a.city)}</p><p className="text-xs text-mute">{a.direction === "below" ? t.below : t.above} <b dir="ltr" className="num">Rs {f(a.price)}</b></p></div>
      <button aria-label={t.del} onClick={async () => { await sb.from("alerts").delete().eq("id", a.id); load(); }} className="press text-mute"><Icon n="trash" s={18} /></button></div>))}</div>);
}
