import {
  canViewWork,
  lockedMetadata,
  requireWorkAccess,
} from "@/lib/portfolio/work-access";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LanguageProvider } from "@/components/language-context";
import { WorkDetail } from "@/components/work/work-detail";
import { getWork } from "@/lib/portfolio/portfolio-content";

export function generateStaticParams() {
  return [
    { slug: "corporate-identity" },
    { slug: "website-development" },
    { slug: "websites" },
    { slug: "mobile-app-development" },
    { slug: "mobile-apps" },
    { slug: "social-media-design" },
    { slug: "social-media" },
    { slug: "video-editing" },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  if (!(await canViewWork())) return lockedMetadata;
  const { slug } = await params;
  const cat = getWork(slug);
  if (!cat) return {};
  return {
    title: `${cat.nameEn}: Our Work | PENCIL Studio`,
    description: cat.taglineEn,
  };
}

export default async function WorkPage({
  params,
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  await requireWorkAccess(
    `/work/${encodeURIComponent(slug)}`,
    (await searchParams).lang,
  );
  const cat = getWork(slug);
  if (!cat) notFound();

  return (
    <LanguageProvider>
      <WorkDetail category={cat} />
    </LanguageProvider>
  );
}
