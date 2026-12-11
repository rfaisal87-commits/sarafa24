"use client";
import { useAuth } from "./useAuth";
import { ProfileForm, SignIn } from "./AuthGate";
export default function AccountView({ t, lang }: { t: Record<string, string>; lang: string }) {
  const { sb, user, ready, reload } = useAuth();
  if (!ready) return <div className="skel h-40" />;
  if (!user) return <SignIn t={t} />;
  return (<><p dir="ltr" className="text-sm text-mute">{user.email}</p><ProfileForm t={t} lang={lang} onDone={reload} />
    <button onClick={() => sb.auth.signOut()} className="press rounded-full bg-chip py-3 font-bold">{t.signout}</button></>);
}
