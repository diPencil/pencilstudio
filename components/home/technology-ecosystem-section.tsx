"use client"

import * as React from "react"
import { CodeXml, Lightbulb, ListChecks, PackageCheck, PenTool } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/components/language-context"
import { cn } from "@/lib/utils"
import Image from "next/image"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import styles from "./technology-tags.module.css"
import { PencilButton } from "@/components/ui/pencil-button"

export type TechCategory = "all" | "frontend" | "backend" | "cloud" | "data"

export interface TechItem {
  name: string
  src: string
  category: TechCategory
  roleEn: string
  roleAr: string
  tagEn: string
  tagAr: string
}

const stages = [
  ["eco.idea", Lightbulb],
  ["eco.plan", ListChecks],
  ["eco.design", PenTool],
  ["eco.build", CodeXml],
  ["eco.delivery", PackageCheck],
] as const

const ALL_TECHS: TechItem[] = [
  {
    name: "Next.js",
    src: "/technologies/next-js.svg",
    category: "frontend",
    roleEn:
      "React framework engineered for Edge SSR, dynamic routing, and instant hydration.",
    roleAr:
      "إطار عمل رياكت المتطور للريندر السريع والتطبيقات الحديثة بأعلى سرعة.",
    tagEn: "Core Framework",
    tagAr: "إطار العمل الأساسي",
  },
  {
    name: "React",
    src: "/technologies/react.svg",
    category: "frontend",
    roleEn:
      "Declarative component-driven UI architecture with memoized state flows.",
    roleAr: "بناء واجهات مستخدم تفاعلية مقسمة لمكونات ذكية وعالية الكفاءة.",
    tagEn: "UI Library",
    tagAr: "مكتبة الواجهات",
  },
  {
    name: "TypeScript",
    src: "/technologies/typescript.svg",
    category: "frontend",
    roleEn:
      "Strict end-to-end static typing eliminating runtime bugs across the entire stack.",
    roleAr: "أمان نوعي شامل يمنع الأخطاء البرمجية قبل إطلاق النظام في الإنتاج.",
    tagEn: "Language",
    tagAr: "لغة التطوير",
  },
  {
    name: "Python",
    src: "/technologies/python.svg",
    category: "backend",
    roleEn:
      "Powering autonomous AI pipelines, predictive models, and high-performance microservices.",
    roleAr: "تشغيل مسارات الذكاء الاصطناعي ومعالجة البيانات والخدمات السحابية.",
    tagEn: "AI & Backend",
    tagAr: "ذكاء اصطناعي وخوادم",
  },
  {
    name: "Node.js",
    src: "/technologies/node-js.svg",
    category: "backend",
    roleEn:
      "Asynchronous non-blocking runtime handling massive concurrent connections.",
    roleAr: "خوادم فائقة السرعة للتعامل مع آلاف الاتصالات المتزامنة واللحظية.",
    tagEn: "Runtime",
    tagAr: "بيئة تشغيل خوادم",
  },
  {
    name: "Tailwind CSS",
    src: "/technologies/tailwind.svg",
    category: "frontend",
    roleEn:
      "Zero-runtime atomic design tokens delivering micro-optimized stylesheet bundles.",
    roleAr: "تصميم عصري فائق الخفة بدون أي استهلاك زائد لذاكرة المتصفح.",
    tagEn: "Design System",
    tagAr: "نظام التصميم",
  },
  {
    name: "Docker",
    src: "/technologies/docker.svg",
    category: "cloud",
    roleEn:
      "Containerized reproducible builds ensuring zero environment drift in production.",
    roleAr: "حاويات برمجية معزولة تضمن تطابق بيئة العمل والسيرفر بنسبة 100%.",
    tagEn: "Containers",
    tagAr: "حاويات رقمية",
  },
  {
    name: "AWS",
    src: "/technologies/aws-ec2.svg",
    category: "cloud",
    roleEn:
      "Multi-zone cloud infrastructure engineered for 99.99% high availability.",
    roleAr: "سيرفرات سحابية موزعة دولياً تضمن استقرار وتشغيل دائم دون انقطاع.",
    tagEn: "Cloud Infra",
    tagAr: "بنية سحابية",
  },
  {
    name: "PostgreSQL",
    src: "/technologies/postgresql.svg",
    category: "data",
    roleEn:
      "Enterprise ACID relational engine with JSONB indexes and resilient replication.",
    roleAr:
      "قاعدة بيانات علائقية متينة تدعم التعاملات المالية والبيانات الكبيرة بأعلى أمان.",
    tagEn: "Relational DB",
    tagAr: "قاعدة بيانات علائقية",
  },
  {
    name: "Vue.js",
    src: "/technologies/vue-js.svg",
    category: "frontend",
    roleEn:
      "Progressive reactive frontend framework built for high-performance dashboards.",
    roleAr: "إطار عمل تقدمي مرن لبناء الواجهات السريعة ولوحات التحكم.",
    tagEn: "Frontend",
    tagAr: "واجهات تفاعلية",
  },
  {
    name: "NestJS",
    src: "/technologies/nest-js.svg",
    category: "backend",
    roleEn:
      "Enterprise-grade TypeScript architecture structured for scalable microservices.",
    roleAr: "معمارية مايكروسيرفس منظمة ومحصنة خصيصاً للمؤسسات الكبرى.",
    tagEn: "Enterprise Backend",
    tagAr: "خوادم مؤسسية",
  },
  {
    name: "JavaScript",
    src: "/technologies/javascript.svg",
    category: "frontend",
    roleEn:
      "Modern ECMAScript standard driving interactive clients and server execution.",
    roleAr: "المعيار العالمي المشغل للواجهات التفاعلية والعمليات البرمجية.",
    tagEn: "Core Language",
    tagAr: "لغة أساسية",
  },
  {
    name: "Laravel",
    src: "/technologies/laravel.svg",
    category: "backend",
    roleEn:
      "Robust backend system with elegant queues, authentication, and database migrations.",
    roleAr: "إطار متكامل لبناء بوابات الشركات والأنظمة الإدارية الآمنة.",
    tagEn: "Full-Stack",
    tagAr: "نظام شامل",
  },
  {
    name: "MongoDB",
    src: "/technologies/mongodb.svg",
    category: "data",
    roleEn:
      "High-throughput document store designed for unstructured dynamic schemas.",
    roleAr: "تخزين مستندي مرن للبيانات السريعة والتحليلات الحية المتغيرة.",
    tagEn: "NoSQL DB",
    tagAr: "قاعدة بيانات NoSQL",
  },
  {
    name: "FastAPI",
    src: "/technologies/fastapi.svg",
    category: "backend",
    roleEn:
      "High-speed ASGI Python API gateways with automated OpenAPI documentation.",
    roleAr:
      "بوابات برمجية فائقة السرعة مبنية على بايثون الحديث للذكاء الاصطناعي.",
    tagEn: "API Gateway",
    tagAr: "بوابات ربط سريعة",
  },
  {
    name: "Redis",
    src: "/technologies/redis.svg",
    category: "data",
    roleEn:
      "In-memory caching delivering sub-millisecond query responses and rate-limiting.",
    roleAr: "ذاكرة كاش فائقة السرعة تسلم الاستجابة بأقل من أجزاء من الثانية.",
    tagEn: "In-Memory Cache",
    tagAr: "كاش لحظي",
  },
  {
    name: "GraphQL",
    src: "/technologies/graphql.svg",
    category: "backend",
    roleEn:
      "Declarative type-safe API queries fetching exact data payloads without over-fetching.",
    roleAr: "استعلام دقيق للبيانات يجلب فقط ما تحتاجه الواجهة دون أي هدر.",
    tagEn: "Query Language",
    tagAr: "لغة استعلام",
  },
  {
    name: "Django",
    src: "/technologies/django.svg",
    category: "backend",
    roleEn:
      "Secure, battery-included Python framework for mission-critical enterprise systems.",
    roleAr: "إطار عمل محمي ومجهز بأعلى معايير الأمان المؤسسية للشركات.",
    tagEn: "Backend",
    tagAr: "خوادم متينة",
  },
  {
    name: "Firebase",
    src: "/technologies/firebase.svg",
    category: "cloud",
    roleEn:
      "Real-time database sync, push notification streams, and serverless functions.",
    roleAr: "مزامنة لحظية وتكامل مباشر مع تطبيقات الموبايل والإشعارات.",
    tagEn: "Realtime Cloud",
    tagAr: "سحابة لحظية",
  },
  {
    name: "MySQL",
    src: "/technologies/mysql.svg",
    category: "data",
    roleEn:
      "Proven relational database engine powering high-volume online commerce.",
    roleAr: "محرك قواعد بيانات مجرب للمتاجر وأنظمة البيع الكبرى.",
    tagEn: "SQL Database",
    tagAr: "قاعدة بيانات SQL",
  },
  {
    name: "Angular",
    src: "/technologies/angular.svg",
    category: "frontend",
    roleEn:
      "Structured TypeScript framework for large-scale enterprise single-page platforms.",
    roleAr: "منظومة متكاملة للتطبيقات المؤسسية الضخمة والشاشات المعقدة.",
    tagEn: "Enterprise Web",
    tagAr: "منصات شركات",
  },
  {
    name: "Git",
    src: "/technologies/git.svg",
    category: "cloud",
    roleEn:
      "Distributed version control with automated CI/CD deployment pipelines.",
    roleAr: "إدارة الإصدارات البرمجية وأتمتة النشر المستمر لكود آمن ومستقر.",
    tagEn: "Version Control",
    tagAr: "إدارة الأكواد",
  },
  {
    name: "REST API",
    src: "/technologies/rest-api.svg",
    category: "backend",
    roleEn:
      "Standardized web protocols connecting payment processors, ERPs, and cloud webhooks.",
    roleAr:
      "واجهات برمجية قياسية لربط بوابات الدفع وأنظمة الـ ERP والخدمات السحابية.",
    tagEn: "Web Protocol",
    tagAr: "بروتوكول ويب",
  },
  {
    name: "ASP.NET",
    src: "/technologies/aspnet.svg",
    category: "backend",
    roleEn:
      "High-performance Microsoft cloud backends for resilient enterprise operations.",
    roleAr: "خوادم مايكروسوفت المؤسسية فائقة السرعة والأمان للبيانات الحساسة.",
    tagEn: "Enterprise Backend",
    tagAr: "أنظمة مؤسسية",
  },
  {
    name: "Ruby on Rails",
    src: "/technologies/rails.svg",
    category: "backend",
    roleEn:
      "Convention-over-configuration rapid SaaS product development engine.",
    roleAr: "بناء تطبيقات الساس والمنصات بسرعة قياسية وموثوقية عالية.",
    tagEn: "SaaS Framework",
    tagAr: "إطار منصات SaaS",
  },
  {
    name: "PHP",
    src: "/technologies/php.svg",
    category: "backend",
    roleEn:
      "Modern server-side language running scalable portals and commerce engines.",
    roleAr:
      "لغة خوادم الويب المجربة التي تشغل ملايين الأنظمة والمتاجر العالمية.",
    tagEn: "Server Language",
    tagAr: "لغة خوادم",
  },
  {
    name: "Redux",
    src: "/technologies/redux.svg",
    category: "frontend",
    roleEn:
      "Predictable centralized state container for deterministic application flows.",
    roleAr: "إدارة دقيقة وموحدة لحالة التطبيقات الكبيرة والمعقدة.",
    tagEn: "State Container",
    tagAr: "إدارة البيانات",
  },
  {
    name: "Sass",
    src: "/technologies/sass.svg",
    category: "frontend",
    roleEn:
      "Modular styling architecture enabling dynamic brand-wide color tokens.",
    roleAr: "هيكلة متقدمة للتصميم والألوان الموحدة على مستوى الهوية الكاملة.",
    tagEn: "Style Preprocessor",
    tagAr: "معالجة التصميم",
  },
  {
    name: "Bootstrap",
    src: "/technologies/bootstrap.svg",
    category: "frontend",
    roleEn:
      "Fast responsive grid layouts engineered for operational administration consoles.",
    roleAr: "شبكات تجاوب سريعة للوحات التحكم الإدارية والشاشات المختلفة.",
    tagEn: "Grid System",
    tagAr: "شبكات العرض",
  },
  {
    name: "SuperFeliz",
    src: "/technologies/superfeliz.svg",
    category: "backend",
    roleEn:
      "Turn a project brief into a plan for your team, in Arabic or English.",
    roleAr: "حوّل وصف مشروعك لخطة لفريقك بالعربي أو الإنجليزي.",
    tagEn: "Business AI",
    tagAr: "ذكاء الأعمال",
  },
  {
    name: "Flutter",
    src: "/technologies/flutter.svg",
    category: "frontend",
    roleEn: "Build Android and iOS screens from one Dart codebase.",
    roleAr: "طوّر شاشات أندرويد وiOS من نفس الكود باستخدام Dart.",
    tagEn: "Mobile apps",
    tagAr: "تطبيقات الموبايل",
  },
  {
    name: "Swift",
    src: "/technologies/swift.svg",
    category: "frontend",
    roleEn: "Build native apps that use iPhone and iPad features.",
    roleAr: "طوّر تطبيقات تستفيد من إمكانيات آيفون وآيباد مباشرة.",
    tagEn: "iOS apps",
    tagAr: "تطبيقات آبل",
  },
  {
    name: "Kotlin",
    src: "/technologies/kotlin.svg",
    category: "frontend",
    roleEn: "Create native Android apps with access to device features.",
    roleAr: "ابنِ تطبيقات أندرويد تتعامل مباشرة مع إمكانيات الجهاز.",
    tagEn: "Android apps",
    tagAr: "تطبيقات أندرويد",
  },
  {
    name: "WordPress",
    src: "/technologies/wordpress.svg",
    category: "backend",
    roleEn: "Give editors control over pages, articles and media.",
    roleAr: "خلّي فريق التحرير يدير الصفحات والمقالات والملفات بنفسه.",
    tagEn: "Content management",
    tagAr: "إدارة المحتوى",
  },
  {
    name: "WooCommerce",
    src: "/technologies/woocommerce.svg",
    category: "backend",
    roleEn: "Manage products, payments and orders from WordPress.",
    roleAr: "أدر المنتجات والمدفوعات والطلبات من داخل ووردبريس.",
    tagEn: "Online stores",
    tagAr: "متاجر إلكترونية",
  },
  {
    name: "Shopify",
    src: "/technologies/shopify.svg",
    category: "backend",
    roleEn: "Run a storefront with a shared catalog, inventory and checkout.",
    roleAr: "أدر واجهة المتجر والمنتجات والمخزون وإتمام الشراء من مكان واحد.",
    tagEn: "Commerce platform",
    tagAr: "منصة تجارة",
  },
  {
    name: "Express",
    src: "/technologies/express.svg",
    category: "backend",
    roleEn: "Handle API requests and route them to Node.js services.",
    roleAr: "استقبل الطلبات ووجّهها للخدمة المناسبة في Node.js.",
    tagEn: "Web APIs",
    tagAr: "واجهات برمجية",
  },
  {
    name: "Supabase",
    src: "/technologies/supabase.svg",
    category: "data",
    roleEn: "Connect PostgreSQL data to user accounts and file storage.",
    roleAr: "اربط بيانات PostgreSQL بحسابات المستخدمين وتخزين الملفات.",
    tagEn: "App backend",
    tagAr: "خدمات التطبيقات",
  },
  {
    name: "Cloudflare",
    src: "/technologies/cloudflare.svg",
    category: "cloud",
    roleEn: "Cache site assets closer to visitors and manage DNS records.",
    roleAr: "قرّب ملفات الموقع من الزوّار وأدر سجلات النطاق.",
    tagEn: "Content delivery",
    tagAr: "توصيل المحتوى",
  },
  {
    name: "NGINX",
    src: "/technologies/nginx.svg",
    category: "cloud",
    roleEn: "Serve static files and route incoming traffic to app servers.",
    roleAr: "قدّم الملفات الثابتة ووزّع الطلبات على خوادم التطبيقات.",
    tagEn: "Web server",
    tagAr: "خادم الويب",
  },
  {
    name: "cPanel",
    src: "/technologies/cpanel.svg",
    category: "cloud",
    roleEn: "Manage site files, databases and email accounts from one panel.",
    roleAr: "أدر ملفات الموقع وقواعد البيانات وحسابات البريد من لوحة واحدة.",
    tagEn: "Hosting panel",
    tagAr: "لوحة الاستضافة",
  },
]

export function TechnologyEcosystemSection() {
  const { t, locale } = useLanguage()
  const isRtl = locale === "ar"
  const stage = React.useRef<HTMLElement>(null)

  React.useEffect(() => {
    const root = stage.current
    if (!root) return
    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    let dispose: (() => void) | undefined
    let cancelled = false
    async function mount(element: HTMLElement) {
      if (motion.matches || dispose) return
      try {
        const [{ startStackPhysics }] = await Promise.all([
          import("./stack-physics"),
          document.fonts.load("500 18px StackHost"),
          document.fonts.ready,
        ])
        if (!cancelled && !motion.matches && !dispose)
          dispose = startStackPhysics(element)
      } catch {
        // The normal wrapped list stays usable without physics or the tag font.
        element.removeAttribute("data-live")
      }
    }
    function sync() {
      if (motion.matches) {
        dispose?.()
        dispose = undefined
      } else if (root) void mount(root)
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect()
          sync()
          motion.addEventListener("change", sync)
        }
      },
      { rootMargin: "300px" },
    )
    observer.observe(root)
    return () => {
      cancelled = true
      observer.disconnect()
      motion.removeEventListener("change", sync)
      dispose?.()
    }
  }, [locale])

  return (
    <section
      ref={stage}
      className={styles.stage}
      id="technology-ecosystem"
      dir={isRtl ? "rtl" : "ltr"}
    >
      <div className={styles.waves} aria-hidden="true">
        {[0, 1].map((layer) => (
          <svg key={layer} viewBox="0 0 1440 800" preserveAspectRatio="none" focusable="false">
            {Array.from({ length: 24 }, (_, i) => (
              <path
                key={i}
                vectorEffect="non-scaling-stroke"
                d={`M-400 ${470 - i * 8}
                  C-40 ${-120 + i * 24} 290 ${690 - i * 23} 700 ${440 + i * 5}
                  S1260 ${30 + i * 21} 1840 ${520 - i * 12}`}
              />
            ))}
          </svg>
        ))}
      </div>
      <div className={styles.copy} data-solid="">
        <h2
          className={cn(
            "text-neutral-900 mb-3 text-4xl lg:text-6xl font-normal",
            locale === "ar" ? "tracking-normal" : "leading-tight",
          )}
        >
          {locale === "ar" ? (
            <>
              مبني بأدوات <br className="hidden sm:inline" />
              <span className="italic font-light text-neutral-500">
                مناسبة لكل مشروع
              </span>
            </>
          ) : (
            <>
              Built With{" "}
              <span className="italic font-light text-neutral-500">the</span>
              <br />
              <span className="italic font-light text-neutral-500">
                Right Stack
              </span>
            </>
          )}
        </h2>

        <div className={styles.details}>
          <p className="text-neutral-600 max-w-xl text-sm sm:text-base leading-relaxed">
            {t("eco.section_subtitle")}
          </p>
          <ol className={styles.timeline}>
            {stages.map(([key, Icon]) => (
              <li key={key}>
                <span aria-hidden="true"><Icon size={16} /></span>
                {t(key)}
              </li>
            ))}
          </ol>
        </div>

        <PencilButton
          href="/solutions"
          variant="primary"
          size="lg"
          hoverLabel={isRtl ? "استكشف الحلول ←" : "Explore Solutions →"}
          className="w-full sm:w-auto min-w-[240px]"
        >
          {isRtl ? "استكشف كافة الحلول" : "Explore All Solutions"}
        </PencilButton>
      </div>
      <ul className={styles.tags} dir="ltr">
        {ALL_TECHS.map((tech) => (
          <li key={tech.name} className={styles.tag} data-stack-tag="">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" className={styles.pill}>
                  <Image
                    src={tech.src}
                    alt=""
                    width={20}
                    height={20}
                    draggable={false}
                  />
                  {tech.name}
                </Button>
              </PopoverTrigger>
              <PopoverContent
                side="top"
                sideOffset={10}
                collisionPadding={12}
                dir={isRtl ? "rtl" : "ltr"}
                className="rounded-2xl bg-white text-neutral-900 shadow-lg"
              >
                <strong>{tech.name}</strong>
                <div className="mt-1 text-xs text-[#2057ff]">
                  {isRtl ? tech.tagAr : tech.tagEn}
                </div>
                <p className="mt-2 text-sm leading-relaxed">
                  {isRtl ? tech.roleAr : tech.roleEn}
                </p>
              </PopoverContent>
            </Popover>
          </li>
        ))}
      </ul>
    </section>
  )
}
