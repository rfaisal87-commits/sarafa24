import type { L } from "@/lib/t";
export type Cat = { id: string; name: Record<L, string>; desc: Record<L, string>; img?: string };
// Add real photos later: put files in /public/showroom and set img: "/showroom/rings.jpg"
export const GOLD: Cat[] = [
  { id: "rings", name: { en: "Rings", ur: "انگوٹھیاں" }, desc: { en: "Plain and stone-set gold rings", ur: "سادہ اور نگ والی سونے کی انگوٹھیاں" } },
  { id: "sets", name: { en: "Necklace sets", ur: "نیکلس سیٹ" }, desc: { en: "Classic and bridal sets", ur: "کلاسک اور بریڈل سیٹ" } },
  { id: "bangles", name: { en: "Bangles", ur: "چوڑیاں" }, desc: { en: "Daily-wear and occasion bangles", ur: "روزمرہ اور تقریبات کی چوڑیاں" } },
  { id: "earrings", name: { en: "Earrings", ur: "بالیاں" }, desc: { en: "Studs, jhumkas and drops", ur: "ٹاپس، جھمکے اور لٹکن" } },
];
export const EVERYDAY: Cat[] = [
  { id: "d-rings", name: { en: "Small diamond rings", ur: "چھوٹی ہیرے کی انگوٹھیاں" }, desc: { en: "Light rings for daily wear", ur: "روزانہ پہننے کے ہلکے رِنگز" } },
  { id: "d-studs", name: { en: "Diamond studs", ur: "ڈائمنڈ ٹاپس" }, desc: { en: "Simple everyday earrings", ur: "سادہ روزمرہ بالیاں" } },
  { id: "d-pendants", name: { en: "Pendants", ur: "پینڈنٹ" }, desc: { en: "Delicate chains and pendants", ur: "نازک چین اور پینڈنٹ" } },
  { id: "d-bracelets", name: { en: "Bracelets", ur: "بریسلیٹ" }, desc: { en: "Slim diamond bracelets", ur: "باریک ہیرے کے بریسلیٹ" } },
];
export const IGI: Cat[] = [
  { id: "i-solitaire", name: { en: "Solitaire rings", ur: "سولیٹیئر رِنگز" }, desc: { en: "Single stone with an IGI report", ur: "ایک ہیرا، آئی جی آئی رپورٹ کے ساتھ" } },
  { id: "i-loose", name: { en: "Loose certified stones", ur: "سرٹیفائیڈ کھلے ہیرے" }, desc: { en: "Choose the stone, then the setting", ur: "پہلے ہیرا چنیں، پھر سیٹنگ" } },
];
