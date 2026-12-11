"use client";
import { useEffect, useState, useCallback } from "react";
import type { User } from "@supabase/supabase-js";
import { db } from "@/lib/db";
export type Profile = { id: string; email: string | null; name: string | null; mobile: string | null; city: string | null; wa_consent: boolean; source: string | null; created_at: string; ref_code: string | null; referred_by: string | null };
export function useAuth() {
  const sb = db(); const [user, setUser] = useState<User | null>(null); const [profile, setProfile] = useState<Profile | null>(null); const [ready, setReady] = useState(false);
  const load = useCallback(async (u: User | null) => { if (!u) { setProfile(null); return; } const { data } = await sb.from("profiles").select("*").eq("id", u.id).maybeSingle(); setProfile((data as Profile) ?? null); }, [sb]);
  useEffect(() => {
    sb.auth.getSession().then(async ({ data }) => { const u = data.session?.user ?? null; setUser(u); await load(u); setReady(true); });
    const { data: s } = sb.auth.onAuthStateChange((_e, ses) => { const u = ses?.user ?? null; setUser(u); load(u); });
    return () => s.subscription.unsubscribe();
  }, [sb, load]);
  return { sb, user, profile, ready, reload: () => load(user) };
}
export function useAdmin() {
  const a = useAuth(); const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  useEffect(() => { if (!a.ready) return; if (!a.user) { setIsAdmin(false); return; } a.sb.from("admins").select("email").then(({ data }) => setIsAdmin(!!data?.length)); }, [a.ready, a.user, a.sb]);
  return { ...a, isAdmin };
}
