"use client";
import { use } from "react";
import AdminGuard from "@/components/admin/AdminGuard";
import PhotoAdmin from "@/components/admin/PhotoAdmin";
export default function Photos({ params }: { params: Promise<{ lang: string }> }) { const { lang } = use(params); return <AdminGuard lang={lang}>{(a) => <PhotoAdmin sb={a.sb} />}</AdminGuard>; }
