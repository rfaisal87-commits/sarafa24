import Link from "next/link";
import Icon from "./Icon";
import ThemeToggle from "./ThemeToggle";
import { T, toL } from "@/lib/t";
// TolaX wordmark: Cinzel, deep emerald "Tola" and champagne-gold "X".
export const Wordmark = ({ size = 28 }: { size?: number }) => (<span dir="ltr" aria-label="TolaX" className="inline-flex items-baseline font-bold leading-none tracking-[0.06em]" style={{ fontFamily: "var(--font-cinzel), Cinzel, Georgia, serif", fontSize: size }}><span className="text-ink">Tola</span><span style={{ backgroundImage: "linear-gradient(135deg,#E5C158,#D4AF37 55%,#B8941F)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>X</span></span>);
export function Header({ lang, title, sub, city, wide }: { lang: string; title?: string; sub?: string; city?: string; wide?: boolean }) {
  const l = toL(lang); const t = T[l];
  return (<header className={`mx-auto flex w-full items-center justify-between px-5 pb-3 pt-6 ${wide ? "md:max-w-4xl" : "md:max-w-2xl"}`}>
    <div className="min-w-0"><p className="text-[13px] font-semibold text-mute">{sub ?? t.kick}</p>{title ? <h1 className="text-[26px] font-bold leading-tight tracking-tight">{title}</h1> : <h1 className="leading-tight"><Link href={`/${l}${city ? `?city=${city}` : ""}`} aria-label={t.tabs.home}><Wordmark size={30} /></Link></h1>}</div>
    <div className="flex flex-none items-center gap-2"><ThemeToggle /><Link href={`/${l}/account`} aria-label={t.acct} className="press flex h-9 w-9 items-center justify-center rounded-full bg-chip"><Icon n="user" s={18} /></Link><Link href={`/${l === "ur" ? "en" : "ur"}${city ? `?city=${city}` : ""}`} hrefLang={l === "ur" ? "en" : "ur"} lang={l === "ur" ? "en" : "ur"} className="press rounded-full bg-chip px-3.5 py-2 text-[13px] font-bold">{t.other}</Link></div></header>);
}
export const Page = ({ children, wide }: { children: React.ReactNode; wide?: boolean }) => <main className={`mx-auto flex w-full flex-col gap-4 px-5 pb-32 md:pb-16 ${wide ? "md:grid md:max-w-4xl md:grid-cols-2 md:items-start md:gap-5" : "md:max-w-2xl"}`}>{children}</main>;

// Editorial masthead for Home: controls on the side, centered wordmark between hairlines, dateline underneath.
export function Masthead({ lang, city, date }: { lang: string; city: string; date: string }) {
  const l = toL(lang); const t = T[l]; const o = l === "ur" ? "en" : "ur";
  return (<header className="mx-auto w-full px-5 pt-5 md:max-w-2xl">
    <div className="flex items-center justify-between"><Link href={`/${o}?city=${city}`} hrefLang={o} lang={o} className="press text-[13px] font-bold text-mute">{t.other}</Link>
      <div className="flex items-center gap-1.5"><ThemeToggle /><Link href={`/${l}/account`} aria-label={t.acct} className="press flex h-9 w-9 items-center justify-center rounded-full bg-chip"><Icon n="user" s={18} /></Link></div></div>
    <div className="mt-3 border-y border-line py-4 text-center"><h1 className="leading-none"><Link href={`/${l}?city=${city}`} aria-label={t.tabs.home}><Wordmark size={40} /></Link></h1>
      <p className="serif mt-2 text-[15px] italic text-mute">{date}</p></div></header>);
}