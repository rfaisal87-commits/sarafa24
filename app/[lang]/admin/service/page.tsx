"use client";
import { useEffect, useState, use } from "react";
import AdminGuard from "@/components/admin/AdminGuard";
import { waLink } from "@/components/admin/util";
type DB = ReturnType<typeof import("@/lib/db").db>;
type P = { id: string; user_id: string; item: string; purchased_at: string; service_due: string; reminded_at: string | null };
function View({ sb }: { sb: DB }) {
  const [rows, setRows] = useState<P[]>([]); const [who, setWho] = useState<Record<string, { name: string; mobile: string }>>({});
  const load = async () => {
    const until = new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10);
    const { data } = await sb.from("purchases").select("id,user_id,item,purchased_at,service_due,reminded_at").not("service_due", "is", null).lte("service_due", until).order("service_due").limit(300); const ps = (data ?? []) as P[]; setRows(ps);
    const ids = [...new Set(ps.map((k) => k.user_id))]; if (ids.length) { const { data: p } = await sb.from("profiles").select("id,name,mobile").in("id", ids); setWho(Object.fromEntries((p ?? []).map((x: { id: string; name: string; mobile: string }) => [x.id, x]))); }
  };
  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const next = async (r: P) => { const d = new Date(); d.setMonth(d.getMonth() + 6); await sb.from("purchases").update({ service_due: d.toISOString().slice(0, 10), reminded_at: new Date().toISOString() }).eq("id", r.id); load(); };
  const today = new Date().toISOString().slice(0, 10);
  return (<><p className="text-sm text-mute">Customers whose jewellery is due for a check or cleaning (now or within 30 days). Message them on WhatsApp, then tap &quot;Done&quot; to move the next service 6 months ahead.</p>
    {rows.length === 0 && <p className="text-center text-sm text-mute">No services due.</p>}
    {rows.map((r) => { const w = who[r.user_id]; const late = r.service_due <= today; return (
      <div key={r.id} className="rounded-2xl border border-line bg-card p-3.5"><div className="flex items-start justify-between"><div><p className="font-bold">{w?.name ?? "Customer"} <span dir="ltr" className="text-xs font-semibold text-mute">{w?.mobile}</span></p><p className="text-sm">{r.item} · bought {r.purchased_at}</p>{r.reminded_at && <p className="text-xs text-mute">Last reminded {r.reminded_at.slice(0, 10)}</p>}</div>
        <span className={`rounded-full px-3 py-1 text-xs font-bold ${late ? "bg-amber-100 text-amber-900" : "bg-chip"}`}>due {r.service_due}</span></div>
        <div className="mt-2 flex gap-2">{w && <a href={waLink(w.mobile, `Assalam o Alaikum ${w.name}, it is time for a free check and cleaning of your ${r.item} from Pure Gold Jewellers. Reply to book a time or open Sarafa24 > My Purchases.`)} className="press rounded-full bg-ink px-3 py-1.5 text-xs font-bold text-paper">Remind on WhatsApp</a>}<button onClick={() => next(r)} className="press rounded-full bg-chip px-3 py-1.5 text-xs font-bold">Done (+6 months)</button></div></div>); })}</>);
}
export default function Service({ params }: { params: Promise<{ lang: string }> }) { const { lang } = use(params); return <AdminGuard lang={lang}>{(a) => <View sb={a.sb} />}</AdminGuard>; }
