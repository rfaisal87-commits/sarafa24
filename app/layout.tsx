import "./globals.css";
import type { Metadata, Viewport } from "next";
const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sarafa24.vercel.app";
export const metadata: Metadata = { metadataBase: new URL(base), title: { default: "Sarafa24 | صرافہ 24 – Gold & Silver Rates in Pakistan", template: "%s | Sarafa24" }, description: "Today's gold and silver rates in Pakistan, city by city, with a calculator, zakat tool and jewellery guides.", openGraph: { type: "website", siteName: "Sarafa24" }, icons: { apple: "/icons/apple-touch-icon.png" }, appleWebApp: { capable: true, title: "Sarafa24", statusBarStyle: "default" } };
export const viewport: Viewport = { themeColor: "#D4A73C", width: "device-width", initialScale: 1 };
export default function Root({ children }: { children: React.ReactNode }) {
  return (<html suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}` }} /></head><body>{children}</body></html>);
}
