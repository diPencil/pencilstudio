"use client";

import { Fragment, useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  PhoneCall,
} from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SectionHeading } from "@/components/shared/typography/section-heading";
import { WhatsAppIcon } from "@/components/shared/ui/whatsapp-icon";
import { PencilButton } from "@/components/ui/pencil-button";
import { SuperfelizStackSection } from "./superfeliz-stack-section";
import { SuperfelizModelsCarousel } from "./superfeliz-models-carousel";
import { SuperfelizJourneySection } from "./superfeliz-journey-section";
import { SuperfelizPhilosophySection } from "./superfeliz-philosophy-section";
import { SuperfelizProCta } from "./superfeliz-pro-cta";
import { SuperfelizFaqSection } from "./superfeliz-faq-section";
import { useLanguage } from "@/components/language-context";
import { felizModels, felizJourney, felizFaqs, type FelizModel } from "@/lib/feliz/feliz";
import { cn } from "@/lib/utils";
import { ProCrownLottie } from "./pro-crown-lottie";
import { FelizLanes } from "./feliz-lanes";
import { SuperFelizHero } from "./superfeliz-hero";

const DOSSIER_STYLES = `
  .dossier-paper-ltr {
    background-color: #FFFDF6;
    background-image:
      linear-gradient(to right, transparent 0, transparent 46px, rgba(220, 38, 38, 0.4) 46px, rgba(220, 38, 38, 0.4) 48px, transparent 48px),
      repeating-linear-gradient(to bottom, transparent 0, transparent 27px, rgba(37, 99, 235, 0.14) 27px, rgba(37, 99, 235, 0.14) 28px);
  }
  .dossier-paper-rtl {
    background-color: #FFFDF6;
    background-image:
      linear-gradient(to left, transparent 0, transparent 46px, rgba(220, 38, 38, 0.4) 46px, rgba(220, 38, 38, 0.4) 48px, transparent 48px),
      repeating-linear-gradient(to bottom, transparent 0, transparent 27px, rgba(37, 99, 235, 0.14) 27px, rgba(37, 99, 235, 0.14) 28px);
  }
  .dossier-holes {
    position: relative;
  }
  .dossier-holes::before {
    content: "";
    position: absolute;
    top: 22px;
    bottom: 22px;
    inset-inline-start: 13px;
    width: 14px;
    background-image: radial-gradient(circle at 50% 50%, #DCE8FB 5px, rgba(11, 11, 11, 0.15) 5.5px, transparent 7px);
    background-size: 14px 76px;
    background-repeat: repeat-y;
  }
`;

function TierBadge({ tier, onDark = false }: { tier: FelizModel["tier"]; onDark?: boolean }) {
  const { locale } = useLanguage();
  const isRtl = locale === "ar";
  const free = tier === "Free";
  if (!free) {
    return (
      <span className="inline-flex min-h-[24px] min-w-[64px] items-center justify-center" aria-label="PRO">
        <ProCrownLottie width={64} height={24} />
      </span>
    );
  }
  return (
    <span
      className={cn(
        "rounded-full px-3 py-1 text-[11px] font-black uppercase tracking-wider",
        "bg-emerald-100 text-emerald-800"
      )}
      dir={isRtl ? "rtl" : "ltr"}
    >
      {isRtl ? "مجاني" : tier}
    </span>
  );
}

function FormulaFlow({ steps, dark = false }: { steps: string[]; dark?: boolean }) {
  const { locale } = useLanguage();
  const isRtl = locale === "ar";
  const NextIcon = isRtl ? ArrowLeft : ArrowRight;
  return (
    <div className="flex flex-wrap items-center gap-2">
      {steps.map((step, i) => (
        <Fragment key={step}>
          <span
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-bold",
              dark ? "border-white/15 bg-white/10 text-white" : "border-neutral-300 bg-white text-neutral-800"
            )}
            dir={isRtl ? "rtl" : "ltr"}
          >
            {step}
          </span>
          {i < steps.length - 1 && (
            <NextIcon size={13} className={cn("shrink-0", dark ? "text-white/40" : "text-neutral-400")} />
          )}
        </Fragment>
      ))}
    </div>
  );
}

function FamilyShowcase() {
  const { locale } = useLanguage();
  const isRtl = locale === "ar";
  const [slug, setSlug] = useState("oper");
  const model = felizModels.find((m) => m.slug === slug) ?? felizModels[0];
  const flagship = model.slug === "superfeliz";
  const pro = model.tier === "PRO";

  return (
    <div className="mt-10">
      {/* Model switch */}
      <div className="flex gap-1 overflow-x-auto rounded-[1.75rem] border border-neutral-200 bg-white p-2 shadow-[0_18px_40px_-24px_rgba(11,11,11,0.25)]" role="tablist" aria-label="Feliz models">
        {felizModels.map((m) => {
          const selected = m.slug === slug;
          return (
            <button
              key={m.slug}
              role="tab"
              aria-selected={selected}
              onClick={() => setSlug(m.slug)}
              className={cn(
                "relative min-w-[210px] flex-1 cursor-pointer rounded-2xl px-3 py-3 text-start outline-none transition-colors lg:min-w-0",
                selected ? "text-white" : "text-neutral-600 hover:bg-neutral-100"
              )}
            >
              {selected && (
                <motion.span
                  layoutId="model-tab-bg"
                  className="absolute inset-0 rounded-2xl bg-neutral-900"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
              <span className="relative flex items-center gap-2.5">
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl"
                  style={{
                    backgroundColor: selected ? "#FFFFFF" : `${m.accent}1F`,
                    color: selected ? "#FFFFFF" : m.accent,
                  }}
                >
                  <Image
                    src="/macosdock/superfeliz.svg"
                    alt=""
                    width={32}
                    height={32}
                    style={{ width: "72%", height: "72%" }}
                    className="object-contain"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-black" dir={isRtl ? "rtl" : "ltr"}>
                    {isRtl ? m.nameAr : m.name}
                  </span>
                  <span className={cn("mt-0.5 block truncate text-[11px] font-semibold", selected ? "text-white/60" : "text-neutral-500")}>
                    {isRtl ? m.roleAr : m.roleEn}
                  </span>
                </span>
                <TierBadge tier={m.tier} onDark={selected} />
              </span>
            </button>
          );
        })}
      </div>

      {/* Open folder */}
      <AnimatePresence mode="wait">
        <motion.div
          key={model.slug}
          id={`model-${model.slug}`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.32, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="relative mt-4 scroll-mt-24 rounded-3xl border border-[#B9CFF3] bg-[#DCE8FB] p-4 shadow-[0_40px_80px_-30px_rgba(11,11,11,0.28)] sm:p-6 md:p-8"
        >
          {/* Stamp - PRO replaced by moving lottie without board */}
          <motion.span
            initial={{ scale: 2.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1, rotate: 8 }}
            transition={{ type: "spring", stiffness: 260, damping: 15, delay: 0.45 }}
            className={cn(
              "absolute -top-4 end-6 z-20 flex items-center justify-center",
              pro ? "" : "rounded-lg border-[3px] border-emerald-600 bg-white/90 px-4 py-1.5 text-sm font-black uppercase tracking-[0.18em] text-emerald-700"
            )}
          >
            {pro ? <ProCrownLottie size={42} /> : isRtl ? "مجاني" : "Free"}
            {!pro && " ✓"}
          </motion.span>

          <div className="grid gap-5 md:grid-cols-2">
            {/* Voice paper */}
            <div className={cn("dossier-holes overflow-hidden rounded-xl shadow-[0_18px_40px_-20px_rgba(11,11,11,0.35)]", isRtl ? "dossier-paper-rtl" : "dossier-paper-ltr")}>
              <div className="ms-8 p-6 sm:ms-10 sm:p-8">
                <span className="inline-block rounded-full border border-neutral-900/15 bg-white px-3 py-1 text-[11px] font-bold text-neutral-700">
                  {isRtl ? "صوت النموذج" : "The model's voice"}
                </span>
                <p className="mt-4 text-[15px] font-semibold leading-[28px] text-neutral-700">
                  <span className="mb-1 block text-[11px] font-black uppercase tracking-[0.18em] text-neutral-400">
                    {isRtl ? "أنت" : "You"}
                  </span>
                  {isRtl ? model.exampleQAr : model.exampleQEn}
                </p>
                <div className="mt-4 flex items-start gap-2.5 border-t border-dashed border-neutral-900/15 pt-4">
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg"
                    style={{ backgroundColor: `${model.accent}1F`, color: model.accent }}
                  >
                    <Image
                      src="/macosdock/superfeliz.svg"
                      alt=""
                      width={28}
                      height={28}
                      style={{ width: "75%", height: "75%" }}
                      className="object-contain"
                    />
                  </span>
                  <p className="text-sm font-medium leading-[28px] text-neutral-800">
                    {isRtl ? model.exampleAAr : model.exampleAEn}
                  </p>
                </div>
              </div>
            </div>

            {/* Spec sheet */}
            <div className="rounded-xl border border-neutral-900/10 bg-white p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-2xl font-black tracking-tight text-neutral-900 md:text-3xl" dir={isRtl ? "rtl" : "ltr"}>
                  {isRtl ? model.nameAr : model.name}
                </h3>
                <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-[10px] font-bold text-neutral-500" dir="ltr">
                  {model.version}
                </span>
              </div>
              <p className="mt-0.5 text-xs font-bold uppercase tracking-wider text-neutral-500">
                {isRtl ? model.roleAr : model.roleEn}
              </p>
              <p className="mt-3 text-lg font-light italic text-neutral-500">
                {isRtl ? model.taglineAr : model.taglineEn}
              </p>

              <div className="mt-5">
                <FormulaFlow steps={isRtl ? model.formulaAr : model.formulaEn} />
              </div>

              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                {(isRtl ? model.scopeAr : model.scopeEn).map((item) => (
                  <div key={item} className="flex items-start gap-2 text-[13px] font-medium leading-relaxed text-neutral-700">
                    <Check size={14} strokeWidth={3} className="mt-1 shrink-0 text-emerald-600" />
                    {item}
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-2xl bg-neutral-50 p-4">
                <p className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                  {isRtl ? model.chipsLabelAr : model.chipsLabelEn}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {(isRtl ? model.chipsAr : model.chipsEn).map((chip) => (
                    <span key={chip} className="rounded-full border border-neutral-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-neutral-600">
                      {chip}
                    </span>
                  ))}
                </div>
              </div>

              <p className="mt-4 text-[13px] font-bold leading-relaxed text-neutral-900">
                {isRtl ? model.positioningAr : model.positioningEn}
              </p>

              <div className="mt-5">
                <PencilButton
                  href="/askfeliz"
                  iconType="superfeliz"
                  variant="primary"
                  size="default"
                  hoverLabel={isRtl ? "جرّب فيليز الآن ←" : "Try Feliz Now →"}
                >
                  {model.tier === "Free"
                    ? isRtl
                      ? `جرّب ${model.nameAr} مجاناً`
                      : `Try ${model.name} free`
                    : isRtl
                      ? "اطلب الاحترافي"
                      : "Request PRO access"}
                </PencilButton>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function SuperFelizPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [solidHeader, setSolidHeader] = useState(false);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    // Switch to the shared solid header before the pale waves reach the icons.
    const observer = new IntersectionObserver(([entry]) => {
      setSolidHeader(entry.boundingClientRect.bottom <= 220);
    }, { rootMargin: "-220px 0px 0px" });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  const { locale } = useLanguage();
  const isRtl = locale === "ar";
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div dir={isRtl ? "rtl" : "ltr"} className="min-h-screen bg-neutral-50 text-neutral-900">
      <div className="max-sm:[&_header_a[href='/']_img]:max-w-[calc(100vw-288px)]">
        <Header solid={solidHeader} />
      </div>
      <div ref={heroRef}>
        <SuperFelizHero isRtl={isRtl} />
      </div>

      <FelizLanes isRtl={isRtl} />

      {/* ---------- ECOSYSTEM / THE STACK (Reference Bento Layout) ---------- */}
      <SuperfelizStackSection />

      {/* ---------- MODELS (Connected 3D Carousel matching Reference) ---------- */}
      <SuperfelizModelsCarousel />

      {/* ---------- JOURNEY (PENCIL Signature Flow) ---------- */}
      <SuperfelizJourneySection />

      {/* ---------- FREE vs PRO (Reference Asymmetric Split Layout) ---------- */}
      <SuperfelizPhilosophySection />

      {/* ---------- PRO ACCESS (PENCIL Royal Blue Consultation Banner) ---------- */}
      <SuperfelizProCta />

      {/* ---------- EXECUTIVE FAQ: Before you ask (PENCIL Signature Soul) ---------- */}
      <SuperfelizFaqSection />

      <Footer />
    </div>
  );
}

