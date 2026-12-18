import "./globals.css";
import { headers } from "next/headers";
import type { Metadata, Viewport } from "next";
import { Inter, Cinzel, Cormorant_Garamond, Noto_Nastaliq_Urdu } from "next/font/google";
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const cinzel = Cinzel({ subsets: ["latin"], variable: "--font-cinzel", display: "swap" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-cormorant", display: "swap" });
const nastaliq = Noto_Nastaliq_Urdu({ subsets: ["arabic"], variable: "--font-nastaliq", display: "swap", preload: false });
const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sarafa24.vercel.app";
export const metadata: Metadata = { metadataBase: new URL(base), title: { default: "TolaX | ٹولا ایکس – Gold & Silver Rates in Pakistan", template: "%s | TolaX" }, description: "Today's gold and silver rates in Pakistan, city by city, with a calculator, zakat tool and jewellery guides.", openGraph: { type: "website", siteName: "TolaX" }, icons: { apple: "/icons/apple-touch-icon.png" }, appleWebApp: { capable: true, title: "TolaX", statusBarStyle: "default" } };
export const viewport: Viewport = { themeColor: "#043927", width: "device-width", initialScale: 1 };
export default async function Root({ children }: { children: React.ReactNode }) {
  const ur = (await headers()).get("x-lang") === "ur";
  return (<html lang={ur ? "ur" : "en"} dir={ur ? "rtl" : "ltr"} className={`${inter.variable} ${cinzel.variable} ${cormorant.variable} ${nastaliq.variable}`} suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}` }} /></head><body>{children}</body></html>);
}
