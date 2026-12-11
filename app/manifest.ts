import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "Sarafa24 | صرافہ 24", short_name: "Sarafa24", description: "Gold and silver rates in Pakistan", start_url: "/en", scope: "/", display: "standalone", background_color: "#FAFAF7", theme_color: "#D4A73C",
    icons: [{ src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" }, { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }] };
}
