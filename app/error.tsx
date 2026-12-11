"use client";
import { usePathname } from "next/navigation";
export default function Err({ reset }: { error: Error; reset: () => void }) {
  const ur = (usePathname() ?? "").startsWith("/ur");
  return (<main dir={ur ? "rtl" : "ltr"} className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-4 px-6 text-center">
    <h1 className="text-2xl font-bold">{ur ? "کچھ گڑبڑ ہو گئی" : "Something went wrong"}</h1>
    <p className="text-mute">{ur ? "براہ کرم دوبارہ کوشش کریں۔ مسئلہ رہے تو دکان کو واٹس ایپ کریں۔" : "Please try again. If it keeps happening, message the shop on WhatsApp."}</p>
    <button onClick={reset} className="press rounded-full bg-ink px-6 py-3 font-bold text-paper">{ur ? "دوبارہ کوشش کریں" : "Try again"}</button>
    <a href="https://wa.me/923009665770" className="text-sm font-semibold underline">WhatsApp</a></main>);
}
