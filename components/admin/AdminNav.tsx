"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
export default function AdminNav() {
  const path = usePathname() ?? ""; const lang = path.split("/")[1] === "ur" ? "ur" : "en";
  return (<nav className="-mx-5 flex gap-2 overflow-x-auto px-5">{[["Rates", ""], ["People", "/people"], ["Analytics", "/analytics"], ["QR codes", "/qr"]].map(([n, h]) => { const href = `/${lang}/admin${h}`; return <Link key={n} href={href} className={`press flex-none rounded-full px-4 py-2 text-sm font-semibold ${path === href ? "bg-ink text-paper" : "bg-chip"}`}>{n}</Link>; })}</nav>);
}
