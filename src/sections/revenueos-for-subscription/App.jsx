"use client";

import { useEffect, useRef, useState } from "react";
import { PencilButton } from "@/components/ui/pencil-button";
import Image from "next/image";
import {
  Layers,
  ShoppingBag,
  Smartphone,
  ChartColumn,
  Bot,
  Check,
  Blocks,
  Workflow,
  Globe,
  Database,
  CodeXml,
  Monitor,
  Cloud,
  MessagesSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/language-context";
import { MARKETPLACE_PRODUCTS } from "@/lib/marketplace/marketplace-data";
import "./style.css";
import { serviceScenes } from "./ServiceScenes";

const categories = [
  {
    id: "platforms",
    labelEn: "Platforms & BMS",
    labelAr: "أنظمة ومنصات الأعمال",
    types: ["platforms", "dashboards"],
  },
  {
    id: "commerce",
    labelEn: "Commerce Engines",
    labelAr: "محركات التجارة والحجز",
    types: ["commerce"],
  },
  {
    id: "apps",
    labelEn: "Mobile Apps & SaaS",
    labelAr: "تطبيقات الجوال وSaaS",
    types: ["apps"],
  },
  {
    id: "ai",
    labelEn: "SuperFeliz AI & Automation",
    labelAr: "سوبر فيليز والذكاء الاصطناعي",
    types: ["ai"],
  },
];
const durations = [7000, 10000, 7000, 10000];
function PencilMark() {
  return (
    <Image
      src="/macosdock/pencil.svg"
      width={88}
      height={88}
      alt=""
      unoptimized
    />
  );
}
function Pixels() {
  let ref = useRef();
  useEffect(() => {
    let c = ref.current,
      ctx = c.getContext("2d"),
      frame,
      last = 0,
      w,
      h,
      a;
    const resize = () => {
      w = c.width = c.parentElement.clientWidth;
      h = c.height = 844;
      a = Array.from(
        { length: Math.ceil(w / 5) * Math.ceil(h / 5) },
        () => Math.random() * 0.7,
      );
    };
    resize();
    let obs = new ResizeObserver(resize);
    obs.observe(c.parentElement);
    function draw(t) {
      if (t - last > 45) {
        let dt = (t - last) / 1000;
        last = t;
        ctx.clearRect(0, 0, w, h);
        let rows = Math.ceil(h / 5);
        for (let i = 0; i < a.length; i++) {
          if (Math.random() < 0.12 * Math.min(dt, 1))
            a[i] = Math.random() * 0.7;
          ctx.fillStyle = `rgba(255,255,255,${a[i]})`;
          ctx.fillRect(Math.floor(i / rows) * 5, (i % rows) * 5, 2, 2);
        }
      }
      frame = requestAnimationFrame(draw);
    }
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (
        entry.isIntersecting &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        frame = requestAnimationFrame(draw);
    });
    visibility.observe(c);
    return () => {
      visibility.disconnect();
      cancelAnimationFrame(frame);
      obs.disconnect();
    };
  }, []);
  return (
    <div className="pixels">
      <canvas ref={ref} />
    </div>
  );
}
function Stat({ value, prefix = "", suffix, label }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    let frame = 0,
      first = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (first) {
          first = false;
          if (
            entry.boundingClientRect.top < innerHeight &&
            entry.boundingClientRect.bottom > 0
          ) {
            io.disconnect();
            return;
          }
        }
        if (entry.isIntersecting) {
          io.disconnect();
          if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
          let start;
          setShown(0);
          const animate = (time) => {
            start ??= time;
            const p = Math.min(1, (time - start) / 750);
            setShown(Math.round(value * (1 - (1 - p) ** 3)));
            if (p < 1) frame = requestAnimationFrame(animate);
          };
          frame = requestAnimationFrame(animate);
        }
      },
      { rootMargin: "-10% 0px -10% 0px" },
    );
    io.observe(ref.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);
  return (
    <div className="stat" ref={ref}>
      <p className="number">
        <span className="reserve">
          {prefix}
          {value}
          {suffix}
        </span>
        <span className="count">
          {prefix}
          {shown}
          {suffix}
        </span>
      </p>
      <p className="label">{label}</p>
    </div>
  );
}
function Showcase({ ar }) {
  const [tab, setTab] = useState(0);
  const [manual, setManual] = useState(false);
  const [selected, setSelected] = useState(0);
  const swipe = useRef(null);
  const buttons = useRef([]);
  const products = MARKETPLACE_PRODUCTS.filter((p) =>
    categories[tab].types.includes(p.category),
  );
  const product = products[selected];
  const select = (i) => {
    setManual(true);
    setSelected(0);
    setTab((i + categories.length) % categories.length);
  };
  useEffect(() => {
    if (manual || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const timer = setTimeout(
      () => setTab((t) => (t + 1) % categories.length),
      durations[tab],
    );
    return () => clearTimeout(timer);
  }, [tab, manual]);
  const direction = ar ? -1 : 1;
  return (
    <div className="showcase" style={{ "--duration": durations[tab] + "ms" }}>
      <div
        className="tablist"
        role="tablist"
        aria-label={ar ? "فئات الحلول" : "Solution categories"}
      >
        {categories.map((c, i) => (
          <Button
            ref={(el) => {
              buttons.current[i] = el;
            }}
            variant="ghost"
            key={c.id}
            role="tab"
            id={"category-" + c.id}
            aria-controls="solution-panel"
            tabIndex={tab === i ? 0 : -1}
            aria-selected={tab === i}
            className={tab === i ? "active" : ""}
            onClick={() => select(i)}
            onKeyDown={(e) => {
              if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
              e.preventDefault();
              const next =
                (i +
                  (e.key === "ArrowRight" ? direction : -direction) +
                  categories.length) %
                categories.length;
              select(next);
              buttons.current[next].focus();
            }}
          >
            {ar ? c.labelAr : c.labelEn}
            {tab === i && <i className={manual ? "full" : "progress"} />}
          </Button>
        ))}
      </div>
      <div
        className="panel"
        role="tabpanel"
        id="solution-panel"
        aria-labelledby={"category-" + categories[tab].id}
        onPointerDown={(e) => {
          if (e.pointerType === "touch")
            swipe.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerUp={(e) => {
          const p = swipe.current;
          if (
            p &&
            Math.abs(e.clientX - p.x) > 40 &&
            Math.abs(e.clientX - p.x) > Math.abs(e.clientY - p.y) * 2
          )
            select(tab + (e.clientX < p.x ? direction : -direction));
          swipe.current = null;
        }}
      >
        <div className="windows" key={tab}>
          <div className="agent">
            <div className="agent-head">
              {ar ? "حلول بنسل" : "PENCIL Marketplace"}
              <span>
                <i />
                {products.length}
              </span>
            </div>
            {products.map((p, i) => (
              <Button
                variant="ghost"
                key={p.slug}
                aria-pressed={i === selected}
                onClick={() => {
                  setManual(true);
                  setSelected(i);
                }}
              >
                {ar ? p.nameAr : p.nameEn}
              </Button>
            ))}
          </div>
          {product ? (
            <article className="dashboard" key={product.slug}>
              <div className="dashboard-head">
                <span className="mark">
                  <PencilMark />
                </span>
                {ar ? product.typeAr : product.typeEn}
              </div>
              <div className="detail">
                <div>
                  <h2 className="font-normal tracking-tight leading-[1.14]">
                    {ar ? product.nameAr : product.nameEn}
                  </h2>
                  <p>{ar ? product.taglineAr : product.taglineEn}</p>
                  <PencilButton
                    href={"/marketplace/" + product.slug}
                    prefetch={false}
                    variant="primary"
                    hoverLabel={ar ? "عرض التفاصيل ←" : "View details →"}
                  >
                    {ar ? "استكشف الحل" : "Explore system"}
                  </PencilButton>
                </div>
                <Image
                  src={
                    product.category === "apps"
                      ? "/services/mobile-apps-saas.jpg"
                      : product.imageSrc.replace(
                          "/business-sectors/",
                          "/sectors/",
                        )
                  }
                  width={340}
                  height={270}
                  unoptimized
                  alt=""
                />
              </div>
              <ul>
                {(ar ? product.capabilitiesAr : product.capabilitiesEn)
                  .slice(0, 3)
                  .map((item) => (
                    <li key={item}>
                      <Check size={16} />
                      {item}
                    </li>
                  ))}
              </ul>
            </article>
          ) : (
            <p>
              {ar ? "لا توجد حلول في هذه الفئة" : "No systems in this category"}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function Scale({ ar }) {
  const tiles = [
    Globe,
    Layers,
    Workflow,
    Cloud,
    Monitor,
    Smartphone,
    ShoppingBag,
    PencilMark,
    Bot,
    Database,
    Blocks,
    CodeXml,
    ChartColumn,
    MessagesSquare,
    Layers,
  ];
  return (
    <section
      className="scale"
      onPointerMove={(e) => {
        const el = e.currentTarget,
          r = el.getBoundingClientRect();
        el.style.setProperty("--x", e.clientX - r.left + "px");
        el.style.setProperty("--y", e.clientY - r.top + "px");
      }}
    >
      <div className="container-custom">
        <div className="tiles" aria-hidden="true">
          {tiles.map((Icon, i) => (
            <span key={i}>
              <Icon />
            </span>
          ))}
        </div>
        <h2 className="text-4xl font-normal leading-[110%] tracking-tight text-white sm:text-5xl lg:text-6xl">
          {ar ? "منصات أعمال ومحركات تجارة" : "Platforms, commerce"}
          <br />
          <span className="font-light italic text-white/80">
            {ar ? "وذكاء اصطناعي من بنسل" : "and AI by PENCIL"}
          </span>
        </h2>
        <div className="stats">
          <Stat
            value={MARKETPLACE_PRODUCTS.length}
            label={ar ? "أنظمة رقمية" : "Digital systems"}
          />
          <Stat
            value={categories.length}
            label={ar ? "فئات الحلول" : "Solution categories"}
          />
          <Stat
            value={
              new Set(MARKETPLACE_PRODUCTS.flatMap((p) => p.techStack)).size
            }
            label={ar ? "تقنيات مستخدمة" : "Technologies used"}
          />
          <Stat value={3} label={ar ? "طرق للتنفيذ" : "Delivery options"} />
        </div>
      </div>
    </section>
  );
}

const services = [
  {
    titleEn: "Brand Identity & Design",
    titleAr: "الهوية البصرية والعلامة التجارية",
    descriptionEn:
      "Complete brand ecosystems, typography systems, vector guidelines & design tokens.",
    descriptionAr:
      "بناء استراتيجيات الهوية، منظومات الخطوط، دلائل التصميم، والمطبوعات.",
    Scene: serviceScenes.brand,
    href: "/services/brand-identity",
  },
  {
    titleEn: "Marketing & Growth Engines",
    titleAr: "أنظمة النمو والتسويق الرقمي",
    descriptionEn:
      "Conversion funnel optimization, telemetry tracking, technical SEO, and analytics pipelines.",
    descriptionAr:
      "أقماع البيع والتحويل، أدوات قياس رحلة العميل، وتحسين محركات البحث التقني.",
    Scene: serviceScenes.campaign,
    href: "/services/marketing-growth",
  },
  {
    titleEn: "Cloud & DevOps Infrastructure",
    titleAr: "البنية السحابية وإدارة الخوادم",
    descriptionEn:
      "Zero-downtime serverless architecture, 24/7 telemetry monitoring, CDN caching & backups.",
    descriptionAr:
      "سيرفرات سحابية مرنة، حماية ومراقبة مستمرة على مدار الساعة، ونسخ احتياطي فوري.",
    Scene: serviceScenes.hosting,
    href: "/services/hosting-cloud",
  },
];
function MoreServices({ ar }) {
  const [active, setActive] = useState(0);
  const ActiveScene = services[active].Scene;
  const [paused, setPaused] = useState(false);
  const [manual, setManual] = useState(false);
  const start = useRef(null);
  const choose = (i) => {
    setActive(i);
    setManual(true);
  };
  return (
    <section
      className="more-services container-custom"
      aria-labelledby="more-title"
    >
      <h2
        id="more-title"
        className="text-4xl sm:text-5xl lg:text-6xl text-neutral-900 tracking-tight leading-[110%]"
      >
        {ar ? "خدمات تدعم" : "Services for"}
        <br />
        <span className="italic font-light text-neutral-500">
          {ar ? "نمو مشروعك" : "your next step"}
        </span>
      </h2>
      <div
        className="more-track"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onTouchStart={(e) => {
          start.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          const delta = e.changedTouches[0].clientX - start.current;
          if (Math.abs(delta) > 40)
            choose((active + (delta < 0 ? 1 : -1) * (ar ? -1 : 1) + 3) % 3);
        }}
      >
        <div
          className="service-mobile-scene"
          data-expanded="true"
          aria-hidden="true"
        >
          <span key={active} className="service-scene">
            <ActiveScene ar={ar} />
          </span>
        </div>
        {services.map((item, i) => (
          <article key={item.href} data-expanded={i === active}>
            <Button
              variant="ghost"
              className="service-art"
              aria-expanded={i === active}
              onClick={() => choose(i)}
              aria-label={ar ? item.titleAr : item.titleEn}
            >
              <span className="service-scene" aria-hidden="true">
                <item.Scene ar={ar} />
              </span>
              <span className="service-tab-label">
                {ar ? item.titleAr : item.titleEn}
              </span>
            </Button>
            <div className="service-line">
              {active === i && !manual && (
                <i
                  style={{ animationPlayState: paused ? "paused" : "running" }}
                  onAnimationEnd={() => setActive((i + 1) % 3)}
                />
              )}
            </div>
            <h3>{ar ? item.titleAr : item.titleEn}</h3>
            {active === i && (
              <div className="service-info">
                <p>{ar ? item.descriptionAr : item.descriptionEn}</p>
                <PencilButton
                  href={item.href}
                  variant="primary"
                  hoverLabel={ar ? "اعرف المزيد ←" : "Learn more →"}
                >
                  {ar ? "استكشف الخدمة" : "Explore service"}
                </PencilButton>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
export default function App() {
  const ar = useLanguage().locale === "ar";
  return (
    <main id="revenue-hero">
      <div className="hero-copy container-custom">
        <a href="#shop-catalog" className="market-label">
          <b>PENCIL</b>
          {ar ? "المتجر الرقمي" : "Digital Marketplace"}
          <span>›</span>
        </a>
        <div className="intro">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl text-neutral-900 tracking-tight leading-[110%]">
            {ar ? "اكتشف" : "Find your next"}
            <br />
            <span className="italic font-light text-neutral-500">
              {ar ? "نظامك" : "business"}
              <span className="hero-icon">
                <PencilMark />
              </span>
              {ar ? "القادم" : "system"}
            </span>
          </h1>
          <div className="intro-right">
            <p>
              {ar
                ? "صُنعت بأيدي بنسل. جاهزة للاستخدام، التخصيص، أو التوسع. أنظمة أعمال رقمية، وكلاء ذكاء اصطناعي، ومحركات تجارة جاهزة للإطلاق الفوري."
                : "Built by Pencil. Ready to use, customize, or scale. Production-ready digital systems, neural AI agents, and commerce engines."}
            </p>
            <div className="hero-actions">
              <PencilButton
                href="#shop-catalog"
                variant="primary"
                size="default"
                className="font-bold shadow-md hover:shadow-lg"
                hoverLabel={ar ? "تصفح الأنظمة ←" : "View systems →"}
              >
                {ar ? "استكشف الحلول" : "Explore systems"}
              </PencilButton>
              <PencilButton
                href="#delivery"
                variant="white"
                size="default"
                className="font-bold border-neutral-300 bg-white hover:border-neutral-900 text-neutral-900 shadow-2xs"
                hoverLabel={ar ? "اختر مسارك ←" : "See options →"}
              >
                {ar ? "طرق التنفيذ" : "How it works"}
              </PencilButton>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-band" id="shop-catalog">
        <div className="aurora" />
        <Pixels />
        <div className="notch">
          <svg
            viewBox="0 0 63.436 49.48"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 0C10.626 0 20.459 5.621 25.851 14.777L37.585 34.703C42.977 43.859 52.81 49.48 63.436 49.48V0Z" />
          </svg>
          <p dir={ar ? "rtl" : "ltr"}>
            <Image
              src="/macosdock/superfeliz.svg"
              width={26}
              height={26}
              alt=""
              unoptimized
            />
            <span>
              {ar ? "ابنِ نظامك مع بنسل و" : "Build with PENCIL & "}
              <strong>{ar ? "سوبرفيليز" : "SuperFeliz"}</strong>
            </span>
          </p>
          <svg
            viewBox="0 0 64.584 49.48"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0 49.48C10.202 49.48 19.704 44.296 25.226 35.717L39.358 13.763C44.88 5.184 54.382 0 64.584 0H0Z" />
          </svg>
        </div>
        <div className="art container-custom">
          <Showcase ar={ar} />
        </div>
        <div className="hero-fade" />
      </div>
      <Scale ar={ar} />
      <MoreServices ar={ar} />
    </main>
  );
}
