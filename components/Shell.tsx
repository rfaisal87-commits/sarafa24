import Link from "next/link";
import Icon from "./Icon";
import ThemeToggle from "./ThemeToggle";
import { T, toL } from "@/lib/t";
export function Header({ lang, title, sub, city }: { lang: string; title?: string; sub?: string; city?: string }) {
  const l = toL(lang); const t = T[l];
  return (<header className="flex items-center justify-between px-5 pb-3 pt-6">
    <div><p className="text-[13px] font-semibold text-mute">{sub ?? t.kick}</p><h1 className="text-[28px] font-extrabold leading-tight tracking-tight">{title ?? t.brand}</h1></div>
    <div className="flex items-center gap-2"><ThemeToggle /><Link href={`/${l}/account`} aria-label={t.acct} className="press flex h-9 w-9 items-center justify-center rounded-full bg-chip"><Icon n="user" s={18} /></Link><Link href={`/${l === "ur" ? "en" : "ur"}${city ? `?city=${city}` : ""}`} className="press rounded-full bg-chip px-3.5 py-2 text-[13px] font-bold">{t.other}</Link></div></header>);
}
export const Page = ({ children }: { children: React.ReactNode }) => <main className="flex flex-col gap-4 px-5 pb-32">{children}</main>;
