# Report — Hero headline scale (homepage, English)

**Status:** Delivered, uncommitted on `main`.
**Date:** 2026-12-14
**Plan:** [plan.md](plan.md)

## What changed

`components/home/hero-section.tsx`, English branch of the locale ternaries only.

| Element | Before | After |
| --- | --- | --- |
| `h1` size classes | `text-[3.1rem] md:text-[4.2rem] lg:text-[5.3rem] xl:text-[6.4rem]` | `text-[2.6rem] md:text-[3.5rem] lg:text-[4.4rem] xl:text-[5.3rem]` |
| Description classes | `text-lg md:text-xl` | `text-base md:text-lg` |

The italic second line inherits from the `h1` through `text-[0.74em]`, so it shrinks with
it and keeps its proportion. No component structure, animation, image, or layout value
was touched.

Resolved headline sizes: 49.6 / 67.2 / 84.8 / 102.4 px before, 41.6 / 56 / 70.4 / 84.8 px
after (base / md / lg / xl).

## Evidence

- `evidence/hero-sizes.txt` — computed styles before and after, captured from the running
  dev server at a 1000px viewport.
- `evidence/lint.txt` — ESLint, exit 0 (one pre-existing warning: unused `Image` import).
- `evidence/types.txt` — `tsc -p tsconfig.hero-scope.json`, exit 0.
- `evidence/governance.txt` — `python docs/scripts/verify-project.py`, green, 199 checks.

## Not verified

- Breakpoints above md were not measured at runtime: this session cannot resize the
  browser viewport. The lg/xl numbers are the class values converted to pixels.
- The Arabic hero was not re-measured at runtime because `?lang=ar` does not switch the
  homepage locale in this build; its classes are unchanged in the source.
- No screenshot: the browser pane reports that it needs a visible tab.
