import type { Metadata } from "next";
import Landing from "@/components/Landing";
import { LAND } from "@/lib/land";
export const metadata: Metadata = { title: { absolute: LAND.en.title }, description: LAND.en.desc, alternates: { canonical: "/", languages: { en: "/", ur: "/ur/welcome" } }, openGraph: { title: LAND.en.title, description: LAND.en.desc, type: "website" } };
export default function Home() { return <Landing lang="en" />; }
