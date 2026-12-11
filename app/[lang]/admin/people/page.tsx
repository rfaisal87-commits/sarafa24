"use client";
import { useEffect, useState, use } from "react";
import AdminGuard from "@/components/admin/AdminGuard";
import type { Profile } from "@/components/useAuth";
function List({ sb }: { sb: ReturnType<typeof import("@/lib/db").db> }) {
  const [rows, setRows] = useState<Profile[]>([]); const [q, setQ] = useState("");
  useEffect(() => { sb.from("profiles").select("*").order("created_at", { ascending: false }).limit(1000).then(({ data }) => setRows((data ?? []) as Profile[])); }, [sb]);
  const f = rows.filter((r) => `${r.name} ${r.mobile} ${r.city} ${r.email} ${r.source}`.toLowerCase().includes(q.toLowerCase()));
  const wa = (m: string | null) => { const d = (m ?? "").replace(/\D/g, ""); return d.startsWith("0") ? `92${d.slice(1)}` : d; };
  const csv = () => { const h = "name,mobile,email,city,whatsapp_ok,source,joined"; const b = f.map((r) => [r.name, r.mobile, r.email, r.city, r.wa_consent ? "yes" : "no", r.source ?? "", r.created_at.slice(0, 10)].map((x) => `"${String(x ?? "").replace(/"/g, '""')}"`).join(",")); const u = URL.createObjectURL(new Blob([[h, ...b].join("\n")], { type: "text/csv" })); const a = document.createElement("a"); a.href = u; a.download = "sarafa24-people.csv"; a.click(); };
  return (<><div className="grid grid-cols-3 gap-2.5 text-center">{[["People", rows.length], ["WhatsApp OK", rows.filter((r) => r.wa_consent).length], ["Today", rows.filter((r) => r.created_at.slice(0, 10) === new Date().toISOString().slice(0, 10)).length]].map(([a, b]) => <div key={a as string} className="rounded-2xl border border-line bg-card p-3"><p className="text-xs text-mute">{a}</p><p className="text-xl font-extrabold">{b}</p></div>)}</div>
    <div className="flex gap-2"><input placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} className="w-full rounded-xl border border-line bg-card px-3 py-2.5" /><button onClick={csv} className="press rounded-xl bg-ink px-4 text-sm font-bold text-paper">CSV</button></div>
    {f.map((r) => (<div key={r.id} className="flex items-center justify-between rounded-2xl border border-line bg-card p-3"><div><p className="font-bold">{r.name}</p><p dir="ltr" className="text-xs text-mute">{r.mobile} · {r.city}{r.source ? ` · ${r.source}` : ""}</p><p className="text-[11px] text-mute">{r.wa_consent ? "WhatsApp offers: yes" : "WhatsApp offers: no"} · {r.created_at.slice(0, 10)}</p></div>
      <a href={`https://wa.me/${wa(r.mobile)}`} className="press rounded-full bg-chip px-3 py-2 text-xs font-bold">WhatsApp</a></div>))}
    <p className="text-center text-xs text-mute">Import the CSV into your CRM at puregoldpk.com/crm. Message only people who ticked WhatsApp OK.</p></>);
}
export default function People({ params }: { params: Promise<{ lang: string }> }) { const { lang } = use(params); return <AdminGuard lang={lang}>{(a) => <List sb={a.sb} />}</AdminGuard>; }
