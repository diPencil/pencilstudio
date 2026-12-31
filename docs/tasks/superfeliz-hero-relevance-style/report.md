# Report — SuperFeliz hero, exact replica of the Relevance AI hero

**Status:** Delivered, uncommitted on `main`.
**Date:** 2026-12-14
**Plan:** [plan.md](plan.md)
**Reference:** Relevance AI hero, 21st Sites `relevanceai.com` section `01-section`.

## What changed

The `/superfeliz` hero was rebuilt as a 1:1 replica of the reference section. The
previous pass kept PENCIL-only controls inside the hero, added a dark scrim and kept a
hollow headline line; the owner rejected that, so the hero now uses the reference's own
stylesheet values and markup, and the PENCIL-only controls moved below it.

| File | Change |
| --- | --- |
| `components/superfeliz/superfeliz-hero.tsx` | Rewritten: reference hero markup (headline, lede, two pills, back wave, 8 sparks, mascot, front wave) followed by a slim model-picker strip. |
| `components/superfeliz/superfeliz-hero.module.css` | Rewritten with the reference's own values: gradient stops, 624px hero, 1200px copy column, `clamp(48px,5vw,72px)` 500-weight `-0.045em` headline, 20px/1.5 lede, 48px 99px-radius pills, 280px wave band, sparks `5.6s steps(14)`, 128px mascot `bottom:14px` with 11s tilt + 7.5s wobble, mobile rules at `≤767px`, reduced-motion rules. Scrim and hollow outline removed. |
| `components/superfeliz/superfeliz-page.tsx` | Unchanged in this revision; still renders `<SuperFelizHero isRtl={isRtl} />`. |
| `components/superfeliz/pro-crown-lottie.tsx` | Unchanged; used by the picker strip. |
| `.21st/design.json` | Decision entry updated for the exact-replica direction. |

### Taken verbatim from the reference

- Gradient `linear-gradient(180deg,#1a1450,#2f2592,#4d40ec 40%,#8682ff,#b9b4ff 76%,#dcd9ff 90%,#f2efff)`.
- Hero `min-height:624px`, copy column `max-width:1200px; gap:20px`, button row `gap:10px; margin-top:6px`.
- Headline, lede and pill sizes/weights/colours, including the glass secondary pill
  (`#ffffff24`, inset `#fff6` ring, `blur(8px)`, weight 500) and primary hover `#e8e5ff`.
- Both wave SVG layers: exact path data, fills, opacities, radial glow stops, viewBox and
  280px height.
- The 8-spark field: same positions, sizes, delays, box-shadow, `rise 5.6s steps(14)`.
- Mascot box and motion: 128×128, `left:50%`, `bottom:14px`, tilt 11s
  `cubic-bezier(.45,0,.25,1)` + wobble 7.5s `±1.5deg`.
- Mobile breakpoint: `min-height:0`, copy `padding:40px 20px 196px` equivalent, gap 18px,
  h1 `clamp(40px,11vw,48px)/1.04`, lede 17px, stacked buttons `max-width:320px`.
- Reduced motion: hero animations and transitions off, sparks hidden.

### Content mapping (and the two adjustments)

| Reference | Ours |
| --- | --- |
| "Grow revenue with AI Factories for GTM" | "One family." / "Four minds." — two lines, both solid white |
| lede | "Pick your mind and jump into chat." |
| "Read announcement" (white pill) | "Ask Feliz" → `/askfeliz` |
| "Explore Factories" (glass pill) | "Meet the family" → `#models` |
| Invent mascot | SuperFeliz mark in the same 128px box |

Adjustments, stated plainly:

1. **Header overlap.** The site's fixed `Header` (64px) overlays the top of the hero, so
   the copy column padding-top is `116px` instead of the reference's `40px` after its
   in-hero 76px nav. Result: the headline sits at `y=116`, the same absolute position as
   the reference. The reference nav bar itself is not copied; the site header stays.
2. **Picker strip.** The reference hero contains no model picker, badges, tagline or
   stats. To keep that functionality without touching the hero, they now live in a slim
   strip directly below the hero on `#f2efff` (the hero's last gradient stop). `Ask
   Feliz` remains in the hero as the primary action.

## Verification

- `evidence/hero-measurements.txt` — DOM measurements at 1000×700 (EN + AR) and
  340×672 (EN + AR), compared against the reference values measured on the archive
  preview.
- `evidence/desktop-1440.png`, `evidence/tablet-768.png`, `evidence/mobile-500.png` —
  headless Edge screenshots of the rendered page, inspected by eye.
- `evidence/lint.txt` — ESLint exit 0 for `superfeliz-hero.tsx`, `pro-crown-lottie.tsx`,
  `superfeliz-page.tsx`. The 13 remaining warnings are pre-existing dead code in
  `superfeliz-page.tsx`.
- `evidence/types.txt` — scoped `tsc` exit 0.
- `evidence/governance.txt` — governance gate green.

### Results at 1000×700 (English)

- Hero 994×624, gradient identical to the reference, no scrim, no horizontal overflow.
- h1 at `y=116`, 50px/55px, weight 500, letter-spacing -2.25px, no text stroke.
- Lede 20px/30px `rgba(255,255,255,0.88)`, max-width 600px.
- Pills 48px tall, radius 99px, 15px; primary white with `#1a1450` text; secondary
  `rgba(255,255,255,0.14)` with white text at weight 500.
- Wave band `y=344`, 994×280, 2 back paths + 3 front paths (reference path data).
- Mascot wrapper 128×128 at `bottom:14px`, tilt 11s and wobble 7.5s computed.
- 8 sparks with the reference inline styles and `steps(14)` timing.
- Picker strip: active-model tab switches the tagline for all four models; links intact.
- Arabic: RTL, Alexandria, h1 50px/64px, no overflow.
- Mobile 340px: 569px tall EN / 588px AR, h1 40px, stacked 294px buttons, picker wraps
  to two rows of two tabs, no overflow.
- Console: no errors from the hero. One pre-existing browser error comes from
  `components/layout/footer.tsx` line 66 (its inline `<style>` `@import` of Plus Jakarta
  Sans is refused); that file is untouched and not modified by this task.

## Known limits

- The in-app browser tool cannot screenshot a hidden tab, so the visual captures were
  produced with headless Edge against the same dev server (1440, 768 and 500px wide).
- Animations (spark rise, mascot tilt/wobble) do not advance in the hidden tab; the
  screenshots catch their initial frames and the evidence rests on computed values and
  keyframes.
- Widths between 768px and 999px follow the desktop rules (the h1 clamps with viewport
  width); only 768 and 1000 were measured.
- "Full profile" still points at `#model-<slug>`, which has no matching id in the
  models carousel; pre-existing, left as is.
- The dark ticker band (`bg-neutral-900`) still follows; it now sits under the pale
  picker strip.
