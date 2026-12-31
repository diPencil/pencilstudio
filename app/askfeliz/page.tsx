import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { canViewPreview, lockedMetadata } from "@/lib/portfolio/work-access";
import { LanguageProvider } from "@/components/language-context";
import { AskFelizPage } from "@/components/superfeliz/ask-feliz";

export async function generateMetadata(): Promise<Metadata> {
  if (!(await canViewPreview(true))) return lockedMetadata;
  return {
  title: "Ask Feliz | PENCIL Studio",
  description:
    "Talk to Feliz Oper and Feliz Tech live. Business and technical answers instantly, in Arabic and English.",
  };
}

export default async function Page({ searchParams }: {
  searchParams: Promise<{ lang?: string; q?: string; model?: string }>;
}) {
  if (!(await canViewPreview(true))) {
    const { lang, q, model } = await searchParams;
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (model) params.set("model", model);
    if (lang === "ar" || lang === "en") params.set("lang", lang);
    const target = params.size ? "/askfeliz?" + params : "/askfeliz";
    const query = new URLSearchParams({ askPreview: target });
    if (params.has("lang")) query.set("lang", lang!);
    redirect("/superfeliz?" + query);
  }
  return (
    <Suspense>
      <LanguageProvider>
        <AskFelizPage />
      </LanguageProvider>
    </Suspense>
  );
}
