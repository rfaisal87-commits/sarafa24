import { T, toL } from "@/lib/t";
import TabBar from "@/components/TabBar";
import Track from "@/components/Track";
import PWA from "@/components/PWA";
import Toast from "@/components/Toast";
import RatePrompt from "@/components/RatePrompt";
import Onboarding from "@/components/Onboarding";
export default async function L({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params; const l = toL(lang); const t = T[l];
  return (<div lang={l} dir={t.dir} style={{ ["--f" as string]: `'${t.font}'`, ["--fd" as string]: l === "ur" ? `'${t.font}'` : "'Fraunces', Georgia" }} className="mx-auto min-h-screen max-w-md md:max-w-none md:pt-14">
    <Track lang={l} /><PWA /><Onboarding lang={l} t={t as never} />{children}<Toast /><RatePrompt lang={l} t={t as never} /><TabBar lang={l} labels={t.tabs as unknown as Record<string, string>} /></div>);
}
