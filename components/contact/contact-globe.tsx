"use client";
import Image from "next/image";
import { Mail, PhoneCall, MessageSquareText, ArrowRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/shared/ui/whatsapp-icon";
import styles from "./contact-globe.module.css";

// Arc geometry and timing adapted from Adapty section 14 on 21st.dev.
const paths = [
  "M107.88 370.54 L115.40 369.10 C233.86 346.48, 371.25 375.48, 401.22 429.43",
  "M893.65 345.75 L887.41 344.30 C788.97 321.44, 674.83 350.74, 649.93 405.25",
];
const stars = [
  [
    [9, 63],
    [36, 56],
    [58, 39],
    [82, 47],
    [61, 82],
    [20, 50],
    [55, 58],
    [35, 68],
  ],
  [
    [14, 52],
    [39, 40],
    [62, 61],
    [86, 64],
    [72, 85],
    [66, 53],
    [77, 63],
    [69, 36],
  ],
  [
    [19, 71],
    [44, 66],
    [67, 44],
    [90, 74],
    [50, 36],
    [24, 60],
    [88, 55],
    [93, 66],
  ],
  [
    [27, 46],
    [47, 52],
    [71, 70],
    [31, 79],
    [80, 42],
    [42, 45],
    [16, 76],
    [8, 72],
  ],
];
function Globe({ isRtl }: { isRtl: boolean }) {
  return (
    <div className={styles.globe} dir="ltr">
      <div className={styles.sphere}>
        <div className={styles.sphereMask} aria-hidden="true">
          <Image
            className={styles.planet}
            src="/contact/globe-sphere.avif"
            alt=""
            fill
            unoptimized
            priority
          />
          <svg className={styles.arcs} viewBox="0 0 1218 859" fill="none">
            <defs>
              {paths.map((_, i) => (
                <linearGradient
                  key={i}
                  id={"contact-arc" + i}
                  gradientUnits="userSpaceOnUse"
                  x1={i ? 893.65 : 107.88}
                  y1={i ? 345.75 : 370.54}
                  x2={i ? 649.93 : 401.22}
                  y2={i ? 405.25 : 429.43}
                >
                  <stop stopColor="white" stopOpacity="0" />
                  <stop offset="1" stopColor="white" stopOpacity=".75" />
                </linearGradient>
              ))}
            </defs>
            {paths.map((d, i) => (
              <g key={i}>
                <path
                  d={d}
                  stroke={"url(#contact-arc" + i + ")"}
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                {[0, 1, 2, 3, 4, 5].map((j) => (
                  <path
                    key={j}
                    className={styles.runner}
                    d={d}
                    pathLength="1"
                    stroke="white"
                    strokeOpacity={[0.154, 0.2222, 0.2857, 0.4, 0.6667, 1][j]}
                    strokeWidth={1.6 + j * 0.48}
                    strokeDasharray={`0 ${j * 0.036} ${0.24 - j * 0.036} 1`}
                    style={{
                      animationDuration: i ? "3.4s" : "3.6s",
                      animationDelay: i ? "1.2s" : "0s",
                    }}
                  />
                ))}
              </g>
            ))}
          </svg>
          {stars.map((group, i) => (
            <div
              className={styles.stars}
              key={i}
              style={{
                animationDuration: 0.8 + i * 0.2 + "s",
                animationDelay: [0, -1.05, -0.7, -0.35][i] + "s",
              }}
            >
              {group.map(([x, y], j) => (
                <i key={j} style={{ left: x + "%", top: y + "%" }} />
              ))}
            </div>
          ))}
          <div className={styles.hubs}>
            {[
              [32.9408867, 49.99185],
              [53.3604269, 47.17695],
            ].map(([x, y], i) => (
              <div
                className={styles.hub}
                key={i}
                style={{ left: x + "%", top: y + "%" }}
              >
                <span
                  className={styles.ring}
                  style={{
                    animationDuration: i ? "3.4s" : "3.6s",
                    animationDelay: i ? "1.2s" : "0s",
                  }}
                />
                <span className={styles.dot} />
                <span className={styles.hubLabel}>
                  {i
                    ? isRtl
                      ? "الرياض"
                      : "Riyadh"
                    : isRtl
                      ? "القاهرة"
                      : "Cairo"}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.caption} dir={isRtl ? "rtl" : "ltr"}>
          <p>{isRtl ? "القاهرة والرياض" : "Cairo & Riyadh"}</p>
          <small>{isRtl ? "عربي وإنجليزي" : "Arabic and English"}</small>
        </div>
        <div className={styles.caption} dir={isRtl ? "rtl" : "ltr"}>
          <p>{isRtl ? "الأحد إلى الخميس" : "Sunday to Thursday"}</p>
          <small>{isRtl ? "بتوقيت القاهرة" : "Cairo local time"}</small>
        </div>
      </div>
      <p className={styles.hours}>
        <strong>{isRtl ? "١٠ ص – ٧ م" : "10 AM – 7 PM"}</strong>
        <span>
          {isRtl ? "ساعات العمل بتوقيت القاهرة" : "Studio hours in Cairo"}
        </span>
      </p>
    </div>
  );
}

export function ContactGlobe({ isRtl }: { isRtl: boolean }) {
  const channels = [
    {
      href: "mailto:info@dipencil.com",
      icon: Mail,
      label: isRtl ? "راسلنا بالإيميل" : "Email us",
    },
    {
      href: "tel:+201003778273",
      icon: PhoneCall,
      label: isRtl ? "اتصل بنا" : "Call the studio",
    },
    {
      href: "https://wa.me/201003778273",
      icon: WhatsAppIcon,
      label: isRtl ? "واتساب" : "WhatsApp",
    },
    {
      href: `mailto:info@dipencil.com?subject=${encodeURIComponent(isRtl ? "استفسار عن مشروع" : "Project inquiry")}`,
      icon: MessageSquareText,
      label: isRtl ? "اكتب رسالتك" : "Send a message",
    },
  ];
  return (
    <section className={styles.hero} aria-labelledby="contact-heading">
      <div className={styles.container}>
        <div className={styles.heading}>
          <p className={styles.eyebrow}>
            {isRtl ? "تواصل مع بنسل" : "Contact PENCIL"}
          </p>
          <h1 id="contact-heading">
            {isRtl ? "عندك فكرة؟" : "Have a project in mind?"}
            <br />
            <em>{isRtl ? "خلّينا نتكلم النهارده." : "Let’s talk today."}</em>
          </h1>
          <a
            className={styles.learn}
            href="#contact-channels"
            onClick={(event) => {
              if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
              const channels = document.getElementById("contact-channels");
              if (!channels) return;
              event.preventDefault();
              const hash = event.currentTarget.hash;
              if (window.location.hash !== hash) window.history.pushState(null, "", hash);
              channels.scrollIntoView({
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
                block: "start",
              });
            }}
          >
            {isRtl ? "احكيلنا عن مشروعك" : "Tell us about your project"}
            <ArrowRight size={16} aria-hidden className="rtl:rotate-180" />
          </a>
        </div>
        <Globe isRtl={isRtl} />
        <p className={styles.mobile}>
          {isRtl
            ? "القاهرة والرياض · الأحد إلى الخميس"
            : "Cairo & Riyadh · Sunday to Thursday"}
        </p>
        <div id="contact-channels" className={styles.badges}>
          <div className={styles.dividers} aria-hidden>
            <i />
            <i />
            <i />
          </div>
          {channels.map(({ href, label, icon: Icon }) => (
            <a
              key={href}
              href={href}
              className={styles.badge}
              target={href.startsWith("https") ? "_blank" : undefined}
              rel="noopener noreferrer"
            >
              <div className={styles.orb} aria-hidden>
                <span />
                <div>
                  <Icon size={40} />
                </div>
              </div>
              <span>{label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
