import { NextResponse, type NextRequest } from "next/server";
// Tells the root layout which language the page is in, so <html lang dir> is correct for screen readers and Google.
export function middleware(req: NextRequest) {
  const seg = req.nextUrl.pathname.split("/")[1];
  const h = new Headers(req.headers); h.set("x-lang", seg === "ur" ? "ur" : "en");
  return NextResponse.next({ request: { headers: h } });
}
export const config = { matcher: ["/((?!_next/|api/|icons/|sw.js|manifest.webmanifest|favicon.ico|robots.txt|sitemap.xml).*)"] };
