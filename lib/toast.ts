export const toast = (msg: string) => { if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("s24-toast", { detail: msg })); };
export function friendly(status: number, body: string): string {
  try { const j = JSON.parse(body) as { message?: string; code?: string }; if (j.code === "42501" || status === 401 || status === 403) return "Please sign in again and retry."; if (j.code === "23505") return "This already exists."; if (j.message && j.message.length < 140 && !/violates|constraint|relation|column/i.test(j.message)) return j.message; } catch { /* not json */ }
  return status >= 500 ? "Server problem. Please try again in a minute." : "Could not save. Please check and try again.";
}
