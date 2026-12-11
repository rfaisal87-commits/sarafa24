import { readFile } from "fs/promises";
import path from "path";
import { ImageResponse } from "next/og";
import { db } from "@/lib/db";
import { CARATS, Row, adjOf, caratPrice, cityOf, fmt } from "@/lib/rates";
export const dynamic = "force-dynamic";
export async function GET(req: Request) {
  try { return await draw(req); } catch (e) { console.error("SHARE", e); return new Response("error", { status: 500 }); }
}
async function draw(req: Request) {
  const dir = path.join(process.cwd(), "app/api/share"); const [f7, f8] = await Promise.all([readFile(path.join(dir, "inter-latin-700-normal.woff")), readFile(path.join(dir, "inter-latin-800-normal.woff"))]);
  const city = cityOf(new URL(req.url).searchParams.get("city") ?? undefined);
  const { data } = await db().from("rates").select("*").eq("city", city).order("published_at", { ascending: false }).limit(1);
  const r = (data?.[0] ?? null) as Row | null;
  const date = r ? new Date(r.published_at).toLocaleString("en-PK", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: "Asia/Karachi" }) : "";
  const row = (a: string, b: string) => (<div style={{ display: "flex", justifyContent: "space-between", background: "rgba(255,255,255,.92)", borderRadius: 28, padding: "26px 34px", fontSize: 40, fontWeight: 700, color: "#1D1D1F" }}><span>{a}</span><span>{`Rs ${b}`}</span></div>);
  return new ImageResponse(
    (<div style={{ width: 1080, height: 1350, display: "flex", flexDirection: "column", background: "linear-gradient(160deg,#F3D98B,#D4A73C 50%,#8A6419)", padding: 64, color: "#2A1D04", fontFamily: "Inter" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><div style={{ fontSize: 54, fontWeight: 800 }}>Sarafa24</div><div style={{ fontSize: 34, fontWeight: 700 }}>{city}</div></div>
      <div style={{ fontSize: 34, marginTop: 8, opacity: 0.8 }}>Gold and silver rate per tola</div>
      {r ? (<div style={{ display: "flex", flexDirection: "column", width: "100%" }}><div style={{ display: "flex", flexDirection: "column", marginTop: 48, background: "rgba(0,0,0,.12)", borderRadius: 40, padding: "36px 40px" }}><div style={{ fontSize: 36, fontWeight: 700 }}>24K gold</div><div style={{ fontSize: 112, fontWeight: 800, lineHeight: 1.1 }}>{`Rs ${fmt(r.gold24)}`}</div></div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 32 }}>{CARATS.map((k) => row(`${k}K gold`, fmt(caratPrice(r.gold24, k, adjOf(r, k)))))}{row("Silver", fmt(r.silver))}</div>
        <div style={{ fontSize: 30, marginTop: 28, opacity: 0.85 }}>{date}</div></div>) : <div style={{ fontSize: 48, marginTop: 80 }}>Rates not published yet</div>}
      <div style={{ flex: 1 }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontSize: 32, fontWeight: 700 }}><div style={{ display: "flex", flexDirection: "column" }}><span style={{ fontSize: 40, fontWeight: 800 }}>Pure Gold Jewellers</span><span>Chase Up Plaza, Satiana Road, Faisalabad</span></div><span>0300-9665770</span></div>
    </div>), { width: 1080, height: 1350, fonts: [{ name: "Inter", data: f7.buffer.slice(f7.byteOffset, f7.byteOffset + f7.byteLength) as ArrayBuffer, weight: 700, style: "normal" }, { name: "Inter", data: f8.buffer.slice(f8.byteOffset, f8.byteOffset + f8.byteLength) as ArrayBuffer, weight: 800, style: "normal" }], headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } });
}
