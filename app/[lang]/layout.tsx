import { T } from "@/lib/t";
export default async function L({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params; const t = T[lang === "ur" ? "ur" : "en"];
  return (<div lang={lang} dir={t.dir} style={{ ["--f" as string]: `'${t.font}'` }} className="mx-auto min-h-screen max-w-md">
    <link rel="stylesheet" href={`https://fonts.googleapis.com/css2?family=${t.font.replace(" ", "+")}:wght@400;600;700;800&display=swap`} />{children}</div>);
}
