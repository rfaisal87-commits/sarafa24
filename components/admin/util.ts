export const waNum = (m: string | null) => { const d = (m ?? "").replace(/\D/g, ""); return d.startsWith("0") ? `92${d.slice(1)}` : d; };
export const waLink = (m: string | null, text: string) => `https://wa.me/${waNum(m)}?text=${encodeURIComponent(text)}`;
