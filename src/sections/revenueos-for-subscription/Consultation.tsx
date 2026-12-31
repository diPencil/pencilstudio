import { PencilButton } from "@/components/ui/pencil-button";
import "./consultation.css";
const rays = [
  [1127.374, 54.466],
  [1074.088, 53.282],
  [1020.798, 53.282],
  [967.508, 53.282],
  [916.748, 53.282],
  [862.104, 54.466],
  [808.838, 53.282],
  [755.568, 53.282],
  [702.268, 53.282],
  [648.838, 53.282],
  [594.374, 54.466],
  [541.088, 53.282],
  [487.798, 53.282],
  [434.528, 53.282],
  [381.088, 53.282],
  [326.614, 54.466],
  [273.328, 53.282],
  [220.048, 53.282],
  [166.768, 53.282],
  [113.328, 53.282],
  [60.054, 54.466],
  [6.758, 53.282],
  [-47.218, 53.448],
  [-99.792, 53.282],
  [-153.232, 53.282],
];

export function ConsultationChart() {
  return (
    <>
      <div className="chart-frame" aria-hidden="true">
        <div className="chart-wave">
          <div className="glow-a-position">
            <div className="glow-a-transform">
              <div className="glow-a-size">
                <div className="glow-a-inset"></div>
              </div>
            </div>
          </div>
          <div className="glow-b-position">
            <div className="glow-b-transform">
              <div className="glow-b-size">
                <div className="glow-b-inset"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="chart-rays" aria-hidden="true">
        {rays.map(([right, width], i) => (
          <span key={i} style={{ right, width }} />
        ))}
      </div>
      <div className="chart-sky" aria-hidden="true" />
      <div className="chart-frame" aria-hidden="true">
        <div className="chart-line" />
        <div className="chart-dot">
          <div className="dot-glow" />
        </div>
      </div>
    </>
  );
}
export function Consultation({ isRtl }: { isRtl: boolean }) {
  const message = isRtl
    ? "مرحباً بنسل، أود مناقشة فكرة نظام مخصص وتقييم إمكانيات تنفيذها."
    : "Hello Pencil Studio, I have a custom software workflow idea I would like to evaluate.";
  return (
    <section
      className="marketplace-consultation"
      aria-labelledby="consultation-title"
    >
      <div className="pricing-card">
        <ConsultationChart />
        <div className="pricing-content">
          <div className="pricing-copy">
            <h2
              id="consultation-title"
              className="text-4xl font-normal leading-[1.1] tracking-tight lg:text-5xl"
            >
              {isRtl ? "لم تجد بالضبط" : "Can’t find exactly"}
              <br />
              <span className="font-light italic text-white/85">
                {isRtl ? "ما تحتاجه؟" : "what you need?"}
              </span>
            </h2>
            <p>
              {isRtl
                ? "شاركنا طريقة عمل فريقك. سنساعدك في الاختيار بين تخصيص نظام جاهز وبناء حل من الصفر."
                : "Tell us how your team works. We’ll help you decide whether to adapt an existing system or build from scratch."}
            </p>
          </div>
          <div className="pricing-actions">
            <div className="buttons">
              <PencilButton
                href="/contact"
                variant="primary"
                size="default"
                className="font-bold shadow-md hover:shadow-lg"
                hoverLabel={isRtl ? "احجز استشارة ←" : "Book a call →"}
              >
                {isRtl ? "تحدث مع بنسل" : "Talk to PENCIL"}
              </PencilButton>
              <PencilButton
                href={
                  "https://wa.me/201099905204?text=" +
                  encodeURIComponent(message)
                }
                target="_blank"
                rel="noopener noreferrer"
                variant="white"
                size="default"
                className="font-bold border-neutral-300 bg-white hover:border-neutral-900 text-neutral-900 shadow-2xs"
                hoverLabel={isRtl ? "ابدأ المحادثة ←" : "Start chat →"}
              >
                {isRtl ? "واتساب" : "WhatsApp"}
              </PencilButton>
            </div>
            <p className="fine-print">
              {isRtl ? "تفضّل البدء بحل جاهز؟ " : "Prefer a ready solution? "}
              <a href="#shop-catalog">
                {isRtl ? "استكشف الأنظمة" : "Explore systems"}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
