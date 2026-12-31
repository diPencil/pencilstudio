"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronRight,
  Cloud,
  CodeXml,
  Database,
  FileText,
  Layers,
  ShieldCheck,
  ShoppingBag,
  Star,
} from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { useLanguage } from "@/components/language-context";
import { PencilButton } from "@/components/ui/pencil-button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  type MarketplaceProduct,
  MARKETPLACE_PRODUCTS,
} from "@/lib/marketplace/marketplace-data";
import { productStories } from "@/lib/marketplace/product-stories";
import { ConsultationChart } from "@/src/sections/revenueos-for-subscription/Consultation";
import { RelatedSystems } from "./related-systems";
import { ProductStack } from "./product-stack";
import { ProductGallery } from "./product-gallery";
import styles from "./product.module.css";

function PreviewGraphic({ product }: { product: MarketplaceProduct }) {
  if (product.category === "dashboards")
    return (
      <div className={styles.plot}>
        {[30, 55, 41, 72, 53, 80, 64, 93].map((height) => (
          <i key={height} style={{ height: height + "%" }} />
        ))}
      </div>
    );
  if (product.category === "ai")
    return (
      <div className={styles.messages}>
        <i />
        <i />
        <i />
      </div>
    );
  const src =
    product.category === "apps"
      ? "/signature-capabilities/mobile-apps-saas-products.jpg"
      : product.imageSrc.replace(
          "/business-sectors/",
          "/sectors/sector-section/",
        );
  return (
    <Image
      src={src}
      width={280}
      height={165}
      className={styles.cover}
      alt=""
      unoptimized
      priority
    />
  );
}

export function MarketplaceProductDetail({
  product: p,
}: {
  product: MarketplaceProduct;
}) {
  const { locale } = useLanguage();
  const isRtl = locale === "ar";
  const name = isRtl ? p.nameAr : p.nameEn;
  const story = productStories[p.slug]?.[locale];
  const capabilities =
    story?.features ?? (isRtl ? p.capabilitiesAr : p.capabilitiesEn);
  const lead = story?.intro ?? (isRtl ? p.taglineAr : p.taglineEn);
  const days = isRtl ? p.deliveryDaysAr : p.deliveryDaysEn;
  const pathways = [
    { value: "ready", label: isRtl ? "حل جاهز" : "Ready solution" },
    {
      value: "customized",
      label: isRtl ? "تخصيص النظام" : "Customize this system",
    },
    { value: "build", label: isRtl ? "بناء من الصفر" : "Custom build" },
  ] as const;
  const relatedProducts = MARKETPLACE_PRODUCTS.filter(
    (item) => item.id !== p.id,
  )
    .sort(
      (a, b) =>
        Number(b.category === p.category) - Number(a.category === p.category),
    )
    .slice(0, 4);
  // Order / Demo Modal state
  const [modalOpen, setModalOpen] = React.useState(false);
  const [engagementType, setEngagementType] = React.useState<
    "ready" | "customized" | "build"
  >("ready");
  const [formData, setFormData] = React.useState({
    name: "",
    company: "",
    contact: "",
    details: "",
  });

  // Submit via WhatsApp
  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const targetProduct = isRtl ? p.nameAr : p.nameEn;
    const typeLabel =
      engagementType === "ready"
        ? isRtl
          ? "حل جاهز (Ready Solution)"
          : "Ready Solution"
        : engagementType === "customized"
          ? isRtl
            ? "تخصيص كامل (Customized)"
            : "Customized Solution"
          : isRtl
            ? "بناء نظام مخصص من الصفر (Custom Build)"
            : "Custom Build";

    const messageText = isRtl
      ? `مرحباً بنسل ستوديو، أود طلب ومعاينة منتج ${targetProduct} (${p.version}):\n` +
        `• مسار التنفيذ: ${typeLabel}\n` +
        `• الاسم: ${formData.name || "غير محدد"}\n` +
        `• الشركة: ${formData.company || "غير محدد"}\n` +
        `• الهاتف: ${formData.contact || "غير محدد"}\n` +
        `• ملاحظات: ${formData.details || "أرغب في حجز عرض تجريبي ومناقشة تفاصيل النشر والتسليم."}`
      : `Hello Pencil Studio, I want to inquire about ${targetProduct} (${p.version}):\n` +
        `• Pathway: ${typeLabel}\n` +
        `• Name: ${formData.name || "N/A"}\n` +
        `• Company: ${formData.company || "N/A"}\n` +
        `• Phone/Contact: ${formData.contact || "N/A"}\n` +
        `• Notes: ${formData.details || "Requesting a live demo and technical walkthrough."}`;

    const encoded = encodeURIComponent(messageText);
    window.open(`https://wa.me/201099905204?text=${encoded}`, "_blank");
  };

  // Pre-configured services included with all Pencil products
  const includedServices = React.useMemo(
    () => [
      {
        titleEn: "Cloud Deployment & Setup",
        titleAr: "التثبيت والنشر السحابي الكامل",
        descEn:
          "We help you deploy on AWS, DigitalOcean, Hetzner or your own servers.",
        descAr:
          "المساعدة في تثبيت النظام على خوادم AWS أو سيرفراتك الخاصة وتجهيز الـ DNS.",
      },
      {
        titleEn: "Brand & Logo Adaptation",
        titleAr: "تكييف الهوية والشعار والألوان",
        descEn: "We apply your logo, colours and typefaces to the interface.",
        descAr:
          "تطبيق ألوان هويتك وشعارك التجاري على كافة الشاشات ولوحة التحكم.",
      },
      {
        titleEn: "Payment & API Integrations",
        titleAr: "ربط بوابات الدفع والـ APIs",
        descEn:
          "We connect the payment methods and messaging services you choose.",
        descAr:
          "ربط جاهز مع بوابات الدفع الخليجية والعربية وخدمات الرسائل والواتساب.",
      },
      {
        titleEn: "12 Months Technical Assurance",
        titleAr: "ضمان ودعم فني لمدة 12 شهراً",
        descEn:
          "Our team fixes bugs, applies security updates and answers technical questions.",
        descAr:
          "معالجة أي أخطاء برمجية، وتحديثات أمنية دورية، واستشارات هندسية مستمرة.",
      },
    ],
    [],
  );

  const request = (
    <PencilButton
      variant="primary"
      onClick={() => setModalOpen(true)}
      hoverLabel={isRtl ? "احجز موعدًا ←" : "Book a demo →"}
    >
      {isRtl ? "اطلب عرضًا تجريبيًا" : "Request a demo"}
    </PencilButton>
  );
  const direction = isRtl ? "rtl" : "ltr";
  const directMessage = isRtl
    ? `مرحباً بنسل، أود الاستفسار عن ${name} (${p.version})`
    : `Hello PENCIL, I’d like to ask about ${name} (${p.version}).`;
  const nextIcon = <ArrowUpRight className={styles.corner} aria-hidden />;
  const tech = p.techStack.slice(0, 3);
  return (
    <div dir={direction} className={styles.page}>
      <Header light />
      <main>
        <div className="container-custom">
          <section className={styles.opening}>
            <div>
              <Link className={styles.back} href="/marketplace">
                <ArrowLeft size={16} />
                {isRtl ? "متجر بنسل" : "PENCIL Marketplace"}
              </Link>
              <h1>{story?.title.join(" ") ?? name}</h1>
              <div className={styles.productMeta}>
                {p.salesCount !== undefined && (
                  <span>
                    <ShoppingBag size={16} aria-hidden="true" />
                    <b>
                      {p.salesCount}{" "}
                      {isRtl ? "مبيعات" : p.salesCount === 1 ? "sale" : "sales"}
                    </b>
                  </span>
                )}
                {p.wellDocumented && (
                  <strong>
                    <CheckCircle2 size={16} aria-hidden="true" />
                    {isRtl ? "توثيق شامل" : "Well Documented"}
                  </strong>
                )}
                <span>
                  <Star
                    size={16}
                    fill="currentColor"
                    aria-hidden="true"
                    className={styles.ratingIcon}
                  />
                  <bdi>{p.rating} / 5</bdi>
                </span>
              </div>
            </div>
            <ProductStack stack={p.techStack} ar={isRtl} />
          </section>
          <div className={styles.mosaic}>
            <Link href="#details" className={styles.journey}>
              {nextIcon}
              <div className={styles.flow} aria-hidden>
                <div className={styles.screen}>
                  <PreviewGraphic product={p} />
                  <strong>{story?.steps[0] ?? name}</strong>
                  <div className={styles.screenAction}>
                    {isRtl ? "متابعة" : "Continue"}
                    <ChevronRight />
                  </div>
                </div>
                <div className={styles.screen}>
                  <Image
                    src={
                      p.category === "ai"
                        ? "/macosdock/superfeliz.svg"
                        : "/macosdock/pencil.svg"
                    }
                    alt=""
                    width={25}
                    height={25}
                    unoptimized
                  />
                  <strong>{story?.steps[1] ?? name}</strong>
                  {(story?.choices ?? tech).map((choice, i) => (
                    <span
                      key={choice}
                      className={styles.choice}
                      data-selected={i === 0}
                    >
                      <i />
                      {choice}
                      {i === 0 && <Check />}
                    </span>
                  ))}
                </div>
                <div className={styles.screen}>
                  <CheckCircle2 className={styles.completed} />
                  <strong>{story?.steps[2] ?? name}</strong>
                  <div className={styles.receipt}>
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
              </div>
              <div className={styles.caption}>
                <h2>{isRtl ? "تجربة الاستخدام" : "How it works"}</h2>
                <p>{story?.heading ?? name}</p>
              </div>
            </Link>
            <ProductGallery key={p.slug} product={p} ar={isRtl} />
            <Link className={styles.tile} href="#features">
              {nextIcon}
              <div className={styles.chips} aria-hidden>
                <span>{story?.tags[0]}</span>
                <span>{story?.tags[1]}</span>
                <div>
                  <Layers size={16} />
                  {story?.tags[2]}
                </div>
              </div>
              <div className={styles.caption}>
                <h2>{isRtl ? "وظائف النظام" : "Key capabilities"}</h2>
                <p>{story?.focus ?? capabilities[0]}</p>
              </div>
            </Link>
            <Link className={styles.tile} href="#technology">
              {nextIcon}
              <div className={styles.stack} dir="ltr" aria-hidden>
                {tech.map((value, i) => {
                  const Icon = [CodeXml, Database, Cloud][i];
                  return (
                    <div key={value}>
                      <Icon />
                      {value}
                      <Check />
                    </div>
                  );
                })}
              </div>
              <div className={styles.caption}>
                <h2>{isRtl ? "البنية التقنية" : "Technology"}</h2>
                <p>
                  {isRtl
                    ? "التقنيات المستخدمة وخيارات الربط مع أنظمتك."
                    : "The software behind the product and how it connects to your tools."}
                </p>
              </div>
            </Link>
            <Link className={styles.tile} href="#delivery">
              {nextIcon}
              <div className={styles.orbit} aria-hidden>
                <Cloud />
                <FileText />
                <ShieldCheck />
                <span>{days}</span>
              </div>
              <div className={styles.caption}>
                <h2>{isRtl ? "التسليم والدعم" : "Delivery & support"}</h2>
                <p>
                  {isRtl
                    ? "يشمل التسليم الكود المصدري ودعمًا فنيًا لمدة عام."
                    : "Source code handover and 12 months of technical support."}
                </p>
              </div>
            </Link>
          </div>

          <article id="details" className={styles.editorial}>
            <aside>
              <h2>{name}</h2>
              <dl>
                {[
                  [isRtl ? "الإصدار" : "Version", p.version],
                  [isRtl ? "موعد التسليم" : "Delivery", days],
                  [
                    isRtl ? "نوع العرض" : "Demo",
                    isRtl ? p.demoTypeAr : p.demoTypeEn,
                  ],
                ].map(([key, value]) => (
                  <div key={key}>
                    <dt>{key}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
                <div>
                  <dt>{isRtl ? "التقييم" : "Rating"}</dt>
                  <dd>
                    <Star size={15} fill="currentColor" />
                    <bdi>{p.rating} / 5</bdi>
                  </dd>
                </div>
              </dl>
              <div className={styles.summary}>
                <p>{lead}</p>
                <div className={styles.actions}>{request}</div>
              </div>
            </aside>
            <div id="product-overview" className={styles.copy}>
              <h2>
                {story?.heading ?? (isRtl ? "عن المنتج" : "About this product")}
              </h2>
              {(story?.paragraphs ?? [isRtl ? p.problemAr : p.problemEn]).map(
                (text) => (
                  <p key={text}>{text}</p>
                ),
              )}
              <h3 id="features">
                {isRtl ? "ما الذي يتيحه النظام؟" : "What you can do"}
              </h3>
              <ul>
                {capabilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <h3 id="technology">
                {isRtl ? "التقنيات المستخدمة" : "Technology stack"}
              </h3>
              <p dir="ltr" className={styles.techList}>
                {p.techStack.join("  ·  ")}
              </p>
              <h3>{isRtl ? "ماذا يشمل التسليم؟" : "What’s included"}</h3>
              <p>
                {isRtl
                  ? "تحصل على الكود المصدري كاملًا بترخيص دائم. لا تفرض بنسل رسوم اشتراك شهرية أو عمولة على المبيعات."
                  : "You receive the full source code with a perpetual license. PENCIL charges no monthly subscription or transaction commission."}
              </p>
              {includedServices.map((item) => (
                <p key={item.titleEn}>
                  <strong>{isRtl ? item.titleAr : item.titleEn}. </strong>
                  {isRtl ? item.descAr : item.descEn}
                </p>
              ))}
            </div>
          </article>
        </div>
        <section className={styles.deliveryBand} id="delivery">
          <div className={styles.deliveryArt} aria-hidden="true">
            <div className="marketplace-consultation">
              <ConsultationChart />
            </div>
          </div>
          <div className={`container-custom ${styles.delivery}`}>
            <h2>
              {isRtl ? "كيف تريد" : "How would you"}
              <br />
              <em>{isRtl ? "تنفيذ نظامك؟" : "like to launch?"}</em>
            </h2>
            <div>
              <RadioGroup
                dir={direction}
                className={styles.options}
                value={engagementType}
                aria-label={isRtl ? "طريقة التنفيذ" : "Delivery option"}
                onValueChange={(value) => {
                  const path = pathways.find((item) => item.value === value);
                  if (path) setEngagementType(path.value);
                }}
              >
                {pathways.map((path) => (
                  <label key={path.value}>
                    <RadioGroupItem value={path.value} />
                    {path.label}
                  </label>
                ))}
              </RadioGroup>
              <div className={styles.actions}>
                {request}
                <PencilButton
                  variant="white"
                  className="border-neutral-300"
                  href={
                    "https://wa.me/201099905204?text=" +
                    encodeURIComponent(directMessage)
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  hoverLabel={isRtl ? "ابدأ محادثة ←" : "Start a chat →"}
                >
                  {isRtl ? "واتساب" : "WhatsApp"}
                </PencilButton>
              </div>
            </div>
          </div>
        </section>
        <div className="container-custom">
          <RelatedSystems products={relatedProducts} ar={isRtl} />
        </div>
      </main>
      <Footer />
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent
          dir={direction}
          className="z-[120] max-h-[88dvh] overflow-auto rounded-3xl bg-white p-6 text-neutral-950"
        >
          <DialogTitle className="px-6">{name}</DialogTitle>
          <DialogDescription>
            {pathways.find((path) => path.value === engagementType)?.label} ·{" "}
            {p.version}
          </DialogDescription>
          <form className={styles.form} onSubmit={handleSendWhatsApp}>
            {(["name", "company", "contact"] as const).map((key, i) => (
              <label key={key}>
                {
                  (isRtl
                    ? ["الاسم", "الشركة أو المشروع", "الهاتف أو واتساب"]
                    : ["Your name", "Company or project", "Phone or WhatsApp"])[
                    i
                  ]
                }
                <Input
                  type={key === "contact" ? "tel" : "text"}
                  required
                  autoComplete={["name", "organization", "tel"][i]}
                  value={formData[key]}
                  onChange={(event) =>
                    setFormData({ ...formData, [key]: event.target.value })
                  }
                />
              </label>
            ))}
            <label>
              {isRtl ? "تفاصيل إضافية (اختياري)" : "Anything else? (optional)"}
              <Textarea
                rows={3}
                value={formData.details}
                onChange={(event) =>
                  setFormData({ ...formData, details: event.target.value })
                }
              />
            </label>
            <div className={styles.actions}>
              <PencilButton type="submit">
                {isRtl ? "متابعة عبر واتساب" : "Continue to WhatsApp"}
              </PencilButton>
              <PencilButton
                type="button"
                variant="white"
                onClick={() => {
                  const subject = encodeURIComponent(
                    `Marketplace Order: ${name} [${engagementType}]`,
                  );
                  const body = encodeURIComponent(
                    `Name: ${formData.name}\nCompany: ${formData.company}\nPhone: ${formData.contact}\nDetails: ${formData.details}`,
                  );
                  window.location.href = `mailto:hello@dipencil.com?subject=${subject}&body=${body}`;
                }}
              >
                {isRtl ? "بريد إلكتروني" : "Email"}
              </PencilButton>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
