# SuperFeliz hero

Adapted [Relevance AI section 01](https://21st.dev/community/sites/relevanceai.com?section=01-section) to PENCIL in English and Arabic. Kept the existing wave paths, spark field and model picker. Added a local menu, a new animated SVG with directional gaze, blink and greeting, and bilingual text. The shared header returns below the hero. The picker links to All models because individual profile anchors do not exist in the rendered carousel.

## QA

- See evidence/comparison.png for the reference above the local rendering. Both desktop heroes measure 1440 by 624. Branding, copy, character outline, links and menu content are specific to PENCIL.
- Chrome checks in evidence/sfcheck.log cover 320, 390, 980 and 1440 pixel widths, English and Arabic, mobile and desktop menus, Escape dismissal, language switching, the model picker, reduced motion, model navigation and chat routing. The browser script and focused TypeScript config in evidence were run from the repository root.
- Focused TypeScript and ESLint checks passed in check0.log and check1.log. The governance result is in check2.log.
- Repository-wide TypeScript remains blocked by archived files under docs, including the unresolved reveal import in business-features-section.tsx. See project-types.log. No production build success is claimed.
