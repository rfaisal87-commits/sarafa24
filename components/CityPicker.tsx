"use client";
import { useState } from "react";
import Link from "next/link";
import Icon from "./Icon";
export default function CityPicker({ current, items, label, className = "" }: { current: string; items: { name: string; href: string; on: boolean }[]; label: string; className?: string }) {
  const [open, setOpen] = useState(false);
  return (<div className={className}>
    <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label={label} className="press flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-bold text-paper"><Icon n="pin" s={16} />{current}<Icon n="down" s={16} className={`transition-transform ${open ? "rotate-180" : ""}`} /></button>
    {open && <div className="animate-up mt-2 grid grid-cols-2 gap-2 rounded-3xl border border-line bg-card p-3 md:grid-cols-3">{items.map((c) => <Link key={c.name} href={c.href} scroll={false} onClick={() => setOpen(false)} className={`press rounded-2xl py-3 text-center text-sm font-bold ${c.on ? "bg-sand text-gold" : "bg-chip"}`}>{c.name}</Link>)}</div>}</div>);
}
