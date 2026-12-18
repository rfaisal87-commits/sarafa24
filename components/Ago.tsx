"use client";
import { useEffect, useState } from "react";
// "Updated 5 minutes ago", refreshed every 30 s. After `staleHours` it turns into a visible warning.
export default function Ago({ at, lang, label, stale, staleHours = 8, align = "end" }: { at: string; lang: string; label: string; stale: string; staleHours?: number; align?: "end" | "center" }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => { setNow(Date.now()); const id = setInterval(() => setNow(Date.now()), 30_000); return () => clearInterval(id); }, []);
  if (now === null) return <span className="opacity-0">{label}</span>;
  const s = Math.max(0, Math.round((now - new Date(at).getTime()) / 1000));
  const rtf = new Intl.RelativeTimeFormat(lang === "ur" ? "ur" : "en", { numeric: "auto" });
  const txt = s < 60 ? rtf.format(0, "second") : s < 3600 ? rtf.format(-Math.floor(s / 60), "minute") : s < 86400 ? rtf.format(-Math.floor(s / 3600), "hour") : rtf.format(-Math.floor(s / 86400), "day");
  const old = s > staleHours * 3600;
  return (<span className={`flex flex-col gap-0.5 ${align === "center" ? "items-center" : "items-end"}`}><span>{label} <bdi>{txt}</bdi></span>{old && <span className="rounded-full bg-black/15 px-2 py-0.5 text-[11px] font-bold">{stale}</span>}</span>);
}
