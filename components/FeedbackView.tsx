"use client";
import { useEffect, useState } from "react";
import { db } from "@/lib/db";
import { useAuth } from "./useAuth";
import { normMobile } from "@/lib/phone";
const inp = "w-full rounded-xl border border-line bg-card px-3 py-3 font-semibold outline-none focus:border-[#D4A73C]";
export default function FeedbackView({ t, lang, rating0 }: { t: Record<string, string>; lang: string; rating0: number }) {
  const sb = db(); const { profile } = useAuth();
  const [rating, setRating] = useState(rating0); const [cat, setCat] = useState("suggestion"); const [msg, setMsg] = useState(""); const [contact, setContact] = useState(""); const [err, setErr] = useState(""); const [done, setDone] = useState(false); const [gurl, setGurl] = useState(""); const [busy, setBusy] = useState(false);
  useEffect(() => { if (profile?.mobile) setContact((c) => c || profile.mobile!); }, [profile]);
  useEffect(() => { sb.from("settings").select("value").eq("key", "google_review_url").maybeSingle().then(({ data }) => { const v = data?.value ?? ""; if (/^https:\/\//.test(v)) setGurl(v); }); }, [sb]);
  const cats = [["suggestion", t.cSug], ["rate", t.cRate], ["bug", t.cBug], ["complaint", t.cComp], ["thanks", t.cThanks]];
  async function send() {
    if (!rating && msg.trim().length < 3) return setErr(t.fNeed);
    const c = contact.trim() ? normMobile(contact) : null; if (contact.trim() && !c) return setErr(t.needFields);
    setBusy(true); setErr("");
    const { error } = await sb.from("feedback").insert({ rating: rating || null, category: cat, message: msg.trim() || null, contact: c, lang });
    setBusy(false); if (error) return setErr(error.message); setDone(true);
  }
  if (done) return (<div className="flex flex-col gap-3"><p className="rounded-2xl bg-sand p-4 font-bold">{t.fDone}</p>
    {rating >= 4 && gurl && <div className="rounded-3xl border border-line bg-card p-4"><p className="text-sm text-mute">{t.fReviewD}</p><a href={gurl} target="_blank" rel="noopener noreferrer" className="press mt-3 block rounded-full bg-ink py-3 text-center font-bold text-paper">{t.fReview}</a></div>}</div>);
  return (<div className="flex flex-col gap-4"><p className="text-sm text-mute">{t.feedD}</p>
    <div className="flex flex-col gap-3 rounded-3xl border border-line bg-card p-4">
      <p className="text-sm font-bold">{t.fRate}</p>
      <div dir="ltr" className="flex justify-center gap-1">{[1, 2, 3, 4, 5].map((n) => <button key={n} onClick={() => setRating(n === rating ? 0 : n)} aria-label={`${n}`} className={`press text-4xl leading-none ${n <= rating ? "text-[#D4A73C]" : "text-line"}`}>★</button>)}</div>
      <p className="text-xs font-bold text-mute">{t.fCat}</p>
      <div className="flex flex-wrap gap-2">{cats.map(([k, l]) => <button key={k} onClick={() => setCat(k)} className={`press rounded-full px-4 py-2 text-sm font-semibold ${cat === k ? "bg-ink text-paper" : "bg-chip"}`}>{l}</button>)}</div>
      <textarea rows={4} maxLength={1000} placeholder={t.fMsg} aria-label={t.fMsg} value={msg} onChange={(e) => setMsg(e.target.value)} className={inp} />
      <input inputMode="tel" dir="ltr" placeholder={t.fContact} aria-label={t.fContact} value={contact} onChange={(e) => setContact(e.target.value)} className={inp} />
      <button onClick={send} disabled={busy} className="press rounded-full bg-ink py-3.5 font-bold text-paper disabled:opacity-60">{t.fSend}</button>{err && <p className="text-sm font-semibold text-red-600">{err}</p>}</div></div>);
}
