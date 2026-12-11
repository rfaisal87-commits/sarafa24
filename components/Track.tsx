"use client";
import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { db } from "@/lib/db";
function T({ lang }: { lang: string }) {
  const path = usePathname(); const sp = useSearchParams(); const s = sp.get("src");
  useEffect(() => {
    try {
      if (s) localStorage.setItem("src", s.slice(0, 40)); const rf = sp.get("ref"); if (rf) localStorage.setItem("ref", rf.slice(0, 12));
      if (path?.includes("/admin")) return;
      const k = `v:${path}`; if (sessionStorage.getItem(k)) return; sessionStorage.setItem(k, "1");
      db().from("events").insert({ name: "view", path, src: s ?? localStorage.getItem("src"), lang }).then(() => {});
    } catch {}
  }, [path, s, lang]);
  return null;
}
export default function Track({ lang }: { lang: string }) { return <Suspense fallback={null}><T lang={lang} /></Suspense>; }
