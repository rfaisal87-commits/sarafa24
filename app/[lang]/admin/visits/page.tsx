"use client";
import { useEffect, useState, use } from "react";
import AdminGuard from "@/components/admin/AdminGuard";
import { waLink } from "@/components/admin/util";
type DB = ReturnType<typeof import("@/lib/db").db>;
type V = { id: string; name: string; mobile: string; kind: string; visit_date: string; slot: string; note: string | null; status: string; created_at: string };
const SL: Record<string, string> = { morning: "Morning", afternoon: "Afternoon", evening: "Evening" };
function List({ sb }: { sb: DB }) {
  const [rows, setRows] = useState<V[]>([]); const [show, setShow] = useState("open");
  const load = async () => { const { data } = await sb.from("visits").select("*").order("visit_date", { ascending: true }).limit(300); setRows((data ?? []) as V[]); };
  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const set = async (id: string, status: string) => { await sb.from("visits").update({ status }).eq("id", id); load(); };
  const f = rows.filter((r) => (show === "open" ? ["new", "confirmed"].includes(r.status) : true));
  return (<><div className="flex gap-2">{[["open", "Open"], ["all", "All"]].map(([k, l]) => <button key={k} onClick={() => setShow(k)} className={`press rounded-full px-4 py-2 text-sm font-semibold ${show === k ? "bg-ink text-paper" : "bg-chip"}`}>{l}</button>)}</div>
    {f.length === 0 && <p className="text-center text-sm text-mute">No visit requests.</p>}
    {f.map((v) => (<div key={v.id} className="rounded-2xl border border-line bg-card p-3.5"><div className="flex items-start justify-between"><div><p className="font-bold">{v.name} <span className="text-xs font-semibold text-mute">· {v.kind}</span></p><p dir="ltr" className="text-xs text-mute">{v.mobile} · {v.visit_date} · {SL[v.slot]}</p>{v.note && <p className="mt-1 text-sm">{v.note}</p>}</div>
      <span className="rounded-full bg-sand px-3 py-1 text-xs font-bold text-gold">{v.status}</span></div>
      <div className="mt-2 flex flex-wrap gap-2"><a href={waLink(v.mobile, `Assalam o Alaikum ${v.name}, your visit to Pure Gold Jewellers on ${v.visit_date} (${SL[v.slot]}) is confirmed. See you then.`)} onClick={() => set(v.id, "confirmed")} className="press rounded-full bg-ink px-3 py-1.5 text-xs font-bold text-paper">Confirm on WhatsApp</a>
        <button onClick={() => set(v.id, "done")} className="press rounded-full bg-chip px-3 py-1.5 text-xs font-bold">Done</button><button onClick={() => set(v.id, "cancelled")} className="press rounded-full bg-chip px-3 py-1.5 text-xs font-bold text-red-600">Cancel</button></div></div>))}</>);
}
export default function Visits({ params }: { params: Promise<{ lang: string }> }) { const { lang } = use(params); return <AdminGuard lang={lang}>{(a) => <List sb={a.sb} />}</AdminGuard>; }
