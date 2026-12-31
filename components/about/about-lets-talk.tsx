"use client";

import { StudioContactPanel } from "@/components/shared/sections/studio-contact-panel";

export function AboutLetsTalk({ isRtl }: { isRtl: boolean }) {
  return (
    <StudioContactPanel
      id="lets-talk"
      badge={isRtl ? "ابدأ خطوتك القادمة" : "Initiate Conversation"}
      title={isRtl ? "فلنتحدث معًا" : "Let's Build"}
      accent={isRtl ? "عن مشروعك القادم" : "Your Next Chapter"}
      description={isRtl
        ? "هل تفكّر في بناء منصة أو تطبيق أو نظام لإدارة أعمالك؟ شاركنا تفاصيل مشروعك، وسنقترح عليك خطوات واضحة للبدء."
        : "Have an ambitious platform, mobile product, or business system in mind? Send us what you are building. We will reply with clear direction, not sales fluff."}
      actions={[
        { href: "/contact", label: isRtl ? "احجز استشارة" : "Book a Consultation" },
        { href: "https://wa.me/201003778273", label: isRtl ? "محادثة عبر واتساب" : "Chat on WhatsApp" },
        { href: "mailto:info@dipencil.com", label: isRtl ? "راسلنا" : "Email Studio" },
        { href: "tel:+201003778273", label: isRtl ? "اتصال مباشر" : "Direct Call" },
      ]}
      note={isRtl
        ? "نستقبل مشاريع جديدة · نردّ خلال 24 ساعة · من 9 صباحًا إلى 7 مساءً بتوقيت القاهرة"
        : "Accepting new projects · First response within 24 hours · 9 AM – 7 PM Cairo time"}
    />
  );
}
