"use client";
import { useEffect, useState, use } from "react";
import AdminGuard from "@/components/admin/AdminGuard";
import { waLink } from "@/components/admin/util";
type DB = ReturnType<typeof import("@/lib/db").db>;
type K = { id: string; user_id: string; city: string; carat: number; tola: number | null; rate_per_tola: number; code: string; status: string; expires_at: string };
const f = (n: number) => Math.round(n).toLocaleString("en-PK");
function View({ sb }: { sb: DB }) {
  const [on, setOn] = useState(false); const [rows, setRows] = useState<K[]>([]); const [who, setWho] = useState<Record<string, { name: string; mobile: string }>>({});
  const load = async () => {
    const { data: s } = await sb.from("settings").select("value").eq("key", "rate_lock_enabled").maybeSingle(); setOn(s?.value === "true");
    const { data } = await sb.from("rate_locks").select("*").order("created_at", { ascending: false }).limit(200); const ks = (data ?? []) as K[]; setRows(ks);
    const ids = [...new Set(ks.map((k) => k.user_id))]; if (ids.length) { const { data: p } = await sb.from("profiles").select("id,name,mobile").in("id", ids); setWho(Object.fromEntries((p ?? []).map((x: { id: string; name: string; mobile: string }) => [x.id, x]))); }
  };
  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const toggle = async () => { await sb.from("settings").upsert({ key: "rate_lock_enabled", value: on ? "false" : "true" }); load(); };
  const used = async (id: string) => { await sb.from("rate_locks").update({ status: "used" }).eq("id", id); load(); };
  return (<><div className="flex items-center justify-between rounded-2xl border border-line bg-card p-4"><div><p className="font-bold">Rate lock for customers</p><p className="text-xs text-mute">{on ? "ON: customers can lock today's rate for 24 hours." : "OFF: customers do not see the feature."}</p></div>
    <button onClick={toggle} className={`press rounded-full px-5 py-2.5 text-sm font-bold ${on ? "bg-red-600 text-white" : "bg-ink text-paper"}`}>{on ? "Turn off" : "Turn on"}</button></div>
    <p className="text-xs text-mute">Customers can hold up to 3 locks. The rate and code are set by the server, not by the customer. Decide your own terms (advance, minimum weight) before you turn it on.</p>
    {rows.map((k) => { const live = k.status === "active" && new Date(k.expires_at) > new Date(); const w = who[k.user_id]; return (
      <div key={k.id} className="rounded-2xl border border-line bg-card p-3.5"><div className="flex items-start justify-between"><div><p dir="ltr" className="num text-xl font-extrabold tracking-wider">{k.code}</p><p className="text-sm font-bold">{w?.name ?? "Customer"} <span dir="ltr" className="text-xs font-semibold text-mute">{w?.mobile}</span></p>
        <p dir="ltr" className="num text-xs text-mute">{k.carat}K · {k.city} · Rs {f(k.rate_per_tola)}/tola{k.tola ? ` · ${k.tola} tola` : ""}</p><p className="text-xs text-mute">Valid until {new Date(k.expires_at).toLocaleString("en-PK", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Karachi" })}</p></div>
        <span className={`rounded-full px-3 py-1 text-xs font-bold ${live ? "bg-emerald-100 text-emerald-800" : "bg-chip text-mute"}`}>{live ? "active" : k.status === "active" ? "expired" : k.status}</span></div>
        {live && <div className="mt-2 flex gap-2"><button onClick={() => used(k.id)} className="press rounded-full bg-ink px-3 py-1.5 text-xs font-bold text-paper">Mark used</button>{w && <a href={waLink(w.mobile, `Assalam o Alaikum ${w.name}, your locked rate ${k.code} is valid until tomorrow. See you at the shop.`)} className="press rounded-full bg-chip px-3 py-1.5 text-xs font-bold">WhatsApp</a>}</div>}</div>); })}</>);
}
export default function Locks({ params }: { params: Promise<{ lang: string }> }) { const { lang } = use(params); return <AdminGuard lang={lang}>{(a) => <View sb={a.sb} />}</AdminGuard>; }
