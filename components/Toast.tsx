"use client";
import { useEffect, useState } from "react";
export default function Toast() {
  const [m, setM] = useState("");
  useEffect(() => { let id: ReturnType<typeof setTimeout>; const h = (e: Event) => { setM(String((e as CustomEvent).detail)); clearTimeout(id); id = setTimeout(() => setM(""), 4500); }; window.addEventListener("s24-toast", h); return () => { window.removeEventListener("s24-toast", h); clearTimeout(id); }; }, []);
  if (!m) return null;
  return <div role="alert" className="fixed inset-x-4 bottom-24 z-50 mx-auto max-w-sm rounded-2xl bg-ink px-4 py-3 text-center text-sm font-semibold text-paper shadow-xl md:bottom-6">{m}</div>;
}
