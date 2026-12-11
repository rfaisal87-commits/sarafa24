"use client";
import { useEffect, useState } from "react";
import Icon from "./Icon";
import { db } from "@/lib/db";
const f = (n: number) => Math.round(n).toLocaleString("en-PK");
const TOLA = 11.664;
type Item = { id: string; name: string; metal: "gold" | "silver"; k: number; w: number; unit: "tola" | "gram"; paid: number };
type Goal = { id: string; name: string; target_tola: number; saved_tola: number };
function Goals({ g24, t }: { g24: number; t: Record<string, string> }) {
  const sb = db(); const [goals, setGoals] = useState<Goal[]>([]); const [open, setOpen] = useState(false); const [d, setD] = useState({ name: "", target: "", saved: "" });
  const load = async () => { const { data } = await sb.from("goals").select("*").order("created_at"); setGoals(((data ?? []) as Goal[]).map((g) => ({ ...g, target_tola: Number(g.target_tola), saved_tola: Number(g.saved_tola) }))); };
  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const n = (s: string) => Number(s.replace(/,/g, "")) || 0;
  const inp = "num w-full rounded-xl border border-line bg-card px-3 py-3 font-bold outline-none focus:border-[#D4A73C]";
  return (<section className="flex flex-col gap-3"><div><h2 className="text-lg font-extrabold">{t.goalsT}</h2><p className="text-sm text-mute">{t.goalsD}</p></div>
    {goals.map((g) => { const pct = Math.min(100, Math.round((g.saved_tola / g.target_tola) * 100)); return (
      <div key={g.id} className="animate-up rounded-2xl border border-line bg-card p-4"><div className="flex items-center justify-between"><p className="font-bold">{g.name}</p>
        <button aria-label={t.del} onClick={async () => { await sb.from("goals").delete().eq("id", g.id); load(); }} className="press text-mute"><Icon n="trash" s={16} /></button></div>
        <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-chip"><div className="goldcard h-full rounded-full transition-all" style={{ width: `${pct}%` }} /></div>
        <p dir="ltr" className="num mt-2 text-sm"><b>{pct}%</b> {t.goalPct} · {g.saved_tola} / {g.target_tola} {t.tola}</p>
        <p dir="ltr" className="num text-xs text-mute">{Math.max(0, +(g.target_tola - g.saved_tola).toFixed(2))} {t.tola} {t.goalNeed} · {t.goalWorth}: Rs {f(g.target_tola * g24)}</p>
        <div className="mt-2 flex gap-2">{[0.5, 1].map((x) => <button key={x} onClick={async () => { await sb.from("goals").update({ saved_tola: g.saved_tola + x }).eq("id", g.id); load(); }} className="press rounded-full bg-chip px-3 py-1.5 text-xs font-bold">+{x} {t.tola}</button>)}</div></div>); })}
    {open ? (<div className="flex flex-col gap-2.5 rounded-3xl border border-line bg-card p-4"><input placeholder={t.goalName} aria-label={t.goalName} value={d.name} onChange={(e) => setD({ ...d, name: e.target.value })} className={inp} />
      <input inputMode="decimal" dir="ltr" placeholder={t.goalTarget} aria-label={t.goalTarget} value={d.target} onChange={(e) => setD({ ...d, target: e.target.value })} className={inp} />
      <input inputMode="decimal" dir="ltr" placeholder={t.goalSaved} aria-label={t.goalSaved} value={d.saved} onChange={(e) => setD({ ...d, saved: e.target.value })} className={inp} />
      <button onClick={async () => { if (!d.name.trim() || !n(d.target)) return; await sb.from("goals").insert({ name: d.name.trim(), target_tola: n(d.target), saved_tola: n(d.saved) }); setD({ name: "", target: "", saved: "" }); setOpen(false); load(); }} className="press rounded-full bg-ink py-3 font-bold text-paper">{t.save}</button></div>
    ) : (<button onClick={() => setOpen(true)} className="press flex items-center justify-center gap-2 rounded-full bg-chip py-3 font-bold"><Icon n="plus" s={18} />{t.goalAdd}</button>)}</section>);
}
export default function VaultApp({ g24, silver, prev24, prevSilver, t }: { g24: number; silver: number; prev24: number; prevSilver: number; t: Record<string, string> }) {
  const [items, setItems] = useState<Item[]>([]); const [open, setOpen] = useState(false);
  const [d, setD] = useState({ name: "", metal: "gold", k: "22", w: "", unit: "tola", paid: "" });
  const sb = db();
  const load = async () => { const { data } = await sb.from("vault_items").select("*").order("created_at", { ascending: true }); setItems(((data ?? []) as Record<string, unknown>[]).map((r) => ({ id: String(r.id), name: String(r.name ?? ""), metal: r.metal as "gold", k: Number(r.k ?? 0), w: Number(r.w), unit: r.unit as "tola", paid: Number(r.paid ?? 0) }))); };
  useEffect(() => { (async () => { try { const old = JSON.parse(localStorage.getItem("vault") || "[]") as Item[]; if (old.length) { await sb.from("vault_items").insert(old.map((i) => ({ name: i.name, metal: i.metal, k: i.k, w: i.w, unit: i.unit, paid: i.paid || null }))); localStorage.removeItem("vault"); } } catch {} await load(); })(); // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const add = async (i: Omit<Item, "id">) => { await sb.from("vault_items").insert({ name: i.name, metal: i.metal, k: i.k, w: i.w, unit: i.unit, paid: i.paid || null }); await load(); };
  const remove = async (id: string) => { await sb.from("vault_items").delete().eq("id", id); await load(); };
  const num = (s: string) => Number(s.replace(/,/g, "")) || 0;
  const value = (i: Item) => { const tola = i.unit === "tola" ? i.w : i.w / TOLA; return i.metal === "silver" ? tola * silver : tola * (g24 * i.k) / 24; };
  const total = items.reduce((a, i) => a + value(i), 0);
  const inp = "num w-full rounded-xl border border-line bg-card px-3 py-3 font-bold outline-none focus:border-[#D4A73C]";
  const seg = (on: boolean) => `press flex-1 rounded-xl py-2.5 text-sm font-bold ${on ? "bg-ink text-paper" : "bg-chip"}`;
  return (<div className="flex flex-col gap-4"><p className="text-sm text-mute">{t.vaultIntro}</p>
    <div className="goldcard rounded-[28px] p-5"><p className="text-sm font-bold">{t.totalV}</p><p dir="ltr" className="num text-[40px] font-extrabold leading-tight">Rs {f(total)}</p>
      {(() => { const pv = items.reduce((a, i) => { const tola = i.unit === "tola" ? i.w : i.w / TOLA; return a + (i.metal === "silver" ? tola * prevSilver : (tola * (prev24 * i.k)) / 24); }, 0); const dv = total - pv; return items.length > 0 && prev24 > 0 && Math.abs(dv) >= 1 ? <p dir="ltr" className="num text-sm font-bold">{dv > 0 ? "▲" : "▼"} Rs {f(Math.abs(dv))} {t.vChange}</p> : null; })()}</div>
    {items.length === 0 && !open && <p className="rounded-2xl border border-dashed border-line p-6 text-center text-sm text-mute">{t.empty}</p>}
    {items.map((i) => { const v = value(i); const gain = i.paid ? v - i.paid : null; return (
      <div key={i.id} className="animate-up flex items-center justify-between rounded-2xl border border-line bg-card p-4">
        <div><p className="font-bold">{i.name || (i.metal === "gold" ? `${i.k}K` : t.silver)}</p><p dir="ltr" className="num text-xs text-mute">{i.metal === "gold" ? `${i.k}K · ` : ""}{i.w} {t[i.unit]}</p>
          {gain !== null && <p dir="ltr" className={`num text-xs font-bold ${gain >= 0 ? "text-emerald-600" : "text-red-500"}`}>{gain >= 0 ? "▲" : "▼"} Rs {f(Math.abs(gain))} {t.gain}</p>}</div>
        <div className="flex items-center gap-3"><div className="text-end"><p className="text-[11px] text-mute">{t.worth}</p><p dir="ltr" className="num font-extrabold">Rs {f(v)}</p></div>
          <button aria-label={t.del} onClick={() => remove(i.id)} className="press text-mute"><Icon n="trash" s={18} /></button></div></div>); })}
    {open ? (<div className="flex flex-col gap-2.5 rounded-3xl border border-line bg-card p-4">
      <input placeholder={t.name} aria-label={t.name} value={d.name} onChange={(e) => setD({ ...d, name: e.target.value })} className={inp} />
      <div className="flex gap-2"><button onClick={() => setD({ ...d, metal: "gold" })} className={seg(d.metal === "gold")}>{t.gold}</button><button onClick={() => setD({ ...d, metal: "silver" })} className={seg(d.metal === "silver")}>{t.silver}</button></div>
      {d.metal === "gold" && <div className="flex gap-2">{["24", "22", "21", "18"].map((c) => <button key={c} onClick={() => setD({ ...d, k: c })} className={seg(d.k === c)}>{c}K</button>)}</div>}
      <div className="flex gap-2"><input inputMode="decimal" dir="ltr" placeholder={t.weight} aria-label={t.weight} value={d.w} onChange={(e) => setD({ ...d, w: e.target.value })} className={inp} />
        <button onClick={() => setD({ ...d, unit: d.unit === "tola" ? "gram" : "tola" })} className="press rounded-xl bg-chip px-4 font-bold">{t[d.unit]}</button></div>
      <input inputMode="decimal" dir="ltr" placeholder={t.paid} aria-label={t.paid} value={d.paid} onChange={(e) => setD({ ...d, paid: e.target.value })} className={inp} />
      <button onClick={() => { if (!num(d.w)) return; add({ name: d.name, metal: d.metal as "gold", k: num(d.k), w: num(d.w), unit: d.unit as "tola", paid: num(d.paid) }); setD({ name: "", metal: "gold", k: "22", w: "", unit: "tola", paid: "" }); setOpen(false); }} className="press rounded-full bg-ink py-3 font-bold text-paper">{t.save}</button></div>
    ) : (<button onClick={() => setOpen(true)} className="press flex items-center justify-center gap-2 rounded-full bg-ink py-3.5 font-bold text-paper"><Icon n="plus" s={18} />{t.add}</button>)}
    <Goals g24={g24} t={t} />
    </div>);
}
