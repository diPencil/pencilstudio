# Hero headline scale (homepage, English)

## Goal

The English hero type on the homepage reads too large at desktop widths. Reduce the
headline and the supporting line a step, without touching the Arabic hero.

## Scope

- In scope: `components/home/hero-section.tsx` — Tailwind size classes of the English
  `h1` and the description paragraph.
- Out of scope: Arabic sizes, hero imagery, vortex background, dock, side rails,
  animation timings, every other section.

## Acceptance criteria

1. The English headline is visibly smaller at md/lg/xl breakpoints and equal in the
   base breakpoint ratio.
2. The second, italic line keeps scaling from the headline (`0.74em`), so it shrinks too.
3. The description line drops one Tailwind step.
4. The Arabic branch is byte-for-byte unchanged.
5. ESLint and scoped TypeScript pass; governance gate green.

## Git snapshot (before the change)

Branch `main`, single baseline commit `d1d43c8`, working tree already carried the
uncommitted marketplace work from `marketplace-product-editorial`.

## Steps

1. Measure the current computed sizes in the browser.
2. Replace the English `h1` size classes and the description size classes.
3. Re-measure, lint, type check, run the gate.
4. Record results in `report.md` and `evidence/`.
