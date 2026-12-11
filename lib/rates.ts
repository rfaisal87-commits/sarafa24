export const TOLA_G = 11.664;
export const CARATS = [22, 21, 18] as const;
export const CITIES = ["Faisalabad", "Lahore", "Karachi", "Islamabad", "Multan", "Peshawar"] as const;
export type Row = { city: string; gold24: number; silver: number; adj22: number; adj21: number; adj18: number; spot_manual: number | null; published_at: string };
export const caratPrice = (g24: number, k: number, adj = 0) => Math.round((g24 * k) / 24 + adj);
export const adjOf = (r: Row, k: number) => (k === 22 ? r.adj22 : k === 21 ? r.adj21 : r.adj18);
export const fmt = (n: number) => Math.round(n).toLocaleString("en-PK");
