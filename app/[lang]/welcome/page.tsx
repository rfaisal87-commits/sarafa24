import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Landing from "@/components/Landing";
import { LAND } from "@/lib/land";
export const metadata: Metadata = { title: { absolute: LAND.ur.title }, description: LAND.ur.desc, alternates: { canonical: "/ur/welcome", languages: { en: "/", ur: "/ur/welcome" } } };
export default async function Welcome({ params }: { params: Promise<{ lang: string }> }) { const { lang } = await params; if (lang !== "ur" && lang !== "en") notFound(); return <Landing lang={lang === "en" ? "en" : "ur"} />; }
