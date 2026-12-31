import Image from "next/image";
import { useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Pause,
  Play,
  ImageOff,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type {
  MarketplaceProduct,
  MarketplaceMediaItem,
} from "@/lib/marketplace/marketplace-data";
import styles from "./product.module.css";

// Some early catalog entries refer to a retired media directory.
function mediaPath(src: string) {
  if (src === "/help-editorial/pencil-solutions.png")
    return "/services/mobile-apps-saas.jpg";
  if (src.startsWith("/business-sectors/") && src.endsWith(".jpg"))
    return src.replace("/business-sectors/", "/sectors/");
  if (
    src.startsWith("/about/") ||
    src.startsWith("/explore-pencil/") ||
    src === "/solutions/feliz-ai.mp4"
  )
    return src;
  return null;
}

function Media({
  item,
  ar,
  expanded,
}: {
  item: MarketplaceMediaItem;
  ar: boolean;
  expanded: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [playing, setPlaying] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const title = (ar ? item.titleAr : item.titleEn) ?? "";
  if (failed)
    return (
      <div className="flex h-full flex-col items-center justify-center gap-2 text-sm">
        <ImageOff />
        {ar ? "تعذّر عرض الملف" : "Preview unavailable"}
      </div>
    );
  return (
    <>
      {!loaded && (
        <div
          role="status"
          className="absolute inset-0 grid place-items-center bg-neutral-100 text-sm text-neutral-700"
        >
          {ar ? "جارٍ التحميل…" : "Loading preview…"}
        </div>
      )}
      {item.type === "image" ? (
        <Image
          src={item.src}
          alt={title}
          fill
          unoptimized
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={expanded ? "object-contain" : "object-cover"}
        />
      ) : (
        <>
          <video
            ref={(node) => {
              video.current = node;
              if (node && node.readyState >= 2) setLoaded(true);
            }}
            className={
              expanded
                ? "relative h-full w-full object-contain"
                : "absolute inset-0 h-full w-full object-cover"
            }
            muted
            playsInline
            preload="auto"
            onLoadedData={() => setLoaded(true)}
            onError={() => setFailed(true)}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            aria-label={title}
            src={item.src + "#t=0.1"}
          />
          {expanded && (
            <Button
              size="icon"
              variant="secondary"
              className="absolute start-4 top-4 z-10 rounded-full bg-white text-black"
              aria-label={
                playing ? (ar ? "إيقاف مؤقت" : "Pause") : ar ? "تشغيل" : "Play"
              }
              onClick={() => {
                if (playing) video.current?.pause();
                else video.current?.play().catch(() => setPlaying(false));
              }}
            >
              {playing ? <Pause /> : <Play />}
            </Button>
          )}
        </>
      )}
    </>
  );
}

export function ProductGallery({
  product,
  ar,
}: {
  product: MarketplaceProduct;
  ar: boolean;
}) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const gallery = (
    product.gallery?.length
      ? product.gallery
      : [{ type: "image" as const, src: product.imageSrc }]
  ).flatMap((item) => {
    const src = mediaPath(item.src);
    return src ? [{ ...item, src }] : [];
  });
  const item = gallery[index];
  const title = ar ? "معرض المنتج" : "Product gallery";
  if (!item)
    return (
      <div className={styles.gallery}>
        {ar ? "لا توجد وسائط" : "No media available"}
      </div>
    );
  const controls = (
    <div className={styles.controls}>
      <Button
        variant="outline"
        size="icon"
        className="rounded-full bg-white text-black"
        aria-label={ar ? "السابق" : "Previous preview"}
        onClick={() => setIndex((index + gallery.length - 1) % gallery.length)}
      >
        {ar ? <ChevronRight /> : <ChevronLeft />}
      </Button>
      <span dir="ltr" aria-live="polite" className="sr-only">
        {index + 1} / {gallery.length}
      </span>
      <Button
        variant="outline"
        size="icon"
        className="rounded-full bg-white text-black"
        aria-label={ar ? "التالي" : "Next preview"}
        onClick={() => setIndex((index + 1) % gallery.length)}
      >
        {ar ? <ChevronLeft /> : <ChevronRight />}
      </Button>
    </div>
  );
  const caption = ar ? item.titleAr : item.titleEn;
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <section
        className={styles.gallery}
        data-expanded={open}
        aria-label={title}
      >
        <div className={styles.frame}>
          {!open && (
            <Media key={item.src} item={item} ar={ar} expanded={false} />
          )}
          <DialogTrigger asChild aria-controls="product-gallery-dialog">
            <Button
              variant="secondary"
              size="icon"
              aria-label={ar ? "تكبير المعاينة" : "Expand preview"}
              className="absolute end-3 top-3 z-10 size-8 rounded-full bg-white/90 text-black shadow-sm"
            >
              <Expand />
            </Button>
          </DialogTrigger>
          {gallery.length > 1 && !open && controls}
        </div>
      </section>
      <DialogContent
        id="product-gallery-dialog"
        aria-describedby={undefined}
        dir={ar ? "rtl" : "ltr"}
        className="z-[120] max-h-[90dvh] overflow-y-auto rounded-3xl bg-white p-3 sm:max-w-5xl sm:p-6"
      >
        <DialogTitle className="px-5 text-center">
          {caption ?? title}
        </DialogTitle>
        <div className="relative h-[50dvh] overflow-hidden rounded-xl bg-neutral-100 sm:h-[60dvh]">
          <Media key={item.src} item={item} ar={ar} expanded />
          {gallery.length > 1 && controls}
        </div>
        <div className="flex min-w-0 items-center justify-center gap-2 sm:gap-3">
          {gallery.map((entry, i) => (
            <Button
              className="h-10 w-[20%] max-w-16 overflow-hidden rounded-lg p-0 aria-pressed:border-[#2057ff] aria-pressed:ring-1 aria-pressed:ring-[#2057ff] sm:h-12"
              variant="outline"
              key={entry.src}
              aria-label={(ar ? entry.titleAr : entry.titleEn) ?? title}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
            >
              {entry.type === "video" ? (
                <Play />
              ) : (
                <Image
                  src={entry.src}
                  alt=""
                  width={64}
                  height={48}
                  unoptimized
                  className="h-full w-full rounded-lg object-cover"
                />
              )}
            </Button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
