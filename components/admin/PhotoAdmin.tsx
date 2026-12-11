"use client";
import { useEffect, useState } from "react";
import { GOLD, EVERYDAY, IGI } from "@/lib/showroom";
type DB = ReturnType<typeof import("@/lib/db").db>;
type P = { id: string; cat_id: string; path: string };
const ALL = [...GOLD, ...EVERYDAY, ...IGI];
const URLB = process.env.NEXT_PUBLIC_SUPABASE_URL;
export const pubUrl = (path: string) => `${URLB}/storage/v1/object/public/showroom/${path}`;
async function watermark(file: File, text: string): Promise<Blob> {
  const bmp = await createImageBitmap(file); const sc = Math.min(1, 1400 / Math.max(bmp.width, bmp.height));
  const w = Math.round(bmp.width * sc), h = Math.round(bmp.height * sc); const c = document.createElement("canvas"); c.width = w; c.height = h;
  const x = c.getContext("2d")!; x.drawImage(bmp, 0, 0, w, h);
  const fs = Math.max(16, Math.round(w / 28)); x.font = `700 ${fs}px Inter, Arial, sans-serif`; x.textAlign = "right"; x.textBaseline = "bottom";
  x.shadowColor = "rgba(0,0,0,.55)"; x.shadowBlur = fs / 4; x.fillStyle = "rgba(255,255,255,.82)"; x.fillText(text, w - fs, h - fs * .7);
  return new Promise((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error("Could not process image"))), "image/jpeg", 0.85));
}
export default function PhotoAdmin({ sb }: { sb: DB }) {
  const [rows, setRows] = useState<P[]>([]); const [cat, setCat] = useState(ALL[0].id); const [wm, setWm] = useState(true); const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  const load = async () => { const { data } = await sb.from("showroom_photos").select("id,cat_id,path").order("created_at", { ascending: false }); setRows((data ?? []) as P[]); };
  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  async function up(files: FileList | null) {
    if (!files?.length) return; setBusy(true); setMsg("");
    try { for (const f of Array.from(files).slice(0, 10)) {
      if (!/^image\//.test(f.type)) throw new Error("Only image files");
      const blob = wm ? await watermark(f, "Pure Gold Jewellers") : f; const path = `${cat}/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.jpg`;
      const { error } = await sb.storage.from("showroom").upload(path, blob, { contentType: wm ? "image/jpeg" : f.type, upsert: false }); if (error) throw error;
      const r = await sb.from("showroom_photos").insert({ cat_id: cat, path }); if (r.error) throw r.error; }
      setMsg("Uploaded"); load(); } catch (e) { setMsg((e as Error).message); }
    setBusy(false);
  }
  async function del(p: P) { await sb.storage.from("showroom").remove([p.path]); await sb.from("showroom_photos").delete().eq("id", p.id); load(); }
  return (<><div className="flex flex-col gap-3 rounded-2xl border border-line bg-card p-3.5">
    <p className="text-sm font-bold">Add photos</p>
    <select value={cat} onChange={(e) => setCat(e.target.value)} className="rounded-xl border border-line bg-card px-3 py-3 font-bold" aria-label="Category">{ALL.map((c) => <option key={c.id} value={c.id}>{c.name.en}</option>)}</select>
    <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={wm} onChange={(e) => setWm(e.target.checked)} />Add “Pure Gold Jewellers” watermark</label>
    <input type="file" accept="image/*" multiple disabled={busy} onChange={(e) => { up(e.target.files); e.target.value = ""; }} className="text-sm" />
    <p className="text-xs text-mute">The newest photo of each category is shown in the app. Photos are resized automatically.</p>{msg && <p className="text-sm font-semibold text-gold">{msg}</p>}</div>
    {ALL.map((c) => { const list = rows.filter((r) => r.cat_id === c.id); return (<section key={c.id}><p className="mb-1 text-sm font-bold">{c.name.en} <span className="font-normal text-mute">({list.length})</span></p>
      {list.length === 0 ? <p className="text-xs text-mute">No photos. The illustration is shown.</p> : <div className="grid grid-cols-3 gap-2">{list.map((p) => (<div key={p.id} className="relative overflow-hidden rounded-xl border border-line"><img src={pubUrl(p.path)} alt="" className="aspect-square w-full object-cover" /><button onClick={() => del(p)} className="press absolute end-1 top-1 rounded-full bg-black/70 px-2 py-0.5 text-[11px] font-bold text-white">Delete</button></div>))}</div>}</section>); })}</>);
}
