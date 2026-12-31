"use client";

import { Reveal } from "@/components/shared/motion/reveal";
import { PencilButton } from "@/components/ui/pencil-button";

interface StudioContactPanelProps {
  id: string;
  badge: string;
  title: string;
  accent: string;
  description: string;
  actions: { href: string; label: string }[];
  note?: string;
}

export function StudioContactPanel({
  id, badge, title, accent, description, actions, note,
}: StudioContactPanelProps) {
  return (
    <section id={id} className="relative scroll-mt-24 container-custom py-16 md:py-20">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.25rem] sm:rounded-[2.75rem] bg-gradient-to-br from-[#143eb8] via-[#2057ff] to-[#0f34a4] px-6 py-14 text-center text-white shadow-2xl shadow-blue-500/20 sm:px-12 md:px-16 md:py-20">
          {/* Dot Matrix & Ambient Glows matching /solutions reference */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff18_1px,transparent_1px)] [background-size:20px_20px]" />
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl" />
          <div className="pointer-events-none absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-blue-900/40 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-4xl">
            <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-mono font-bold uppercase ltr:tracking-wider text-white backdrop-blur-md">
              {badge}
            </span>
            <h2 className="mt-5 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal ltr:tracking-tight text-white leading-[1.14] rtl:leading-snug">
              {title}{" "}
              <span className="block font-light italic text-blue-100">{accent}</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm md:text-base leading-relaxed text-white/85">
              {description}
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
              {actions.map(({ href, label }, index) => (
                <PencilButton
                  key={href}
                  href={href}
                  target={href.startsWith("https://") ? "_blank" : undefined}
                  variant={index === 0 ? "primary" : "outline"}
                  iconColor="original"
                  className="w-full max-w-72 sm:w-auto focus-visible:ring-white focus-visible:ring-offset-blue-700"
                >
                  {label}
                </PencilButton>
              ))}
            </div>
            {note && <p className="mt-5 text-xs leading-relaxed text-blue-100">{note}</p>}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

