const headers = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];
export default {
  poweredByHeader: false,
  outputFileTracingIncludes: { "/api/share": ["./app/api/share/*.woff"] },
  async headers() { return [{ source: "/(.*)", headers }, { source: "/sw.js", headers: [{ key: "Cache-Control", value: "no-cache" }] }]; },
  async rewrites() { return [{ source: "/:lang(en|ur)/gold-rate-in-:city", destination: "/:lang?city=:city" }]; },
  async redirects() { return [{ source: "/", destination: "/en", permanent: false }]; },
};
