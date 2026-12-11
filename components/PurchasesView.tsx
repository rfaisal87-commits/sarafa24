"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { db } from "@/lib/db";
const f = (n: number) => Math.round(n).toLocaleString("en-PK");
type P = { id: string; item: string; metal: string; carat: number | null; weight_g: number | null; price: number | null; bill_no: string | null; purchased_at: string; service_due: string | null };
export default function PurchasesView({ t, lang }: { t: Record<string, string>; lang: string }) {
  const sb = db(); const [rows, setRows] = useState<P[] | null>(null);
  useEffect(() => { sb.from("purchases").select("*").order("purchased_at", { ascending: false }).then(({ data }) => setRows((data ?? []) as P[])); }, [sb]);
  if (!rows) return <div className="skel h-32" />;
  const today = new Date().toISOString().slice(0, 10);
  return (<div className="flex flex-col gap-3"><p className="text-sm text-mute">{t.purchasesD}</p>
    {rows.length === 0 && <p className="rounded-2xl border border-dashed border-line p-6 text-center text-sm text-mute">{t.noPurch}</p>}
    {rows.map((r) => { const due = r.service_due && r.service_due <= today; return (
      <div key={r.id} className="animate-up rounded-2xl border border-line bg-card p-4">
        <div className="flex items-start justify-between gap-3"><div><p className="font-extrabold">{r.item}</p><p dir="ltr" className="num text-xs text-mute">{r.metal === "gold" && r.carat ? `${r.carat}K · ` : ""}{r.weight_g ? `${r.weight_g} g · ` : ""}{r.purchased_at}{r.bill_no ? ` · ${t.billNo} ${r.bill_no}` : ""}</p></div>
          {r.price ? <p dir="ltr" className="num font-extrabold">Rs {f(r.price)}</p> : null}</div>
        {r.service_due && (<div className={`mt-3 flex items-center justify-between rounded-xl px-3 py-2 text-sm ${due ? "bg-amber-100 text-amber-900" : "bg-chip"}`}>
          <span className="font-semibold">{due ? t.svcDue : t.svcOk}: <bdi dir="ltr">{r.service_due}</bdi></span>
          {due && <Link href={`/${lang}/visit?kind=service`} className="press rounded-full bg-ink px-3 py-1.5 text-xs font-bold text-paper">{t.bookSvc}</Link>}</div>)}</div>); })}</div>);
}
