import Link from "next/link";
import { headers } from "next/headers";
export default async function NotFound() {
  const ur = (await headers()).get("x-lang") === "ur"; const l = ur ? "ur" : "en";
  return (<main dir={ur ? "rtl" : "ltr"} className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-4 px-6 text-center">
    <h1 className="text-2xl font-bold">{ur ? "صفحہ نہیں ملا" : "Page not found"}</h1>
    <p className="text-mute">{ur ? "یہ لنک موجود نہیں۔ آج کے بھاؤ دیکھیں۔" : "This link does not exist. See today's rates instead."}</p>
    <Link href={`/${l}`} className="press rounded-full bg-ink px-6 py-3 font-bold text-paper">{ur ? "آج کے بھاؤ" : "Today's rates"}</Link></main>);
}
