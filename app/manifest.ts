import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "TolaX | ٹولا ایکس", short_name: "TolaX", description: "Gold and silver rates in Pakistan", start_url: "/en", scope: "/", display: "standalone", background_color: "#FAF8F5", theme_color: "#043927",
    icons: [{ src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" }, { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }] };
}
