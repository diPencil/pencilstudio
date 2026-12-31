import type { DemoModel } from "./feliz-demo";

export const reviewLabel = (ar: boolean) =>
  ar ? "تحليل موقع الشركة" : "Analyze company website";

export function companyUrl(value: string): URL | null {
  const raw = value.trim();
  if (!raw || /[\s\\]/.test(raw)) return null;
  try {
    const url = new URL(/^https?:\/\//i.test(raw) ? raw : "https://" + raw);
    if (
      url.username ||
      url.password ||
      !/^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z][a-z0-9-]+$/i.test(
        url.hostname,
      )
    )
      return null;
    return url;
  } catch {
    return null;
  }
}

// The demo inspects only the supplied address and never requests a remote page.
export function websiteReview(text: string, model: DemoModel, plan: boolean) {
  const line = text
    .split("\n")
    .find(
      (item) =>
        item.startsWith(reviewLabel(true) + ": ") ||
        item.startsWith(reviewLabel(false) + ": "),
    );
  if (!line) return null;
  const ar = line.startsWith(reviewLabel(true));
  const url = companyUrl(line.slice(line.indexOf(": ") + 2));
  if (!url) return null;
  const domain = url.hostname;
  const home = url.pathname === "/";
  const summary = ar
    ? `مراجعة مبدئية للرابط فقط، من غير فتح الموقع. الرابط بيشير إلى ${home ? "الصفحة الرئيسية" : "صفحة داخلية"} على ${domain} وبيستخدم ${url.protocol === "https:" ? "HTTPS" : "HTTP"}.`
    : `URL-only review. I haven’t opened the site. This is ${home ? "the homepage" : "an internal page"} on ${domain} using ${url.protocol === "https:" ? "HTTPS" : "HTTP"}.`;
  const checks =
    model === "oper"
      ? ar
        ? [
            "هل أول عنوان بيوضّح الخدمة ومين محتاجها؟",
            "جرّب الوصول من الصفحة لطلب عرض سعر، وسجّل أي خطوة مش واضحة.",
          ]
        : [
            "Does the first heading explain the offer and who it’s for?",
            "Try requesting a quote from this page and note any unclear steps.",
          ]
      : ar
        ? [
            "اختبر وقت ظهور المحتوى الرئيسي على موبايل باتصال بطيء.",
            "جرّب فتح القائمة وإكمال نموذج التواصل على شاشة صغيرة.",
          ]
        : [
            "Measure how soon the main content appears on a slow mobile connection.",
            "Test the menu and contact form on a narrow screen.",
          ];
  if (url.search)
    checks.unshift(
      ar
        ? "الرابط فيه معاملات إضافية. راجع هل محتاجها قبل مشاركة الرابط."
        : "The URL contains query parameters. Check which ones are needed before sharing it.",
    );
  if (plan)
    checks.push(
      ar
        ? "ابدأ بأكبر عائق، وبعد التعديل كرّر الاختبار وقارن النتيجة."
        : "Fix the biggest obstacle first, then repeat the test and compare results.",
    );
  return [summary, ...checks.map((step, i) => `${i + 1}. ${step}`)].join(
    "\n\n",
  );
}
