import {
  canViewWork,
  lockedMetadata,
  requireWorkAccess,
} from "@/lib/portfolio/work-access";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LanguageProvider } from "@/components/language-context";
import { WorkProjectPage } from "@/components/work/work-project";
import { WORK_CATEGORIES, getWork } from "@/lib/portfolio/portfolio-content";

export function generateStaticParams() {
  return WORK_CATEGORIES.flatMap((c) =>
    c.projects.map((p) => ({ slug: c.slug, project: p.id })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; project: string }>;
}): Promise<Metadata> {
  if (!(await canViewWork())) return lockedMetadata;
  const { slug, project } = await params;
  const cat = getWork(slug);
  const item = cat?.projects.find((p) => p.id === project);
  if (!cat || !item) return {};
  return {
    title: `${item.titleEn}, ${cat.nameEn} | PENCIL Studio`,
    description: item.storyEn,
  };
}

export default async function ProjectPage({
  params,
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
  params: Promise<{ slug: string; project: string }>;
}) {
  const { slug, project } = await params;
  await requireWorkAccess(
    `/work/${encodeURIComponent(slug)}/${encodeURIComponent(project)}`,
    (await searchParams).lang,
  );
  const cat = getWork(slug);
  const item = cat?.projects.find((p) => p.id === project);
  if (!cat || !item) notFound();

  return (
    <LanguageProvider>
      <WorkProjectPage category={cat} project={item} />
    </LanguageProvider>
  );
}
