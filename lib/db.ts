import { createClient, SupabaseClient } from "@supabase/supabase-js";
import { friendly, toast } from "./toast";
let c: SupabaseClient | null = null;
// Any failed save (insert, update, delete, upload) shows a short message, so a silent failure never looks like success.
const loud: typeof fetch = async (input, init) => {
  const m = (init?.method ?? "GET").toUpperCase(); const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
  const write = m !== "GET" && m !== "HEAD" && /\/(rest|storage)\/v1\//.test(url) && !/\/rest\/v1\/events/.test(url);
  try { const r = await fetch(input, init); if (write && !r.ok) { const body = await r.clone().text(); toast(friendly(r.status, body)); } return r; }
  catch (e) { if (write) toast("No internet connection. Please try again."); throw e; }
};
export const db = () => (c ??= createClient(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "http://localhost", process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "anon", { global: { fetch: loud } }));
