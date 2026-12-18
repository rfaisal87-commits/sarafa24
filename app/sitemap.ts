import type { MetadataRoute } from "next";
import { CITIES } from "@/lib/rates";
import { ARTICLES } from "@/lib/learn";
const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sarafa24.vercel.app";
export default function sitemap(): MetadataRoute.Sitemap {
  const out: MetadataRoute.Sitemap = [{ url: `${base}/`, changeFrequency: "weekly", priority: 1 }, { url: `${base}/ur/welcome`, changeFrequency: "weekly", priority: 0.8 }];
  for (const l of ["en", "ur"]) {
    for (const p of ["", "/rates", "/trends", "/learn", "/showroom", "/calculator", "/zakat", "/vault"]) out.push({ url: `${base}/${l}${p}`, changeFrequency: "hourly", priority: p === "" ? 1 : 0.6 });
    for (const c of CITIES) out.push({ url: `${base}/${l}/gold-rate-in-${c.toLowerCase()}`, changeFrequency: "hourly", priority: 0.9 });
    for (const a of ARTICLES) out.push({ url: `${base}/${l}/learn/${a.slug}`, changeFrequency: "monthly", priority: 0.5 });
  }
  return out;
}
