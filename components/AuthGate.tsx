"use client";
import { useState } from "react";
import { useAuth } from "./useAuth";
import { CITIES } from "@/lib/rates";
import { normMobile } from "@/lib/phone";
import Link from "next/link";
import { CITY_UR } from "@/lib/t";
const inp = "w-full rounded-xl border border-line bg-card px-3 py-3 text-base font-semibold outline-none focus:border-[#D4A73C]";
export function ProfileForm({ t, lang, onDone }: { t: Record<string, string>; lang: string; onDone: () => void }) {
  const { sb, user, profile } = useAuth();
  const [name, setName] = useState(profile?.name ?? ""); const [mobile, setMobile] = useState(profile?.mobile ?? ""); const [city, setCity] = useState(profile?.city ?? "Faisalabad"); const [wa, setWa] = useState(profile?.wa_consent ?? false); const [msg, setMsg] = useState("");
  async function save() {
    if (!user) return; const mob = normMobile(mobile); if (name.trim().length < 2 || !mob) return setMsg(t.needFields);
    let src: string | null = null; try { src = localStorage.getItem("src"); } catch {}
    const row: Record<string, unknown> = { id: user.id, email: user.email, name: name.trim(), mobile: mob, city, wa_consent: wa }; if (!profile?.source && src) row.source = src;
    try { const rf = localStorage.getItem("ref"); if (rf && !profile?.referred_by && rf !== profile?.ref_code) row.referred_by = rf; } catch {}
    const { error } = await sb.from("profiles").upsert(row); if (error) return setMsg(error.message); setMsg(t.saved); onDone();
  }
  return (<div className="flex flex-col gap-3 rounded-3xl border border-line bg-card p-5"><h2 className="text-lg font-extrabold">{t.profT}</h2><p className="text-sm text-mute">{t.profD}</p>
    <input placeholder={t.pname} aria-label={t.pname} value={name} onChange={(e) => setName(e.target.value)} className={inp} />
    <input inputMode="tel" dir="ltr" placeholder={t.mobile} aria-label={t.mobile} value={mobile} onChange={(e) => setMobile(e.target.value)} className={inp} />
    <select value={city} onChange={(e) => setCity(e.target.value)} className={inp} aria-label={t.pcity}>{CITIES.map((c) => <option key={c} value={c}>{lang === "ur" ? CITY_UR[c] : c}</option>)}</select>
    <label className="flex items-start gap-2 text-sm"><input type="checkbox" checked={wa} onChange={(e) => setWa(e.target.checked)} className="mt-1 h-4 w-4" />{t.consent}</label>
    <button onClick={save} className="press rounded-full bg-ink py-3.5 font-bold text-paper">{t.cont}</button>
    {msg && <p className="text-sm font-semibold text-gold">{msg}</p>}<p className="text-xs text-mute">{t.privacy} <Link href={`/${lang}/privacy`} className="font-semibold underline">{t.privacyL}</Link></p></div>);
}
export function SignIn({ t, lang = "en" }: { t: Record<string, string>; lang?: string }) {
  const { sb } = useAuth(); const [email, setEmail] = useState(""); const [sent, setSent] = useState(false); const [err, setErr] = useState("");
  async function go() { setErr(""); const { error } = await sb.auth.signInWithOtp({ email: email.trim(), options: { emailRedirectTo: window.location.href } }); if (error) setErr(error.message); else setSent(true); }
  return (<div className="flex flex-col gap-3 rounded-3xl border border-line bg-card p-5"><h2 className="text-lg font-extrabold">{t.signinT}</h2><p className="text-sm text-mute">{t.signinD}</p>
    {sent ? <p className="rounded-2xl bg-sand p-3 text-sm font-semibold">{t.checkMail}</p> : (<><input type="email" dir="ltr" placeholder={t.email} aria-label={t.email} value={email} onChange={(e) => setEmail(e.target.value)} className={inp} />
      <button onClick={go} disabled={!email.includes("@")} className="press rounded-full bg-ink py-3.5 font-bold text-paper disabled:opacity-40">{t.sendLink}</button></>)}
    {err && <p className="text-sm text-red-500">{err}</p>}{t.privacy && <p className="text-xs text-mute">{t.privacy} <Link href={`/${lang}/privacy`} className="font-semibold underline">{t.privacyL}</Link></p>}</div>);
}
export default function AuthGate({ t, lang, children }: { t: Record<string, string>; lang: string; children: React.ReactNode }) {
  const { user, profile, ready, reload } = useAuth();
  if (!ready) return <div className="skel h-40" />;
  if (!user) return <SignIn t={t} lang={lang} />;
  if (!profile?.name || !profile?.mobile) return <ProfileForm t={t} lang={lang} onDone={reload} />;
  return <>{children}</>;
}
