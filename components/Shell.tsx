import Link from "next/link";
import Icon from "./Icon";
import ThemeToggle from "./ThemeToggle";
import { T, toL } from "@/lib/t";
export const Mark = () => (<svg width="32" height="32" viewBox="0 0 512 512" aria-hidden className="flex-none"><defs><linearGradient id="mk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F3D98B" /><stop offset=".5" stopColor="#D4A73C" /><stop offset="1" stopColor="#A87B1E" /></linearGradient></defs><rect width="512" height="512" rx="112" fill="url(#mk)" /><path d="M150 214h212l54 140H96z" fill="#2A1D04" /><path d="M150 214h212l-26 62H176z" fill="#FBEFC8" /><path d="M256 96l14 40 40 14-40 14-14 40-14-40-40-14 40-14z" fill="#FFF8E1" /></svg>);
export function Header({ lang, title, sub, city, wide }: { lang: string; title?: string; sub?: string; city?: string; wide?: boolean }) {
  const l = toL(lang); const t = T[l];
  return (<header className={`mx-auto flex w-full items-center justify-between px-5 pb-3 pt-6 ${wide ? "md:max-w-4xl" : "md:max-w-2xl"}`}>
    <div className="min-w-0"><p className="text-[13px] font-semibold text-mute">{sub ?? t.kick}</p>{title ? <h1 className="text-[26px] font-bold leading-tight tracking-tight">{title}</h1> : <h1 className="flex items-center gap-2 text-[28px] font-bold leading-tight tracking-tight"><Mark />{t.brand}</h1>}</div>
    <div className="flex flex-none items-center gap-2"><ThemeToggle /><Link href={`/${l}/account`} aria-label={t.acct} className="press flex h-9 w-9 items-center justify-center rounded-full bg-chip"><Icon n="user" s={18} /></Link><Link href={`/${l === "ur" ? "en" : "ur"}${city ? `?city=${city}` : ""}`} hrefLang={l === "ur" ? "en" : "ur"} lang={l === "ur" ? "en" : "ur"} className="press rounded-full bg-chip px-3.5 py-2 text-[13px] font-bold">{t.other}</Link></div></header>);
}
export const Page = ({ children, wide }: { children: React.ReactNode; wide?: boolean }) => <main className={`mx-auto flex w-full flex-col gap-4 px-5 pb-32 md:pb-16 ${wide ? "md:grid md:max-w-4xl md:grid-cols-2 md:items-start md:gap-5" : "md:max-w-2xl"}`}>{children}</main>;
