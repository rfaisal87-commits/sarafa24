import "./globals.css";
import { headers } from "next/headers";
import type { Metadata, Viewport } from "next";
const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sarafa24.vercel.app";
export const metadata: Metadata = { metadataBase: new URL(base), title: { default: "Sarafa24 | صرافہ 24 – Gold & Silver Rates in Pakistan", template: "%s | Sarafa24" }, description: "Today's gold and silver rates in Pakistan, city by city, with a calculator, zakat tool and jewellery guides.", openGraph: { type: "website", siteName: "Sarafa24" }, icons: { apple: "/icons/apple-touch-icon.png" }, appleWebApp: { capable: true, title: "Sarafa24", statusBarStyle: "default" } };
export const viewport: Viewport = { themeColor: "#D4A73C", width: "device-width", initialScale: 1 };
export default async function Root({ children }: { children: React.ReactNode }) {
  const ur = (await headers()).get("x-lang") === "ur"; const font = ur ? "Noto+Naskh+Arabic" : "Inter";
  const fam = ur ? font : `${font}:wght@400;600;700;800&family=Fraunces:opsz,wght@9..144,600..800`;
  return (<html lang={ur ? "ur" : "en"} dir={ur ? "rtl" : "ltr"} suppressHydrationWarning><head>
    <link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
    <link rel="stylesheet" href={`https://fonts.googleapis.com/css2?family=${ur ? `${font}:wght@400;600;700;800` : fam}&display=swap`} />
    <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}` }} /></head><body>{children}</body></html>);
}
