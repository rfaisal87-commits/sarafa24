"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAdmin } from "../useAuth";
import { SignIn } from "../AuthGate";
const L: [string, string][] = [["Rates", ""], ["People", "/people"], ["Analytics", "/analytics"], ["QR codes", "/qr"]];
export default function AdminGuard({ lang, children }: { lang: string; children: (a: ReturnType<typeof useAdmin>) => React.ReactNode }) {
  const a = useAdmin(); const path = usePathname() ?? "";
  const t = { signinT: "Admin sign in", signinD: "We email you a secure link.", email: "Email", sendLink: "Send sign-in link", checkMail: "Check your email and tap the link.", privacy: "" };
  return (<main className="mx-auto flex w-full flex-col gap-4 px-5 pb-32 pt-6 md:max-w-2xl"><h1 className="text-2xl font-extrabold">Sarafa24 Admin</h1>
    <nav className="-mx-5 flex gap-2 overflow-x-auto px-5">{L.map(([n, h]) => { const href = `/${lang}/admin${h}`; const on = path === href; return <Link key={n} href={href} className={`press flex-none rounded-full px-4 py-2 text-sm font-semibold ${on ? "bg-ink text-paper" : "bg-chip"}`}>{n}</Link>; })}</nav>
    {!a.ready || a.isAdmin === null && a.user ? <div className="skel h-32" /> : !a.user ? <SignIn t={t} /> : !a.isAdmin ? <p className="rounded-2xl bg-card p-4 text-sm">{a.user.email} is not an admin.</p> : children(a)}</main>);
}
