"use client";

import { useEffect, useState } from "react";
import { FelizStar } from "./feliz-star";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, FileText } from "lucide-react";
import styles from "./superfeliz-hero.module.css";

function scrollToModels(event: React.MouseEvent<HTMLAnchorElement>) {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const models = document.getElementById("models");
  if (!models) return;
  event.preventDefault();
  if (location.hash !== "#models") history.pushState(null, "", "#models");
  models.scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    block: "start",
  });
}

/* Spark field copied from the reference: positions, sizes and delays. */
const SPARKS = [
  { left: "calc(50% - 46px)", size: 6, delay: "0s" },
  { left: "calc(50% + 30px)", size: 4, delay: "-0.7s" },
  { left: "calc(50% - 8px)", size: 8, delay: "-1.4s" },
  { left: "calc(50% + 58px)", size: 4, delay: "-2.1s" },
  { left: "calc(50% - 70px)", size: 4, delay: "-2.8s" },
  { left: "calc(50% + 12px)", size: 6, delay: "-3.5s" },
  { left: "calc(50% - 28px)", size: 4, delay: "-4.2s" },
  { left: "calc(50% + 44px)", size: 6, delay: "-4.9s" },
] as const;

export function SuperFelizHero({ isRtl }: { isRtl: boolean }) {
  const [dismissed, setDismissed] = useState(false);
  useEffect(() => {
    function dismiss(event: KeyboardEvent) {
      if (event.key === "Escape") setDismissed(true);
    }
    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, []);
  return (
    <section
      className={styles.hero}
      data-dir={isRtl ? "rtl" : "ltr"}
      aria-labelledby="feliz-hero-title"
    >
      <div className={styles.art}>
        {/* Back ridge: pale blue layers with a white radial glow */}
        <svg
          className={styles.wave}
          viewBox="0 0 1440 380"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="feliz-hero-glow">
              <stop stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="0.25" stopColor="#eff8ff" stopOpacity="0.85" />
              <stop offset="0.6" stopColor="#cdeaff" stopOpacity="0.35" />
              <stop offset="1" stopColor="#cdeaff" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse
            cx="720"
            cy="262"
            rx="600"
            ry="270"
            fill="url(#feliz-hero-glow)"
          />
          <path
            d="M0 210 C160 176 300 198 440 212 C560 222 640 252 720 254 C800 252 880 222 1000 210 C1140 198 1280 176 1440 202 L1440 380 L0 380 Z"
            fill="#c0e4ff"
            fillOpacity="0.6"
          />
          <path
            d="M0 252 C150 228 280 242 420 256 C540 266 640 284 720 286 C800 284 900 266 1020 256 C1160 242 1300 228 1440 248 L1440 380 L0 380 Z"
            fill="#76b4ff"
            fillOpacity="0.85"
          />
        </svg>

        {SPARKS.map((s, i) => (
          <span
            key={i}
            className={styles.spark}
            style={{
              left: s.left,
              width: s.size,
              height: s.size,
              animationDelay: s.delay,
            }}
          />
        ))}

        <div
          className={styles.mascot}
          data-dismissed={dismissed}
          onPointerEnter={() => setDismissed(false)}
          onFocus={() => setDismissed(false)}
        >
          <Link
            href="#models"
            onClick={scrollToModels}
            className={styles.mascotHit}
            aria-label={
              isRtl ? "تعرّف على سوبر فيليز" : "Introducing SuperFeliz"
            }
          >
            <span className={styles.mascotBody}>
              <span className={styles.mascotWobble}>
                <FelizStar />
              </span>
            </span>
          </Link>

          <div className={styles.tooltip}>
            <Link href="#models" onClick={scrollToModels}>
              <div className={styles.tipArt}>
                <div className={styles.processChip}>
                  <span className={styles.docTile}>
                    <FileText size={15} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  {isRtl ? "فكرتك الجديدة" : "Your next idea"}
                </div>
                <i className={styles.wire} />
                <Image
                  src="/macosdock/superfeliz.svg"
                  alt=""
                  width={36}
                  height={36}
                  className={styles.miniInvent}
                />
                <i className={styles.wire} />
                <div className={styles.processChip}>
                  <span className={styles.faces}>
                    {(["oper", "tech", "gen"] as const).map((slug) => (
                      <Image
                        key={slug}
                        src={`/meet-feliz/${slug}.png`}
                        alt=""
                        width={26}
                        height={26}
                      />
                    ))}
                  </span>
                  {isRtl ? "عائلة سوبر فيليز" : "SuperFeliz family"}
                  <span className={styles.tested}>
                    <Check size={10} strokeWidth={3} aria-hidden="true" />
                    {isRtl ? "جاهز" : "Ready"}
                  </span>
                </div>
              </div>
              <div className={styles.tipCopy}>
                <b>
                  {isRtl ? "تعرّف على سوبر فيليز" : "Introducing SuperFeliz"}
                </b>
                <p>
                  {isRtl
                    ? "سوبر فيليز هو عقل بنسل للذكاء الاصطناعي. يساعدك تحوّل أفكارك إلى شغل مضمون."
                    : "SuperFeliz is Pencil's AI mind. It helps you turn your ideas into reliable work."}
                </p>
                <span>
                  {isRtl ? "قابل العائلة" : "Meet the family"}
                  {isRtl ? (
                    <ArrowLeft size={16} strokeWidth={1.6} aria-hidden="true" />
                  ) : (
                    <ArrowRight
                      size={16}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  )}
                </span>
              </div>
            </Link>
          </div>
        </div>

        {/* Front ridge: three blue layers */}
        <svg
          className={styles.wave}
          viewBox="0 0 1440 380"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 300 C160 280 300 290 450 302 C580 312 660 322 720 324 C780 322 860 312 990 302 C1140 290 1280 280 1440 296 L1440 380 L0 380 Z"
            fill="#347aff"
          />
          <path
            d="M0 334 C180 322 330 330 490 340 C620 348 680 354 720 354 C760 354 820 348 950 340 C1110 330 1260 322 1440 332 L1440 380 L0 380 Z"
            fill="#154ee8"
          />
          <path
            d="M0 364 C200 356 400 360 720 368 C1040 360 1240 356 1440 364 L1440 380 L0 380 Z"
            fill="#082e9b"
          />
        </svg>
      </div>

      <div className={styles.copy}>
        <h1 id="feliz-hero-title" className={styles.title}>
          <span className={styles.titleLine}>
            {isRtl ? "عائلة سوبر فيليز" : "Meet SuperFeliz"}{" "}
          </span>
          <span className="block font-light italic text-white/80">
            {isRtl ? "٤ عقول، شات واحد" : "Four minds, one chat."}
          </span>
        </h1>

        <p className={styles.lede}>
          {isRtl
            ? "اختبر فكرة مشروعك، خطّط لبناء تطبيقك أو اكتب محتوى إطلاقه مع فيليز بالعربية أو الإنجليزية."
            : "Test a business idea, plan your app, or draft your launch copy. Chat with PENCIL’s AI family in English or Arabic."}
        </p>

        <div className={styles.buttons}>
          <Link href="/askfeliz" className={styles.primary}>
            {isRtl ? "اسأل فيليز" : "Ask Feliz"}
          </Link>
          <a href="#models" onClick={scrollToModels} className={styles.secondary}>
            {isRtl ? "قابل العائلة" : "Meet the family"}
          </a>
        </div>
      </div>
    </section>
  );
}
