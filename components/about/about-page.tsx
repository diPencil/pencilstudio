"use client";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { useLanguage } from "@/components/language-context";
import { StudioHero } from "./studio-hero";
import { AboutStatementLanes } from "@/components/about/about-statement-lanes";
import { AboutCuratedGallery } from "@/components/about/about-curated-gallery";
import { AboutDecadeStory } from "@/components/about/about-decade-story";
import { AboutSuperFeliz } from "@/components/about/about-superfeliz";
import { AboutLetsTalk } from "@/components/about/about-lets-talk";

export function AboutPage() {
  const { locale } = useLanguage();
  const isRtl = locale === "ar";

  return (
    <div dir={isRtl ? "rtl" : "ltr"} className="min-h-screen bg-[#FBFBFB] text-neutral-900 selection:bg-[#2057ff] selection:text-white">
      <div className="max-sm:[&_header_a[href='/']_img]:max-w-[calc(100vw-296px)]">
        <Header />
      </div>
      <StudioHero isRtl={isRtl} />
      <div id="studio-intro">
        <AboutStatementLanes isRtl={isRtl} />
      </div>
      <AboutCuratedGallery isRtl={isRtl} />
      <AboutDecadeStory isRtl={isRtl} />
      <AboutSuperFeliz isRtl={isRtl} />
      <AboutLetsTalk isRtl={isRtl} />
      <Footer />
    </div>
  );
}
