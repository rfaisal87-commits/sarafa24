"use client";
import { useEffect, useState } from "react";
import { db } from "@/lib/db";
import { useAuth } from "./useAuth";
import { normMobile } from "@/lib/phone";
type V = { id: string; kind: string; visit_date: string; slot: string; status: string };
const inp = "w-full rounded-xl border border-line bg-card px-3 py-3 font-bold outline-none focus:border-[#D4AF37]";
export default function VisitView({ t, lang, kind0 }: { t: Record<string, string>; lang: string; kind0: string }) {
  const sb = db(); const { profile } = useAuth();
  const [name, setName] = useState(""); const [mobile, setMobile] = useState(""); const [kind, setKind] = useState(kind0); const [date, setDate] = useState(""); const [slot, setSlot] = useState("afternoon"); const [note, setNote] = useState(""); const [msg, setMsg] = useState(""); const [list, setList] = useState<V[]>([]);
  useEffect(() => { if (profile) { setName((n) => n || profile.name || ""); setMobile((m) => m || profile.mobile || ""); } }, [profile]);
  const days = Array.from({ length: 14 }, (_, i) => { const d = new Date(Date.now() + (i + 1) * 864e5); return { v: d.toISOString().slice(0, 10), l: d.toLocaleDateString(lang === "ur" ? "ur-PK" : "en-PK", { weekday: "short", day: "numeric", month: "short" }) }; });
  useEffect(() => { setDate((d) => d || days[0].v); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const load = async () => { const { data } = await sb.from("visits").select("id,kind,visit_date,slot,status").order("created_at", { ascending: false }).limit(10); setList((data ?? []) as V[]); };
  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  async function send() { const m = normMobile(mobile); if (name.trim().length < 2 || !m) return setMsg(t.needFields); const { error } = await sb.from("visits").insert({ name: name.trim(), mobile: m, kind, visit_date: date, slot, note: note.trim() || null }); setMsg(error ? error.message : t.vDone); if (!error) { setNote(""); load(); } }
  const seg = (a: boolean) => `press flex-1 rounded-xl py-2.5 text-sm font-bold ${a ? "bg-ink text-paper" : "bg-chip"}`;
  const kinds = [["gold", t.kGold], ["diamond", t.kDiamond], ["service", t.kService], ["other", t.kOther]]; const slots = [["morning", t.sMorning], ["afternoon", t.sAfternoon], ["evening", t.sEvening]];
  const st: Record<string, string> = { new: t.stNew, confirmed: t.stConfirmed, done: t.stDone, cancelled: t.stCancelled };
  return (<div className="flex flex-col gap-4"><p className="text-sm text-mute">{t.visitD}</p>
    <button onClick={() => { setKind("gold"); setSlot("afternoon"); setNote(t.viewT); }} className="press rounded-full bg-ink py-3 font-bold text-paper">{t.viewCta}</button>
    <div className="flex flex-col gap-2.5 rounded-3xl border border-line bg-card p-4">
      <input placeholder={t.vName} aria-label={t.vName} value={name} onChange={(e) => setName(e.target.value)} className={inp} />
      <input inputMode="tel" dir="ltr" placeholder={t.vMobile} aria-label={t.vMobile} value={mobile} onChange={(e) => setMobile(e.target.value)} className={inp} />
      <p className="text-xs font-bold text-mute">{t.vKind}</p><div className="grid grid-cols-2 gap-2">{kinds.map(([k, l]) => <button key={k} onClick={() => setKind(k)} className={seg(kind === k)}>{l}</button>)}</div>
      <p className="text-xs font-bold text-mute">{t.vDate}</p><select value={date} onChange={(e) => setDate(e.target.value)} className={inp} aria-label={t.vDate}>{days.map((d) => <option key={d.v} value={d.v}>{d.l}</option>)}</select>
      <p className="text-xs font-bold text-mute">{t.vSlot}</p><div className="flex gap-2">{slots.map(([k, l]) => <button key={k} onClick={() => setSlot(k)} className={seg(slot === k)}>{l}</button>)}</div>
      <input placeholder={t.vNote} aria-label={t.vNote} maxLength={300} value={note} onChange={(e) => setNote(e.target.value)} className={inp} />
      <button onClick={send} className="press rounded-full bg-ink py-3.5 font-bold text-paper">{t.vSend}</button>{msg && <p className="text-sm font-semibold text-gold">{msg}</p>}</div>
    {list.length > 0 && <section className="flex flex-col gap-2"><h2 className="text-sm font-bold text-mute">{t.myVisits}</h2>{list.map((v) => (<div key={v.id} className="flex items-center justify-between rounded-2xl border border-line bg-card p-3.5 text-sm"><div><p className="font-bold">{kinds.find((k) => k[0] === v.kind)?.[1]}</p><p dir="ltr" className="num text-xs text-mute">{v.visit_date} · {slots.find((s) => s[0] === v.slot)?.[1]}</p></div>
      <div className="flex items-center gap-2"><span className="rounded-full bg-sand px-3 py-1 text-xs font-bold text-gold">{st[v.status]}</span>{(v.status === "new" || v.status === "confirmed") && <button onClick={async () => { await sb.from("visits").update({ status: "cancelled" }).eq("id", v.id); load(); }} className="press text-xs font-semibold text-mute underline">{t.cancel}</button>}</div></div>))}</section>}</div>);
}
