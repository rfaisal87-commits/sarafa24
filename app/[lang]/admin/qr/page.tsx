"use client";
import { useEffect, useState, use } from "react";
import QRCode from "qrcode";
import AdminGuard from "@/components/admin/AdminGuard";
function Maker({ lang }: { lang: string }) {
  const [src, setSrc] = useState("shop-counter"); const [l, setL] = useState(lang === "ur" ? "ur" : "en"); const [img, setImg] = useState("");
  const base = typeof window !== "undefined" ? window.location.origin : "";
  const url = `${base}/${l}?src=${encodeURIComponent(src.trim().toLowerCase().replace(/\s+/g, "-") || "qr")}`;
  useEffect(() => { QRCode.toDataURL(url, { width: 800, margin: 2, color: { dark: "#1D1D1F", light: "#FFFFFF" } }).then(setImg); }, [url]);
  return (<><p className="text-sm text-mute">Make one QR per place (shop counter, bill, visiting card, Instagram). Analytics will show how many people each one brings.</p>
    <input value={src} onChange={(e) => setSrc(e.target.value)} className="rounded-xl border border-line bg-card px-3 py-3 font-bold" placeholder="Label, e.g. shop-counter" />
    <div className="flex gap-2">{["en", "ur"].map((x) => <button key={x} onClick={() => setL(x)} className={`press flex-1 rounded-xl py-2.5 font-bold ${l === x ? "bg-ink text-paper" : "bg-chip"}`}>{x === "en" ? "English" : "اردو"}</button>)}</div>
    {img && <div className="rounded-3xl bg-white p-4 text-center"><img src={img} alt="QR" className="mx-auto w-64" /><p dir="ltr" className="mt-2 break-all text-xs text-neutral-500">{url}</p></div>}
    <a href={img} download={`sarafa24-qr-${src}.png`} className="press rounded-full bg-ink py-3.5 text-center font-bold text-paper">Download QR</a></>);
}
export default function QR({ params }: { params: Promise<{ lang: string }> }) { const { lang } = use(params); return <AdminGuard lang={lang}>{() => <Maker lang={lang} />}</AdminGuard>; }
