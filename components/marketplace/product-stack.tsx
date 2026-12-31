import type { IconType } from "react-icons";
import { FaAws } from "react-icons/fa6";
import {
  SiCloudflare,
  SiElectron,
  SiExpo,
  SiFastapi,
  SiFirebase,
  SiMapbox,
  SiMeta,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiPostgresql,
  SiReact,
  SiRedis,
  SiRevenuecat,
  SiStripe,
  SiSupabase,
  SiTailwindcss,
  SiTwilio,
  SiTypescript,
  SiWhatsapp,
} from "react-icons/si";
import {
  ChartNoAxesCombined,
  CodeXml,
  Database,
  FileText,
  Printer,
  Unplug,
} from "lucide-react";
import styles from "./product.module.css";

type Mark = [IconType, string];
const next: Mark = [SiNextdotjs, "#161616"];
const react: Mark = [SiReact, "#0089b0"];
const node: Mark = [SiNodedotjs, "#43863c"];
const stripe: Mark = [SiStripe, "#635bff"];
const api: Mark = [SiFastapi, "#009688"];

const marks: Record<string, Mark> = {
  "Next.js": next,
  "Next.js 15": next,
  React: react,
  "React Native": react,
  "Node.js": node,
  "Node.js / Express": node,
  FastAPI: api,
  "FastAPI / Node.js": api,
  "OpenAI / Claude API": [SiOpenai, "#191919"],
  "Vector DB": [Database, "#2057ff"],
  Redis: [SiRedis, "#dc382d"],
  PostgreSQL: [SiPostgresql, "#336791"],
  "Tailwind CSS": [SiTailwindcss, "#00a6cb"],
  "Stripe / HyperPay": stripe,
  "Stripe / PayTabs": stripe,
  TypeScript: [SiTypescript, "#3178c6"],
  "Supabase / Postgres": [SiSupabase, "#21aa78"],
  Recharts: [ChartNoAxesCombined, "#168baa"],
  "Mapbox GL": [SiMapbox, "#1d2736"],
  "Cloudflare Images": [SiCloudflare, "#f48120"],
  "Electron / Web": [SiElectron, "#277899"],
  WebSockets: [Unplug, "#222222"],
  "Thermal Print APIs": [Printer, "#495467"],
  "Twilio / Meta API": [SiTwilio, "#f22f46"],
  PDFKit: [FileText, "#dd3838"],
  Expo: [SiExpo, "#131313"],
  RevenueCat: [SiRevenuecat, "#f95455"],
  "Firebase / Supabase": [SiFirebase, "#f5820d"],
  "HLS / AWS S3": [FaAws, "#232f3e"],
  "Meta Graph API": [SiMeta, "#0866ff"],
  "WhatsApp Cloud API": [SiWhatsapp, "#128c56"],
};

export function ProductStack({ stack, ar }: { stack: string[]; ar: boolean }) {
  if (!stack.length) return null;
  return (
    <a className={styles.productStack} href="#technology">
      <span>{ar ? "التقنيات المستخدمة" : "Built with"}</span>
      <span className={styles.marks}>
        {stack.map((technology) => {
          const [Icon, color] = marks[technology] ?? [CodeXml, "#2057ff"];
          return (
            <span key={technology} title={technology}>
              <Icon color={color} size={18} aria-hidden="true" />
              <span className="sr-only">{technology} </span>
            </span>
          );
        })}
      </span>
    </a>
  );
}
