"use client";

import { useLanguage } from "@/components/language-context";
import { StudioContactPanel } from "@/components/shared/sections/studio-contact-panel";

export function SuperfelizProCta() {
  const { locale } = useLanguage();
  const isRtl = locale === "ar";

  return (
    <StudioContactPanel
      id="pro"
      badge={isRtl ? "وصول احترافي // للشركات الشريكة" : "TAKE THE NEXT STEP // PRO ACCESS"}
      title={isRtl ? "الباقة الاحترافية" : "PRO for companies"}
      accent={isRtl ? "للشركات التي تبني معنا." : "with us."}
      description={isRtl
        ? "يُفتح چين وسوبر فيليز للشركات المشتركة مع بنسل أو المنفذة لخدمة لدينا. تحدث معنا ونفعّلهما لفريقك مباشرة مع أتمتة كاملة ودعم هندسي."
        : "Gen and SuperFeliz open for companies subscribed with Pencil or executing a service with us. Talk to us and we activate them for your team."}
      actions={[
        { href: "https://wa.me/201003778273", label: isRtl ? "محادثة عبر واتساب" : "Chat on WhatsApp" },
        { href: "mailto:info@dipencil.com", label: isRtl ? "طلب تفعيل عبر الإيميل" : "Email Studio" },
        { href: "/support/callback", label: isRtl ? "حجز اتصال مباشر" : "Direct Call" },
      ]}
    />
  );
}
