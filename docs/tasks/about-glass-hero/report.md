# Animated About hero

Replaced the initial CSS-only backdrop with a lazy-loaded Three.js scene adapted from [PagerDuty section 03](https://21st.dev/community/sites/www.pagerduty.com?section=03-section). Glass panels move on entry, during idle and with scroll. A moving point light highlights their edges. The three PENCIL verbs now loop every six seconds. The CSS background remains for WebGL fallback. Reduced motion disables both animations. The lockfile also reflects existing manifest pins for Emotion and Framer Motion.

Chrome with software WebGL verified the full-size canvas at 1120 by 690 and 390 by 844, all three words cycling, and canvas teardown on reduced motion. See evidence/about3d.log, the about3d screenshots and webgl.cjs. Earlier abglass captures record the initial layout only. Focused TypeScript and lint checks passed in check0.log and check1.log. Hardware performance and a full production build were not tested.
The Arabic wordmark now uses connected text with a right-to-left reveal and matching CTA spelling. Chrome verified both languages at six sizes. See evidence/aboutname.log and aboutname captures. Focused TypeScript and ESLint results are in name0.log and name1.log.
Arabic wordmark update uses U+066E without a kashida for the connected medial shape with a star for the noon dot. The accessible name remains standard Arabic. Verified on six viewport sizes and captured close-ups in evidence/aboutnoon files.

