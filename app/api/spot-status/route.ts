import { createClient } from "@supabase/supabase-js";
import { probeSpot } from "@/lib/spot";
export const dynamic = "force-dynamic";
// Admin only. Each call uses one MetalCharts request.
export async function POST(req: Request) {
  const token = (req.headers.get("authorization") ?? "").replace(/^Bearer /i, "");
  if (!token) return Response.json({ error: "no token" }, { status: 401 });
  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { global: { headers: { Authorization: `Bearer ${token}` } }, auth: { persistSession: false } });
  const { data: adm } = await sb.from("admins").select("email").limit(1);
  if (!adm?.length) return Response.json({ error: "not admin" }, { status: 403 });
  const { spot, ...p } = await probeSpot(); void spot;
  return Response.json(p);
}
