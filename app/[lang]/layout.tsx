import { T, toL } from "@/lib/t";
import TabBar from "@/components/TabBar";
import Track from "@/components/Track";
import PWA from "@/components/PWA";
import Onboarding from "@/components/Onboarding";
export default async function L({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params; const l = toL(lang); const t = T[l];
  return (<div lang={l} dir={t.dir} style={{ ["--f" as string]: `'${t.font}'` }} className="mx-auto min-h-screen max-w-md md:max-w-none md:pt-14">
    <link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
    <link rel="stylesheet" href={`https://fonts.googleapis.com/css2?family=${t.font.replace(" ", "+")}:wght@400;600;700;800&display=swap`} />
    <Track lang={l} /><PWA /><Onboarding lang={l} t={t as never} />{children}<TabBar lang={l} labels={t.tabs as unknown as Record<string, string>} /></div>);
}
