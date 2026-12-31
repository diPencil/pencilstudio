"use client";

import { LazyDotLottie } from "@/components/shared/media/lazy-dot-lottie";

const PRO_CROWN_LOTTIE = "https://lottie.host/4531a6de-9d03-4730-a036-9f3eb7aa216d/hbQIg95we5.lottie";

export function ProCrownLottie({ size = 24, width, height }: { size?: number; width?: number; height?: number }) {
  return (
    <span className="inline-flex items-center justify-center shrink-0 overflow-hidden" style={{ width: width ?? size, height: height ?? size }}>
      <LazyDotLottie
        src={PRO_CROWN_LOTTIE}
        autoplay
        loop
        className="h-full w-full"
        aria-hidden="true"
      />
    </span>
  );
}
