"use client";

import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import styles from "./studio-hero.module.css";

function GlassLayer() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const controller = new AbortController();
    let dispose: (() => void) | undefined;
    const sync = async () => {
      dispose?.();
      dispose = undefined;
      if (motion.matches) return;
      try {
        const { mountGlass } = await import("./studio-glass");
        if (!controller.signal.aborted && !motion.matches && !dispose)
          dispose = mountGlass(el);
      } catch {
        // Keep the CSS scene if WebGL initialization or chunk loading fails.
      }
    };
    void sync();
    motion.addEventListener("change", sync);
    return () => {
      controller.abort();
      motion.removeEventListener("change", sync);
      dispose?.();
    };
  }, []);
  return <div ref={host} className={styles.webgl} />;
}

export function StudioHero({ isRtl }: { isRtl: boolean }) {
  const words = isRtl
    ? ["بتصمّم.", "بتطوّر.", "بتبدع."]
    : ["Design.", "Build.", "Launch."];
  return (
    <section className={styles.hero} aria-labelledby="studio-title">
      <div className={styles.scene} aria-hidden="true">
        <div className={styles.glass} />
        <div className={styles.orb} />
        <div className={styles.light} />
        <GlassLayer />
      </div>
      <div className={styles.content}>
        <h1 id="studio-title" className={styles.title}>
          <span className="sr-only">
            {isRtl
              ? "شوف بنسل بتصمّم، بتطوّر، وبتبدع."
              : "Watch Pencil design, build and launch."}
          </span>
          <span className={styles.intro} aria-hidden="true">
            {isRtl ? "شوف" : "Watch"}
          </span>
          {isRtl ? (
            <span
              className={styles.name}
              aria-hidden="true"
              dir="rtl"
              lang="ar"
            >
              {/* The medial dotless form lets the star supply the noon dot. */}
              <span className={styles.arabicText}>بٮسل</span>
              <svg
                className={styles.spark}
                viewBox="0 0 40 40"
                fill="currentColor"
              >
                <path d="M20 0Q25 15 40 20Q25 25 20 40Q15 25 0 20Q15 15 20 0Z" />
              </svg>
            </span>
          ) : (
            <span
              className={styles.name}
              aria-hidden="true"
              dir="ltr"
              lang="en"
            >
              {Array.from("Pencıl").map((letter, index) => (
                <span
                  key={letter}
                  style={{ animationDelay: `${120 + index * 110}ms` }}
                >
                  {letter}
                  {letter === "ı" && (
                    <svg
                      className={styles.spark}
                      viewBox="0 0 40 40"
                      fill="currentColor"
                    >
                      <path d="M20 0Q25 15 40 20Q25 25 20 40Q15 25 0 20Q15 15 20 0Z" />
                    </svg>
                  )}
                </span>
              ))}
            </span>
          )}
          <span className={styles.words} aria-hidden="true">
            {words.map((word) => (
              <span key={word}>{word}</span>
            ))}
          </span>
        </h1>
        <Button asChild size="lg" variant="primary" className={styles.cta}>
          <a
            href="#studio-intro"
            onClick={(event) => {
              if (
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey
              )
                return;
              const intro = document.getElementById("studio-intro");
              if (!intro) return;
              event.preventDefault();
              intro.scrollIntoView({
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                  .matches
                  ? "instant"
                  : "smooth",
              });
            }}
          >
            {isRtl ? "اتعرّف على بنسل" : "Meet PENCIL"}
            <ArrowRight className="size-5 rtl:rotate-180" aria-hidden="true" />
          </a>
        </Button>
      </div>
    </section>
  );
}
