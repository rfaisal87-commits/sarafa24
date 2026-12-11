"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import Icon from "./Icon";
import { Suspense } from "react";
const TABS = [["rates", ""], ["trends", "/trends"], ["vault", "/vault"], ["learn", "/learn"], ["showroom", "/showroom"]] as const;
function Bar({ lang, labels }: { lang: string; labels: Record<string, string> }) {
  const path = usePathname() ?? ""; const sp = useSearchParams(); const city = sp.get("city");
  const rest = path.replace(new RegExp(`^/${lang}`), "") || "";
  return (
    <nav className="glass fixed inset-x-0 bottom-0 z-40 mx-auto max-w-md border-t border-line pb-[env(safe-area-inset-bottom)]">
      <ul className="grid grid-cols-5">
        {TABS.map(([k, href]) => { const on = href === "" ? rest === "" : rest.startsWith(href); return (
          <li key={k}><Link href={`/${lang}${href}${city && (k === "rates" || k === "trends" || k === "vault") ? `?city=${city}` : ""}`} aria-current={on ? "page" : undefined}
            className={`press flex flex-col items-center gap-0.5 py-2.5 text-[11px] font-semibold ${on ? "text-gold" : "text-mute"}`}>
            <span className={`flex h-7 w-12 items-center justify-center rounded-full transition-colors ${on ? "bg-sand" : ""}`}><Icon n={k} s={21} w={on ? 2.2 : 1.8} /></span>{labels[k]}</Link></li>); })}
      </ul>
    </nav>);
}
export default function TabBar(p: { lang: string; labels: Record<string, string> }) { return <Suspense fallback={null}><Bar {...p} /></Suspense>; }
