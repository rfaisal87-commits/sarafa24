"use client";
import { useState } from "react";
import Link from "next/link";
import { useAuth } from "./useAuth";
import { ProfileForm, SignIn } from "./AuthGate";
export default function AccountView({ t, lang }: { t: Record<string, string>; lang: string }) {
  const { sb, user, ready, reload, profile } = useAuth(); const [sure, setSure] = useState(false); const [done, setDone] = useState(false);
  if (!ready) return <div className="skel h-40" />;
  if (!user) return <SignIn t={t} lang={lang} />;
  async function wipe() {
    if (!sure) { setSure(true); return; }
    for (const tb of ["alerts", "goals", "vault_items", "push_subscriptions", "profiles"]) await sb.from(tb).delete().eq(tb === "profiles" ? "id" : "user_id", user!.id);
    await sb.auth.signOut(); setDone(true);
  }
  if (done) return <p className="rounded-2xl bg-sand p-4 text-sm font-semibold">{t.deleted}</p>;
  return (<><p dir="ltr" className="text-sm text-mute">{user.email}</p><ProfileForm t={t} lang={lang} onDone={reload} />
    {profile?.ref_code && <div className="rounded-3xl border border-line bg-card p-4"><p className="font-extrabold">{t.inviteT}</p><p className="mt-1 text-sm text-mute">{t.inviteD}</p>
      <a href={`https://wa.me/?text=${encodeURIComponent(`${t.inviteMsg} https://sarafa24.vercel.app/${lang}?ref=${profile.ref_code}`)}`} className="press mt-3 block rounded-full bg-ink py-3 text-center font-bold text-paper">{t.inviteBtn}</a></div>}
    <button onClick={() => sb.auth.signOut()} className="press rounded-full bg-chip py-3 font-bold">{t.signout}</button>
    <button onClick={wipe} className={`press rounded-full py-3 text-sm font-bold ${sure ? "bg-red-600 text-white" : "bg-chip text-red-600"}`}>{sure ? t.delSure : t.delData}</button>
    <Link href={`/${lang}/feedback`} className="press rounded-full bg-chip py-3 text-center font-bold">{t.fFeedL}</Link>
    <Link href={`/${lang}/help`} className="text-center text-sm font-semibold text-mute underline">{t.helpL}</Link>
    <Link href={`/${lang}/privacy`} className="text-center text-sm font-semibold text-mute underline">{t.privacyL}</Link></>);
}
