import { Plus } from "lucide-react";
import { felizModels } from "@/lib/feliz/feliz";
import styles from "./feliz-lanes.module.css";

export function FelizLanes({ isRtl }: { isRtl: boolean }) {
  const names = felizModels.map((model) => {
    const tier = isRtl
      ? model.tier === "Free"
        ? "مجاني"
        : "احترافي"
      : model.tier;
    return (isRtl ? model.nameAr : model.name) + " · " + tier;
  });
  const tasks = (slug: string) => {
    const model = felizModels.find((item) => item.slug === slug);
    return (isRtl ? model?.formulaAr : model?.formulaEn) ?? [];
  };
  // Numbers are the empty pill widths in About's staggered layout.
  const rows = [
    [110, ...names.slice(0, 2), 260, 138, ...names.slice(2), 275],
    [...tasks("oper"), 235, 112, ...tasks("superfeliz"), 205],
    [140, ...tasks("tech"), 240, ...tasks("gen"), 160, 210],
  ];

  return (
    <section
      aria-label={isRtl ? "قدرات فيليز" : "Feliz capabilities"}
      className={`${styles.lanes} flex flex-col gap-3.5 sm:gap-4.5 overflow-hidden bg-white py-10 sm:py-14 select-none`}
      dir="ltr"
    >
      {rows.map((cells, row) => {
        return (
          <div className={styles.track} key={row}>
            {[0, 1, 2].map((copy) => (
              <div
                className={`${styles.group} flex items-center gap-3 sm:gap-4 pe-3 sm:pe-4 shrink-0`}
                key={copy}
                aria-hidden={copy !== 0}
              >
                {cells.map((cell, i) =>
                  typeof cell === "number" ? (
                    <div
                      key={i}
                      aria-hidden
                      className="h-12 sm:h-14 rounded-full bg-neutral-100/90 border border-neutral-200/90 shrink-0"
                      style={{ width: cell }}
                    />
                  ) : (
                    <div
                      key={i}
                      dir={isRtl ? "rtl" : "ltr"}
                      className="h-12 sm:h-14 px-6 sm:px-7 rounded-full bg-[#2057ff] text-white flex items-center gap-2.5 font-bold text-xs sm:text-sm tracking-wide shrink-0 motion-safe:transition-transform duration-300 motion-safe:hover:scale-105 shadow-md shadow-blue-500/20"
                    >
                      <Plus
                        aria-hidden
                        className="h-4 w-4 sm:h-5 sm:w-5 shrink-0"
                        strokeWidth={2.5}
                      />
                      <span className="whitespace-nowrap">{cell}</span>
                    </div>
                  ),
                )}
              </div>
            ))}
          </div>
        );
      })}
    </section>
  );
}
