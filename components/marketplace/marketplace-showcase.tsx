"use client";

import dynamic from "next/dynamic";
import { MarketplacePage } from "./marketplace-page";
import { useLanguage } from "@/components/language-context";
import "@/src/sections/revenueos-for-subscription/style.css";

const RevenueosForSubscription = dynamic(
  () => import("@/src/sections/revenueos-for-subscription/App.jsx"),
  { ssr: false, loading: MarketplaceLoading },
);

function MarketplaceLoading() {
  const { locale } = useLanguage();
  return (
    <div role="status" className="grid min-h-screen place-items-center">
      {locale === "ar" ? "جارٍ تحميل الحلول…" : "Loading systems…"}
    </div>
  );
}

export function MarketplaceShowcase() {
  return (
    <div className="max-[450px]:[&_header_img]:max-w-[calc(100vw-290px)] max-[450px]:[&_header>div]:px-2 max-[450px]:[&_header_.gap-2]:gap-1">
      <MarketplacePage>
        <div className="revenueos-for-subscription-root">
          <RevenueosForSubscription />
        </div>
      </MarketplacePage>
    </div>
  );
}
