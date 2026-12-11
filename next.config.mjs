export default { async rewrites() { return [{ source: "/:lang(en|ur)/gold-rate-in-:city", destination: "/:lang?city=:city" }]; } };
