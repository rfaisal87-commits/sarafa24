"use client";
import { useEffect, useState, use } from "react";
import AdminGuard from "@/components/admin/AdminGuard";
import Spark from "@/components/Spark";
type E = { path: string | null; src: string | null; created_at: string };
function View({ sb }: { sb: ReturnType<typeof import("@/lib/db").db> }) {
  const [ev, setEv] = useState<E[]>([]); const [days, setDays] = useState(14); const [signups, setSignups] = useState<Record<string, number>>({});
  useEffect(() => { (async () => { const since = new Date(Date.now() - days * 864e5).toISOString(); let all: E[] = []; for (let i = 0; i < 10; i++) { const { data } = await sb.from("events").select("path,src,created_at").gte("created_at", since).order("created_at", { ascending: true }).range(i * 1000, i * 1000 + 999); all = all.concat((data ?? []) as E[]); if ((data?.length ?? 0) < 1000) break; }
    setEv(all); const { data: p } = await sb.from("profiles").select("source").gte("created_at", since).limit(1000); const m: Record<string, number> = {}; (p ?? []).forEach((r: { source: string | null }) => { const k = r.source || "direct"; m[k] = (m[k] ?? 0) + 1; }); setSignups(m); })(); }, [sb, days]);
  const byDay: Record<string, number> = {}; for (let i = days - 1; i >= 0; i--) byDay[new Date(Date.now() - i * 864e5).toISOString().slice(0, 10)] = 0; ev.forEach((e) => { const k = e.created_at.slice(0, 10); if (k in byDay) byDay[k]++; });
  const top = (key: "path" | "src") => { const m: Record<string, number> = {}; ev.forEach((e) => { const k = (e[key] ?? (key === "src" ? "direct" : "?")) as string; m[k] = (m[k] ?? 0) + 1; }); return Object.entries(m).sort((a, b) => b[1] - a[1]).slice(0, 8); };
  const list = (title: string, rows: [string, number][]) => (<section className="rounded-2xl border border-line bg-card p-4"><h2 className="mb-2 text-sm font-bold text-mute">{title}</h2>{rows.length === 0 ? <p className="text-sm text-mute">No data yet</p> : rows.map(([k, v]) => <div key={k} className="flex justify-between py-1 text-sm"><span dir="ltr" className="truncate">{k}</span><b>{v}</b></div>)}</section>);
  return (<><div className="flex gap-2">{[7, 14, 30].map((d) => <button key={d} onClick={() => setDays(d)} className={`press rounded-full px-4 py-2 text-sm font-semibold ${d === days ? "bg-ink text-paper" : "bg-chip"}`}>{d} days</button>)}</div>
    <section className="rounded-3xl border border-line bg-card p-5"><p className="text-sm text-mute">Page views</p><p className="text-3xl font-extrabold">{ev.length}</p><div className="mt-3 text-gold"><Spark data={Object.values(byDay)} h={110} big stroke="currentColor" /></div></section>
    {list("Top pages", top("path"))}{list("Where visitors came from (QR / link source)", top("src"))}{list("New sign-ups by source", Object.entries(signups).sort((a, b) => b[1] - a[1]))}
    <p className="text-center text-xs text-mute">Counts one view per page per visit. Use QR codes with a source label to see which poster or card brings people.</p></>);
}
export default function Analytics({ params }: { params: Promise<{ lang: string }> }) { const { lang } = use(params); return <AdminGuard lang={lang}>{(a) => <View sb={a.sb} />}</AdminGuard>; }
