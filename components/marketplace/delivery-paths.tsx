import Link from "next/link";
import { PencilButton } from "@/components/ui/pencil-button";
import { ArrowUpRight, CodeXml, Layers, Workflow } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type DeliveryPathsProps = { isRtl: boolean; onCustomize: () => void };

export function DeliveryPaths({ isRtl, onCustomize }: DeliveryPathsProps) {
  const paths = [
    {
      icon: Layers,
      title: isRtl ? "حل جاهز" : "Ready to launch",
      copy: isRtl
        ? "اختر نظامًا جاهزًا وابدأ بإعداد الدفع والإشعارات بما يناسب نشاطك."
        : "Choose an existing system and configure payments and notifications for your business.",
      href: "#shop-catalog",
    },
    {
      icon: Workflow,
      title: isRtl ? "تخصيص نظام" : "Customize a system",
      copy: isRtl
        ? "عدّل الواجهات بهويتك واربط النظام ببرامج إدارة العملاء والموارد لديك."
        : "Adapt the interface to your brand and connect your CRM, ERP and other tools.",
    },
    {
      icon: CodeXml,
      title: isRtl ? "بناء من الصفر" : "Build from scratch",
      copy: isRtl
        ? "صمّم مع فريق بنسل نظامًا خاصًا بسير عملك، من أول شاشة إلى البنية التقنية."
        : "Work with PENCIL to design the interface and architecture around your own workflow.",
      href: "/contact",
    },
  ];
  return (
    <section
      id="delivery"
      className="container-custom scroll-mt-20 pt-16 pb-24"
    >
      <div className="mb-10 grid items-center gap-6 md:grid-cols-[1.6fr_1fr] md:gap-14">
        <div>
          <p className="mb-4 font-semibold text-[#2057ff]">
            {isRtl ? "طرق العمل مع بنسل" : "Ways to work with PENCIL"}
          </p>
          <h2 className="text-4xl leading-[1.1] tracking-tight text-neutral-900 sm:text-5xl">
            {isRtl ? "اختر طريقة " : "How would you "}
            <span className="font-light italic text-neutral-500">
              {isRtl ? "تنفيذ نظامك" : "like to launch?"}
            </span>
          </h2>
        </div>
        <aside className="leading-relaxed text-neutral-600">
          {isRtl
            ? "احكِ لنا عن طريقة عمل فريقك لنساعدك في اختيار نقطة البداية."
            : "Tell us how your team works and we’ll help you choose a starting point."}
          <div className="mt-4">
            <PencilButton
              variant="primary"
              href="/contact"
              hoverLabel={isRtl ? "احجز استشارة ←" : "Book a call →"}
            >
              {isRtl ? "تحدث مع بنسل" : "Talk to PENCIL"}
            </PencilButton>
          </div>
        </aside>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        {paths.map(({ icon: Icon, title, copy, href }, index) => (
          <article
            key={title}
            className={cn(
              "group relative overflow-hidden rounded-[20px] border border-neutral-200 p-5 transition-transform focus-within:ring-2 focus-within:ring-blue-500 motion-safe:hover:-translate-y-1",
              index === 0
                ? "bg-[radial-gradient(ellipse_at_80%_0%,#9cc2ff,#1647ce_45%,#06132d_80%)] text-white"
                : "bg-white text-neutral-950",
            )}
          >
            <ArrowUpRight
              aria-hidden
              className="absolute top-4 end-4 size-8 rounded-[10px] bg-white p-1.5 text-[#2057ff] shadow-sm rtl:-scale-x-100"
            />
            <div
              aria-hidden
              className="grid h-[205px] place-items-center bg-[repeating-radial-gradient(circle,#548cff33_0_1px,transparent_2px_32px)] [mask-image:radial-gradient(ellipse,black_40%,transparent_74%)]"
            >
              <span className="grid size-[90px] place-items-center rounded-[24%] bg-linear-to-br from-[#1044db] to-[#97c0ff] text-white shadow-[inset_0_0_16px_white,0_0_28px_#bfdbfe] transition-transform motion-safe:group-hover:rotate-10">
                <Icon size={42} />
              </span>
            </div>
            <h3 className="text-[19px] font-semibold">
              {href ? (
                <Link className="after:absolute after:inset-0" href={href}>
                  {title}
                </Link>
              ) : (
                <Button
                  variant="ghost"
                  className="static h-auto whitespace-normal p-0 text-start text-[19px] font-semibold after:absolute after:inset-0 hover:bg-transparent"
                  onClick={onCustomize}
                >
                  {title}
                </Button>
              )}
            </h3>
            <p
              className={cn(
                "mt-1.5 text-[15px] leading-relaxed",
                index === 0 ? "text-blue-100" : "text-neutral-600",
              )}
            >
              {copy}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
