import {
  canViewWork,
  lockedMetadata,
  requireWorkAccess,
} from "@/lib/portfolio/work-access";
import type { Metadata } from "next";
import { LanguageProvider } from "@/components/language-context";
import { WorkIndex } from "@/components/work/work-index";

const publicMetadata: Metadata = {
  title: "Our Work: Real Production Projects | PENCIL Studio",
  description:
    "Explore our battle-tested portfolio across websites, mobile apps, identities, social media growth, and cinematic video.",
};

export async function generateMetadata(): Promise<Metadata> {
  return (await canViewWork()) ? publicMetadata : lockedMetadata;
}

export default async function WorksAliasPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  await requireWorkAccess("/works", (await searchParams).lang);
  return (
    <LanguageProvider>
      <WorkIndex />
    </LanguageProvider>
  );
}
