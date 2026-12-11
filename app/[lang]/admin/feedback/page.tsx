"use client";
import { useEffect, useState, use } from "react";
import AdminGuard from "@/components/admin/AdminGuard";
import { waLink } from "@/components/admin/util";
type DB = ReturnType<typeof import("@/lib/db").db>;
type F = { id: string; rating: number | null; category: string; message: string | null; contact: string | null; lang: string | null; status: string; created_at: string };
function List({ sb }: { sb: DB }) {
  const [rows, setRows] = useState<F[]>([]); const [show, setShow] = useState("new"); const [url, setUrl] = useState(""); const [saved, setSaved] = useState("");
  const load = async () => { const { data } = await sb.from("feedback").select("*").order("created_at", { ascending: false }).limit(300); setRows((data ?? []) as F[]);
    const { data: s } = await sb.from("settings").select("value").eq("key", "google_review_url").maybeSingle(); setUrl(s?.value ?? ""); };
  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const set = async (id: string, status: string) => { await sb.from("feedback").update({ status }).eq("id", id); load(); };
  const saveUrl = async () => { const v = url.trim(); if (v && !/^https:\/\//.test(v)) return setSaved("Link must start with https://"); const { error } = await sb.from("settings").upsert({ key: "google_review_url", value: v }); setSaved(error ? error.message : "Saved"); };
  const rated = rows.filter((r) => r.rating); const avg = rated.length ? (rated.reduce((a, r) => a + (r.rating ?? 0), 0) / rated.length).toFixed(1) : "-";
  const f = rows.filter((r) => (show === "new" ? r.status === "new" : show === "all" ? true : r.category === show));
  return (<><div className="rounded-2xl border border-line bg-card p-3.5"><p className="text-sm font-bold">Average rating: {avg} ★ <span className="font-normal text-mute">({rated.length} ratings, {rows.length} total)</span></p></div>
    <div className="rounded-2xl border border-line bg-card p-3.5"><p className="text-sm font-bold">Google review link</p><p className="text-xs text-mute">Shown to customers who give 4 or 5 stars. Leave empty to hide.</p>
      <div className="mt-2 flex gap-2"><input dir="ltr" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://g.page/r/…" className="min-w-0 flex-1 rounded-xl border border-line bg-card px-3 py-2 text-sm" /><button onClick={saveUrl} className="press rounded-full bg-ink px-4 py-2 text-sm font-bold text-paper">Save</button></div>{saved && <p className="mt-1 text-xs font-semibold text-gold">{saved}</p>}</div>
    <div className="flex flex-wrap gap-2">{[["new", "New"], ["all", "All"], ["bug", "Bugs"], ["rate", "Rate issues"], ["complaint", "Complaints"]].map(([k, l]) => <button key={k} onClick={() => setShow(k)} className={`press rounded-full px-4 py-2 text-sm font-semibold ${show === k ? "bg-ink text-paper" : "bg-chip"}`}>{l}</button>)}</div>
    {f.length === 0 && <p className="text-center text-sm text-mute">No feedback here.</p>}
    {f.map((r) => (<div key={r.id} className="rounded-2xl border border-line bg-card p-3.5"><div className="flex items-start justify-between"><div><p className="font-bold text-gold">{r.rating ? "★".repeat(r.rating) : "No rating"} <span className="text-xs font-semibold text-mute">· {r.category} · {r.lang}</span></p>{r.message && <p className="mt-1 text-sm">{r.message}</p>}<p dir="ltr" className="mt-1 text-xs text-mute">{new Date(r.created_at).toLocaleString("en-PK")}{r.contact ? ` · ${r.contact}` : ""}</p></div><span className="rounded-full bg-sand px-3 py-1 text-xs font-bold text-gold">{r.status}</span></div>
      <div className="mt-2 flex flex-wrap gap-2">{r.contact && <a href={waLink(r.contact, "Assalam o Alaikum, thank you for your feedback on Sarafa24. ")} onClick={() => set(r.id, "seen")} className="press rounded-full bg-ink px-3 py-1.5 text-xs font-bold text-paper">Reply on WhatsApp</a>}
        <button onClick={() => set(r.id, "seen")} className="press rounded-full bg-chip px-3 py-1.5 text-xs font-bold">Seen</button><button onClick={() => set(r.id, "done")} className="press rounded-full bg-chip px-3 py-1.5 text-xs font-bold">Done</button></div></div>))}</>);
}
export default function Feedback({ params }: { params: Promise<{ lang: string }> }) { const { lang } = use(params); return <AdminGuard lang={lang}>{(a) => <List sb={a.sb} />}</AdminGuard>; }
