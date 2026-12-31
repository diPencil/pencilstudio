import {
  canViewWork,
  lockedMetadata,
  requireWorkAccess,
} from "@/lib/portfolio/work-access";
import type { Metadata } from "next";
import { LanguageProvider } from "@/components/language-context";
import { WorkIndex } from "@/components/work/work-index";

const publicMetadata: Metadata = {
  title: "Our Work: 30 Real Projects | PENCIL Studio",
  description:
    "Browse thirty real PENCIL projects across social media, identities, video, websites and apps. Search it like Pinterest, open any piece for its story.",
};

export async function generateMetadata(): Promise<Metadata> {
  return (await canViewWork()) ? publicMetadata : lockedMetadata;
}

export default async function WorkLandingPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  await requireWorkAccess("/work", (await searchParams).lang);
  return (
    <LanguageProvider>
      <WorkIndex />
    </LanguageProvider>
  );
}
