"use client";
import { useEffect, useState, use } from "react";
import AdminGuard from "@/components/admin/AdminGuard";
import type { Profile } from "@/components/useAuth";
import { waNum } from "@/components/admin/util";
type DB = ReturnType<typeof import("@/lib/db").db>;
const inp = "w-full rounded-xl border border-line bg-card px-3 py-2.5 text-sm font-semibold";
function AddPurchase({ sb, p, onDone }: { sb: DB; p: Profile; onDone: () => void }) {
  const [d, setD] = useState({ item: "", metal: "gold", carat: "22", weight: "", price: "", bill: "", date: new Date().toISOString().slice(0, 10), months: "6" }); const [msg, setMsg] = useState("");
  const n = (s: string) => Number(s.replace(/,/g, "")) || null;
  async function save() {
    if (!d.item.trim()) return setMsg("Enter the item name.");
    const due = new Date(d.date); due.setMonth(due.getMonth() + (Number(d.months) || 6));
    const { error } = await sb.from("purchases").insert({ user_id: p.id, item: d.item.trim(), metal: d.metal, carat: d.metal === "gold" ? n(d.carat) : null, weight_g: n(d.weight), price: n(d.price), bill_no: d.bill.trim() || null, purchased_at: d.date, service_due: Number(d.months) === 0 ? null : due.toISOString().slice(0, 10) });
    if (error) return setMsg(error.message); setMsg("Saved."); setD({ ...d, item: "", weight: "", price: "", bill: "" }); onDone();
  }
  return (<div className="mt-3 flex flex-col gap-2 rounded-2xl bg-chip p-3"><input className={inp} placeholder="Item (e.g. Gold ring)" value={d.item} onChange={(e) => setD({ ...d, item: e.target.value })} />
    <div className="grid grid-cols-2 gap-2"><select className={inp} value={d.metal} onChange={(e) => setD({ ...d, metal: e.target.value })}>{["gold", "silver", "diamond", "other"].map((m) => <option key={m}>{m}</option>)}</select><input className={inp} placeholder="Carat" value={d.carat} onChange={(e) => setD({ ...d, carat: e.target.value })} />
      <input className={inp} placeholder="Weight (g)" value={d.weight} onChange={(e) => setD({ ...d, weight: e.target.value })} /><input className={inp} placeholder="Price (Rs)" value={d.price} onChange={(e) => setD({ ...d, price: e.target.value })} />
      <input className={inp} placeholder="Bill no." value={d.bill} onChange={(e) => setD({ ...d, bill: e.target.value })} /><input type="date" className={inp} value={d.date} onChange={(e) => setD({ ...d, date: e.target.value })} /></div>
    <label className="text-xs font-semibold text-mute">Service reminder after (months, 0 = none)<input className={`${inp} mt-1`} value={d.months} onChange={(e) => setD({ ...d, months: e.target.value })} /></label>
    <button onClick={save} className="press rounded-full bg-ink py-2.5 text-sm font-bold text-paper">Save purchase</button>{msg && <p className="text-xs font-semibold text-gold">{msg}</p>}</div>);
}
function List({ sb }: { sb: DB }) {
  const [rows, setRows] = useState<Profile[]>([]); const [q, setQ] = useState(""); const [open, setOpen] = useState<string | null>(null);
  useEffect(() => { sb.from("profiles").select("*").order("created_at", { ascending: false }).limit(1000).then(({ data }) => setRows((data ?? []) as Profile[])); }, [sb]);
  const f = rows.filter((r) => `${r.name} ${r.mobile} ${r.city} ${r.email} ${r.source} ${r.ref_code}`.toLowerCase().includes(q.toLowerCase()));
  const refs = (code: string | null) => rows.filter((r) => code && r.referred_by === code).length;
  const csv = () => { const h = "name,mobile,email,city,whatsapp_ok,source,referred_by,joined"; const b = f.map((r) => [r.name, r.mobile, r.email, r.city, r.wa_consent ? "yes" : "no", r.source ?? "", r.referred_by ?? "", r.created_at.slice(0, 10)].map((x) => `"${String(x ?? "").replace(/"/g, '""')}"`).join(",")); const u = URL.createObjectURL(new Blob([[h, ...b].join("\n")], { type: "text/csv" })); const a = document.createElement("a"); a.href = u; a.download = "sarafa24-people.csv"; a.click(); };
  return (<><div className="grid grid-cols-3 gap-2.5 text-center">{[["People", rows.length], ["WhatsApp OK", rows.filter((r) => r.wa_consent).length], ["Today", rows.filter((r) => r.created_at.slice(0, 10) === new Date().toISOString().slice(0, 10)).length]].map(([a, b]) => <div key={a as string} className="rounded-2xl border border-line bg-card p-3"><p className="text-xs text-mute">{a}</p><p className="text-xl font-extrabold">{b}</p></div>)}</div>
    <div className="flex gap-2"><input placeholder="Search" aria-label="Search" value={q} onChange={(e) => setQ(e.target.value)} className="w-full rounded-xl border border-line bg-card px-3 py-2.5" /><button onClick={csv} className="press rounded-xl bg-ink px-4 text-sm font-bold text-paper">CSV</button></div>
    {f.map((r) => (<div key={r.id} className="rounded-2xl border border-line bg-card p-3"><div className="flex items-center justify-between"><div><p className="font-bold">{r.name}</p><p dir="ltr" className="text-xs text-mute">{r.mobile} · {r.city}{r.source ? ` · ${r.source}` : ""}</p>
      <p className="text-[11px] text-mute">{r.wa_consent ? "WhatsApp offers: yes" : "WhatsApp offers: no"} · {r.created_at.slice(0, 10)} · code {r.ref_code}{r.referred_by ? ` · referred by ${r.referred_by}` : ""}{refs(r.ref_code) ? ` · brought ${refs(r.ref_code)}` : ""}</p></div>
      <div className="flex flex-col gap-1.5"><a href={`https://wa.me/${waNum(r.mobile)}`} className="press rounded-full bg-chip px-3 py-1.5 text-center text-xs font-bold">WhatsApp</a><button onClick={() => setOpen(open === r.id ? null : r.id)} className="press rounded-full bg-ink px-3 py-1.5 text-xs font-bold text-paper">+ Purchase</button></div></div>
      {open === r.id && <AddPurchase sb={sb} p={r} onDone={() => {}} />}</div>))}
    <p className="text-center text-xs text-mute">Import the CSV into your CRM at puregoldpk.com/crm. Message only people who ticked WhatsApp OK.</p></>);
}
export default function People({ params }: { params: Promise<{ lang: string }> }) { const { lang } = use(params); return <AdminGuard lang={lang}>{(a) => <List sb={a.sb} />}</AdminGuard>; }
