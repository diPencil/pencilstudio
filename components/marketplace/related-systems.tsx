"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { MarketplaceProduct } from "@/lib/marketplace/marketplace-data";
import { productStories } from "@/lib/marketplace/product-stories";
import { illustrations } from "./related-illustrations";
import "./related-systems.css";

type Props = { products: MarketplaceProduct[]; ar: boolean };

export function RelatedSystems({ products, ar }: Props) {
  const space = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const scroll = useRef({ start: 0, max: 0, pinned: false, reduced: false });
  const drag = useRef<{ x: number; start: number } | null>(null);
  const [edges, setEdges] = useState({ first: true, last: false });
  const sign = ar ? -1 : 1;

  const go = useCallback(
    (target: number, animate = true) => {
      const model = scroll.current;
      const x = Math.max(0, Math.min(target, model.max));
      const behavior = animate && !model.reduced ? "smooth" : "instant";
      if (model.pinned) window.scrollTo({ top: model.start + 2 * x, behavior });
      else rail.current?.scrollTo({ left: sign * x, behavior });
    },
    [sign],
  );
  useEffect(() => {
    const outer = space.current,
      content = pin.current,
      row = rail.current;
    if (!outer || !content || !row) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const model = scroll.current;
    function sync() {
      if (model.pinned && row)
        row.scrollLeft =
          sign *
          Math.max(0, Math.min(model.max, (window.scrollY - model.start) / 2));
    }
    function measure() {
      if (!outer || !content || !row) return;
      const height = content.offsetHeight;
      const top = Math.max(80, (window.innerHeight - height) / 2 + 32);
      model.max = Math.max(0, row.scrollWidth - row.clientWidth);
      model.reduced = reduced.matches;
      model.pinned =
        window.innerWidth >= 1024 &&
        height + 90 <= window.innerHeight &&
        model.max > 0 &&
        !model.reduced;
      row.toggleAttribute("data-pinned", model.pinned);
      content.style.position = model.pinned ? "sticky" : "relative";
      content.style.top = model.pinned ? top + "px" : "0";
      outer.style.height = model.pinned
        ? height + 2 * model.max + "px"
        : "auto";
      model.start = outer.getBoundingClientRect().top + window.scrollY - top;
      sync();
      const pos = Math.abs(row.scrollLeft);
      setEdges({ first: pos < 1, last: pos >= model.max - 1 });
    }
    function wheel(e: WheelEvent) {
      if (!model.pinned || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      go(Math.abs(row?.scrollLeft ?? 0) + sign * e.deltaX, false);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(content);
    observer.observe(row);
    reduced.addEventListener("change", measure);
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", measure);
    row.addEventListener("wheel", wheel, { passive: false });
    measure();
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", measure);
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", measure);
      row.removeEventListener("wheel", wheel);
    };
  }, [sign, go]);

  function step(direction: number) {
    const row = rail.current;
    if (row?.firstElementChild)
      go(
        Math.abs(row.scrollLeft) +
          direction * (row.firstElementChild.clientWidth + 12),
      );
  }
  if (!products.length) return null;
  return (
    <section className="related-systems" aria-labelledby="related-title">
      <div ref={space}>
        <div className="related-pin" ref={pin}>
          <div className="section-heading">
            <div className="heading-copy">
              <Link
                href="/marketplace"
                className="mb-4 inline-block text-sm font-semibold text-[#2057ff] hover:underline"
              >
                {ar ? "متجر بنسل" : "PENCIL Marketplace"}
              </Link>
              <h2
                id="related-title"
                className={ar ? "text-4xl font-normal leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl" : "text-3xl font-normal leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl"}
              >
                {ar ? "أنظمة" : "Related"}{" "}
                <em className="font-light text-neutral-500">
                  {ar ? "أخرى" : "systems"}
                </em>
              </h2>
            </div>
            <div className="intro">
              <p>
                {ar
                  ? "استكشف طريقة عمل كل نظام، وقارن بين إمكانياته ومدة تنفيذه."
                  : "Explore how each system works, what it includes and how long it takes to launch."}
              </p>
              <div className="controls">
                <Button
                  variant="outline"
                  size="icon"
                  disabled={edges.first}
                  aria-label={ar ? "الأنظمة السابقة" : "Previous systems"}
                  onClick={() => step(-1)}
                >
                  {ar ? <ArrowRight /> : <ArrowLeft />}
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  disabled={edges.last}
                  aria-label={ar ? "الأنظمة التالية" : "Next systems"}
                  onClick={() => step(1)}
                >
                  {ar ? <ArrowLeft /> : <ArrowRight />}
                </Button>
              </div>
            </div>
          </div>
          <div
            className="rail"
            ref={rail}
            onScroll={(event) => {
              const pos = Math.abs(event.currentTarget.scrollLeft);
              const first = pos < 1,
                last = pos >= scroll.current.max - 1;
              if (first !== edges.first || last !== edges.last)
                setEdges({ first, last });
            }}
            onPointerDown={(e) => {
              if (
                e.button !== 0 ||
                (!scroll.current.pinned && e.pointerType === "touch")
              )
                return;
              drag.current = {
                x: e.clientX,
                start: Math.abs(e.currentTarget.scrollLeft),
              };
            }}
            onPointerMove={(e) => {
              const d = drag.current;
              if (!d || !e.buttons) return;
              const delta = (d.x - e.clientX) * sign;
              if (Math.abs(delta) > 5) {
                e.currentTarget.setPointerCapture(e.pointerId);
                e.currentTarget.dataset.dragging = "";
                go(d.start + delta, false);
              }
            }}
            onPointerCancel={(e) => {
              drag.current = null;
              delete e.currentTarget.dataset.dragging;
            }}
            onPointerUp={(e) => {
              delete e.currentTarget.dataset.dragging;
              drag.current = null;
            }}
          >
            {products.map((item, i) => {
              const Art = illustrations[i % illustrations.length];
              const story = productStories[item.slug]?.[ar ? "ar" : "en"];
              return (
                <Link
                  key={item.slug}
                  className={"role-card card-" + i}
                  href={"/marketplace/" + item.slug}
                  draggable={false}
                  onPointerMove={(e) => {
                    const card = e.currentTarget,
                      rect = card.getBoundingClientRect();
                    card.style.setProperty(
                      "--glow-x",
                      e.clientX - rect.left + "px",
                    );
                    card.style.setProperty(
                      "--glow-y",
                      e.clientY - rect.top + "px",
                    );
                  }}
                  onFocus={(e) => {
                    const row = rail.current;
                    if (
                      !row ||
                      !e.currentTarget.matches(":focus-visible") ||
                      window.innerWidth < 640
                    )
                      return;
                    const card = e.currentTarget.getBoundingClientRect(),
                      bounds = row.getBoundingClientRect();
                    if (
                      card.left < bounds.left + 1 ||
                      card.right > bounds.right - 1
                    )
                      go(i * (card.width + 12));
                  }}
                >
                  <div className="card-lift">
                    <div className="card-background" />
                    <div className="illustration-window" dir="ltr">
                      <div className="art">
                        <Art />
                      </div>
                    </div>
                    <span className="link-arrow">
                      <ArrowUpRight />
                    </span>
                    <h3 className="role-title">
                      {ar ? item.nameAr : item.nameEn}
                    </h3>
                    <p className="role-description">
                      {story?.focus ?? (ar ? item.taglineAr : item.taglineEn)}
                    </p>
                    <span className="relative mt-2 text-xs font-medium text-[#2057ff]">
                      {ar ? item.deliveryDaysAr : item.deliveryDaysEn}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
