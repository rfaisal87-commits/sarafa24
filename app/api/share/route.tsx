import { readFile } from "fs/promises";
import path from "path";
import { ImageResponse } from "next/og";
import { db } from "@/lib/db";
import { CARATS, Row, adjOf, caratPrice, cityOf, fmt } from "@/lib/rates";
import { CITY_UR } from "@/lib/t";
import { basisGold24, basisSettings, toBasis } from "@/lib/basis";
import { getSpot } from "@/lib/spot";
export const dynamic = "force-dynamic";
export async function GET(req: Request) {
  try { return await draw(req); } catch (e) { console.error("SHARE", e); return new Response("error", { status: 500 }); }
}
async function draw(req: Request) {
  const dir = path.join(process.cwd(), "app/api/share"); const [f7, f8, fa] = await Promise.all([readFile(path.join(dir, "inter-latin-700-normal.woff")), readFile(path.join(dir, "inter-latin-800-normal.woff")), readFile(path.join(dir, "vazirmatn-arabic-700-normal.woff"))]);
  const qs = new URL(req.url).searchParams; const ur = qs.get("lang") === "ur"; const want = toBasis(qs.get("basis") ?? undefined);
  const city = cityOf(new URL(req.url).searchParams.get("city") ?? undefined);
  const { data } = await db().from("rates").select("*").eq("city", city).order("published_at", { ascending: false }).limit(1);
  const board = (data?.[0] ?? null) as Row | null;
  const bg = board ? basisGold24(want, board.gold24, want === "formula" ? (await getSpot(board.spot_manual ?? null))?.price ?? null : null, await basisSettings()) : null;
  const basis = bg === null ? "board" : want; const r = board && bg !== null ? ({ ...board, gold24: bg, ...(basis !== "board" ? { adj22: 0, adj21: 0, adj18: 0 } : {}) } as Row) : board;
  const ru = (x: string) => (ur ? x.split(" ").reverse().join(" ") : x); // the image renderer lays text out left to right, so Urdu word order is reversed here
  const rd = ur ? "row-reverse" : "row";
  const L = ur ? { title: "فی تولہ سونے اور چاندی کا بھاؤ", g: "24 قیراط سونا", s: "چاندی", k: (c: number) => `${c} قیراط سونا`, none: "بھاؤ ابھی شائع نہیں ہوا", b: { board: "ٹولا ایکس بورڈ", formula: "APGJSA / فارمولا", counter: "پیور گولڈ کاؤنٹر" }, city: CITY_UR[city], addr: "چیس اپ پلازہ، ساتیانہ روڈ، فیصل آباد" } : { title: "Gold and silver rate per tola", g: "24K gold", s: "Silver", k: (c: number) => `${c}K gold`, none: "Rates not published yet", b: { board: "TolaX Board", formula: "APGJSA / Formula", counter: "Pure Gold Counter" }, city, addr: "Chase Up Plaza, Satiana Road, Faisalabad" };
  const date = r ? new Date(r.published_at).toLocaleString("en-PK", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: "Asia/Karachi" }) : "";
  const row = (a: string, b: string) => (<div style={{ display: "flex", flexDirection: rd, justifyContent: "space-between", background: "rgba(255,255,255,.92)", borderRadius: 28, padding: "26px 34px", fontSize: 40, fontWeight: 700, color: "#1D1D1F" }}><span>{a}</span><span>{`Rs ${b}`}</span></div>);
  return new ImageResponse(
    (<div style={{ width: 1080, height: 1350, display: "flex", flexDirection: "column", background: "linear-gradient(160deg,#F4E6C3,#D4AF37 50%,#8A6419)", padding: 64, color: "#2A1D04", fontFamily: ur ? "Vazirmatn" : "Inter" }}>
      <div style={{ display: "flex", flexDirection: rd, justifyContent: "space-between", alignItems: "center" }}><div style={{ fontSize: 54, fontWeight: 800 }}>TolaX</div><div style={{ fontSize: 34, fontWeight: 700 }}>{ru(L.city)}</div></div>
      <div style={{ fontSize: 34, marginTop: 8, opacity: 0.8, justifyContent: ur ? "flex-end" : "flex-start", display: "flex" }}>{ur ? `${ru(L.b[basis])} · ${ru(L.title)}` : `${L.title} · ${L.b[basis]}`}</div>
      {r ? (<div style={{ display: "flex", flexDirection: "column", width: "100%" }}><div style={{ display: "flex", flexDirection: "column", marginTop: 48, alignItems: ur ? "flex-end" : "flex-start", background: "rgba(0,0,0,.12)", borderRadius: 40, padding: "36px 40px" }}><div style={{ fontSize: 36, fontWeight: 700 }}>{ru(L.g)}</div><div style={{ fontSize: 112, fontWeight: 800, lineHeight: 1.1 }}>{`Rs ${fmt(r.gold24)}`}</div></div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 32 }}>{CARATS.map((k) => row(ru(L.k(k)), fmt(caratPrice(r.gold24, k, adjOf(r, k)))))}{row(ru(L.s), fmt(r.silver))}</div>
        <div style={{ fontSize: 30, marginTop: 28, opacity: 0.85 }}>{date}</div></div>) : <div style={{ fontSize: 48, marginTop: 80 }}>{L.none}</div>}
      <div style={{ flex: 1 }} />
      <div style={{ display: "flex", flexDirection: rd, justifyContent: "space-between", alignItems: "flex-end", fontSize: 32, fontWeight: 700 }}><div style={{ display: "flex", flexDirection: "column", alignItems: ur ? "flex-end" : "flex-start" }}><span style={{ fontSize: 40, fontWeight: 800 }}>Pure Gold Jewellers</span><span>{ru(L.addr)}</span></div><span>0300-9665770</span></div>
      <div style={{ display: "flex", justifyContent: "center", marginTop: 22, fontSize: 24, fontWeight: 700, opacity: 0.6 }}>TolaX • Pure Gold Jewellers</div>
    </div>), { width: 1080, height: 1350, fonts: [{ name: "Inter", data: f7.buffer.slice(f7.byteOffset, f7.byteOffset + f7.byteLength) as ArrayBuffer, weight: 700, style: "normal" }, { name: "Vazirmatn", data: fa.buffer.slice(fa.byteOffset, fa.byteOffset + fa.byteLength) as ArrayBuffer, weight: 700, style: "normal" }, { name: "Inter", data: f8.buffer.slice(f8.byteOffset, f8.byteOffset + f8.byteLength) as ArrayBuffer, weight: 800, style: "normal" }], headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } });
}
