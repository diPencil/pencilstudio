"use client";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { useLanguage } from "@/components/language-context";
import { PENCIL } from "@/components/shared/ui/pencil-ui";
import { ContactGlobe } from "./contact-globe";
import { cn } from "@/lib/utils";

export function ContactPage() {
  const { locale } = useLanguage();
  const isRtl = locale === "ar";

  return (
    <div dir={isRtl ? "rtl" : "ltr"} className={cn("relative min-h-screen text-neutral-900 overflow-x-clip", PENCIL.paper)}>
      <div className="max-sm:[&_header_a[href='/']_img]:max-w-[calc(100vw-296px)]">
        <Header />
      </div>
      <main>
        <ContactGlobe isRtl={isRtl} />
      </main>
      <div className="[&>div:first-of-type]:mt-0">
        <Footer />
      </div>
    </div>
  );
}
