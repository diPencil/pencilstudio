"use client";

import { useEffect, useRef, useState } from "react";
import { PencilButton } from "@/components/ui/pencil-button";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/language-context";
import { createWall } from "./feliz-wall";
import styles from "./feliz-wall.module.css";

export function SuperFelizCinematicSection() {
  const { locale } = useLanguage();
  const ar = locale === "ar";
  const canvas = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(true);
  const [visible, setVisible] = useState(false);
  const [motion, setMotion] = useState<((run: boolean) => void) | null>(null);
  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const controller = new AbortController();
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(reduced.matches);
    sync();
    reduced.addEventListener("change", sync, { signal: controller.signal });
    let started = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const inView = entry.intersectionRatio >= 0.12;
        setVisible(inView);
        if (!inView || started) return;
        started = true;
        createWall(el, controller.signal)
          .then((run) => {
            if (run && !controller.signal.aborted) setMotion(() => run);
          })
          .catch(() => {
            el.hidden = true;
          });
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => {
      controller.abort();
      observer.disconnect();
    };
  }, []);
  useEffect(() => motion?.(visible && !paused), [motion, paused, visible]);
  const label = paused
    ? ar
      ? "تشغيل حركة الصور"
      : "Play collage"
    : ar
      ? "إيقاف حركة الصور"
      : "Pause collage";
  return (
    <section
      className={styles.wall}
      id="super-feliz"
      aria-labelledby="feliz-title"
      dir={ar ? "rtl" : "ltr"}
    >
      <canvas ref={canvas} aria-hidden="true" />
      <div className={styles.copy}>
        <div className={styles.kicker}>
          {ar ? "ذكاء اصطناعي لأعمالك" : "Autonomous Business AI"}
        </div>
        <h2
          id="feliz-title"
          className="my-4 text-4xl sm:text-5xl lg:text-6xl text-neutral-900 tracking-tight leading-[110%] rtl:leading-[125%] rtl:tracking-normal"
        >
          {ar ? "تعرّف على" : "Meet"}
          <br />
          <span className="italic font-light text-neutral-500">
            {ar ? "سوبر فيليز" : "SuperFeliz"}
          </span>
        </h2>
        <p>
          {ar
            ? "حوّل أفكارك إلى خطة تنفيذ واضحة، وأتمت مهام فريقك، وابنِ أنظمة رقمية تناسب شغلك."
            : "Turn a rough brief into an action plan, automate everyday tasks and build digital systems with your AI business agent."}
        </p>
        <div className={styles.actions}>
          <PencilButton href="/superfeliz" iconColor="white">
            {ar ? "اكتشف سوبر فيليز" : "Explore SuperFeliz"}
          </PencilButton>
          <PencilButton href="/askfeliz" variant="outline" iconColor="original">
            {ar ? "اسأل فيليز" : "Ask Feliz"}
          </PencilButton>
        </div>
      </div>
      {motion && (
        <Button
          size="icon"
          aria-label={label}
          onClick={() => setPaused(!paused)}
          className={styles.pause}
        >
          {paused ? <Play /> : <Pause />}
        </Button>
      )}
    </section>
  );
}
