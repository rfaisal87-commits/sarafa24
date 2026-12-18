"use client";
import SpotStatus from "@/components/admin/SpotStatus";
import BasisSettings from "@/components/admin/BasisSettings";
import { useEffect, useMemo, useState } from "react";
import { db } from "@/lib/db";
import AdminNav from "@/components/admin/AdminNav";
import { CARATS, CITIES, caratPrice, fmt } from "@/lib/rates";
const box = "w-full rounded-xl border border-line bg-card px-3 py-3 text-lg font-bold num";
export default function Admin() {
  const sb = useMemo(() => db(), []);
  const [email, setEmail] = useState(""); const [user, setUser] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false); const [msg, setMsg] = useState("");
  const [city, setCity] = useState<string>("Faisalabad");
  const [g24, setG24] = useState(""); const [silver, setSilver] = useState(""); const [spot, setSpot] = useState("");
  const [adj, setAdj] = useState<Record<number, string>>({ 22: "", 21: "", 18: "" });
  const [warn, setWarn] = useState(false);
  useEffect(() => {
    sb.auth.getSession().then(({ data }) => setUser(data.session?.user.email ?? null));
    const { data: s } = sb.auth.onAuthStateChange((_e, ses) => setUser(ses?.user.email ?? null));
    return () => s.subscription.unsubscribe();
  }, [sb]);
  useEffect(() => { if (user) sb.from("admins").select("email").then(({ data }) => setIsAdmin(!!data?.length)); }, [user, sb]);
  const n = (v: string) => Number(v.replace(/,/g, "")) || 0;
  async function publish(all: boolean) {
    setMsg("");
    if (!n(g24) || !n(silver)) return setMsg("Enter the 24K and silver rates first.");
    const { data: last } = await sb.from("rates").select("gold24").eq("city", city).order("published_at", { ascending: false }).limit(1);
    const old = last?.[0]?.gold24;
    if (old && Math.abs(n(g24) - old) / old > 0.05 && !warn) { setWarn(true); return setMsg(`The 24K rate changed by more than 5% (was Rs ${fmt(old)}). Check it, then press Publish again to confirm.`); }
    const row = { gold24: n(g24), silver: n(silver), adj22: n(adj[22]), adj21: n(adj[21]), adj18: n(adj[18]), spot_manual: n(spot) || null };
    const { error } = await sb.from("rates").insert((all ? [...CITIES] : [city]).map((c) => ({ ...row, city: c })));
    setWarn(false); const ok = all ? "Published to all cities." : `Published for ${city}.`; setMsg(error ? `Not published: ${error.message}` : ok);
    if (!error) { const { data: ses } = await sb.auth.getSession(); fetch("/api/notify", { method: "POST", headers: { Authorization: `Bearer ${ses.session?.access_token}`, "content-type": "application/json" }, body: JSON.stringify({ cities: all ? [...CITIES] : [city] }) }).then((r) => r.json()).then((j) => setMsg(`${ok} Alerts sent: ${j.sent ?? 0}`)).catch(() => {}); }
  }
  if (!user) return (<main className="mx-auto flex w-full flex-col gap-3 px-5 py-8 md:max-w-2xl"><h1 className="text-3xl font-extrabold">Admin</h1>
    <input className={box} type="email" placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} />
    <button className="rounded-full bg-ink px-4 py-3.5 font-bold text-white" onClick={async () => { const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: window.location.href } }); setMsg(error ? error.message : "Check your email for the sign-in link."); }}>Send sign-in link</button>
    <p className="text-sm text-mute">{msg}</p></main>);
  if (!isAdmin) return <main className="px-5 py-8"><h1 className="text-2xl font-extrabold">No access</h1><p className="text-mute">{user} is not an admin.</p></main>;
  return (<main className="mx-auto flex w-full flex-col gap-3 px-5 py-6 md:max-w-2xl"><div><p className="text-[13px] font-semibold text-mute">Admin</p><h1 className="text-3xl font-extrabold">Publish rates</h1></div><AdminNav />
    <div className="-mx-5 flex gap-2 overflow-x-auto px-5">{CITIES.map((c) => (<button key={c} onClick={() => { setCity(c); setWarn(false); }} className={`flex-none rounded-full px-4 py-2.5 text-sm font-semibold ${c === city ? "bg-ink text-white" : "bg-chip"}`}>{c}</button>))}</div>
    <SpotStatus sb={sb} />
    <BasisSettings sb={sb} />
    <section className="flex flex-col gap-2 rounded-2xl border border-line bg-card p-4"><p className="text-[13px] font-bold text-gold">Enter these</p>
      <label className="text-sm text-mute">24K per tola (Rs)<input className={box} inputMode="numeric" value={g24} onChange={(e) => { setG24(e.target.value); setWarn(false); }} /></label>
      <label className="text-sm text-mute">Silver per tola (Rs)<input className={box} inputMode="numeric" value={silver} onChange={(e) => setSilver(e.target.value)} /></label>
      <label className="text-sm text-mute">World gold, USD per ounce (backup if the live feed is down)<input className={box} inputMode="decimal" value={spot} onChange={(e) => setSpot(e.target.value)} /></label></section>
    <section className="flex flex-col gap-2 rounded-2xl border border-line bg-card p-4"><p className="text-[13px] font-bold text-gold">Calculated from 24K</p>
      {CARATS.map((k) => (<div key={k} className="flex items-center justify-between gap-3"><div><p className="font-bold">{k}K</p><p className="num text-sm text-mute">Rs {fmt(caratPrice(n(g24), k, n(adj[k])))}</p></div>
        <input className="w-32 rounded-xl border border-line bg-paper px-3 py-2 text-end num" placeholder="Adjust ±" inputMode="numeric" value={adj[k]} onChange={(e) => setAdj({ ...adj, [k]: e.target.value })} /></div>))}</section>
    <button className="rounded-full bg-ink px-4 py-3.5 font-bold text-white" onClick={() => publish(false)}>Publish rates</button>
    <button className="rounded-full bg-chip px-4 py-3 font-bold" onClick={() => publish(true)}>Publish to all cities</button>
    <p className="text-sm text-mute">{msg}</p></main>);
}
