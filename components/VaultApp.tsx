"use client";
import { useEffect, useState } from "react";
import Icon from "./Icon";
import { db } from "@/lib/db";
const f = (n: number) => Math.round(n).toLocaleString("en-PK");
const TOLA = 11.664;
type Item = { id: string; name: string; metal: "gold" | "silver"; k: number; w: number; unit: "tola" | "gram"; paid: number };
export default function VaultApp({ g24, silver, t }: { g24: number; silver: number; t: Record<string, string> }) {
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
    <div className="goldcard rounded-[28px] p-5"><p className="text-sm font-bold">{t.totalV}</p><p dir="ltr" className="num text-[40px] font-extrabold leading-tight">Rs {f(total)}</p></div>
    {items.length === 0 && !open && <p className="rounded-2xl border border-dashed border-line p-6 text-center text-sm text-mute">{t.empty}</p>}
    {items.map((i) => { const v = value(i); const gain = i.paid ? v - i.paid : null; return (
      <div key={i.id} className="animate-up flex items-center justify-between rounded-2xl border border-line bg-card p-4">
        <div><p className="font-bold">{i.name || (i.metal === "gold" ? `${i.k}K` : t.silver)}</p><p dir="ltr" className="num text-xs text-mute">{i.metal === "gold" ? `${i.k}K · ` : ""}{i.w} {t[i.unit]}</p>
          {gain !== null && <p dir="ltr" className={`num text-xs font-bold ${gain >= 0 ? "text-emerald-600" : "text-red-500"}`}>{gain >= 0 ? "▲" : "▼"} Rs {f(Math.abs(gain))} {t.gain}</p>}</div>
        <div className="flex items-center gap-3"><div className="text-end"><p className="text-[11px] text-mute">{t.worth}</p><p dir="ltr" className="num font-extrabold">Rs {f(v)}</p></div>
          <button aria-label={t.del} onClick={() => remove(i.id)} className="press text-mute"><Icon n="trash" s={18} /></button></div></div>); })}
    {open ? (<div className="flex flex-col gap-2.5 rounded-3xl border border-line bg-card p-4">
      <input placeholder={t.name} value={d.name} onChange={(e) => setD({ ...d, name: e.target.value })} className={inp} />
      <div className="flex gap-2"><button onClick={() => setD({ ...d, metal: "gold" })} className={seg(d.metal === "gold")}>{t.gold}</button><button onClick={() => setD({ ...d, metal: "silver" })} className={seg(d.metal === "silver")}>{t.silver}</button></div>
      {d.metal === "gold" && <div className="flex gap-2">{["24", "22", "21", "18"].map((c) => <button key={c} onClick={() => setD({ ...d, k: c })} className={seg(d.k === c)}>{c}K</button>)}</div>}
      <div className="flex gap-2"><input inputMode="decimal" dir="ltr" placeholder={t.weight} value={d.w} onChange={(e) => setD({ ...d, w: e.target.value })} className={inp} />
        <button onClick={() => setD({ ...d, unit: d.unit === "tola" ? "gram" : "tola" })} className="press rounded-xl bg-chip px-4 font-bold">{t[d.unit]}</button></div>
      <input inputMode="decimal" dir="ltr" placeholder={t.paid} value={d.paid} onChange={(e) => setD({ ...d, paid: e.target.value })} className={inp} />
      <button onClick={() => { if (!num(d.w)) return; add({ name: d.name, metal: d.metal as "gold", k: num(d.k), w: num(d.w), unit: d.unit as "tola", paid: num(d.paid) }); setD({ name: "", metal: "gold", k: "22", w: "", unit: "tola", paid: "" }); setOpen(false); }} className="press rounded-full bg-ink py-3 font-bold text-paper">{t.save}</button></div>
    ) : (<button onClick={() => setOpen(true)} className="press flex items-center justify-center gap-2 rounded-full bg-ink py-3.5 font-bold text-paper"><Icon n="plus" s={18} />{t.add}</button>)}
    </div>);
}
