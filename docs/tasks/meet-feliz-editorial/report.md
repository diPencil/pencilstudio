# Meet SuperFeliz editorial wall

## Scope and acceptance

Replace the home page tunnel at #super-feliz with a three-row curved collage using the existing nine SuperFeliz photos. Keep the site header and other sections intact. Match the Sera Atelier campaign typography, cream overlay, opposing 16 px/s movement, row drag and playback control. Support English, Arabic and reduced motion.

## Implementation

The component draws moving rounded cards onto an intermediate canvas and remaps vertical strips onto the visible canvas. A CSS mask softens the edges. The rendering technique and assets differ from the reference WebGL store. The locally hosted Cormorant Garamond font includes its license. The primary and secondary links open SuperFeliz and Ask Feliz.

## Verification

See evidence/check.cjs, wallqa.log and the two screenshots for the desktop and phone checks. The script compares canvas pixels before and after pause, drag and resume. The Arabic test starts with reduced motion enabled. See types.log and lint.log for scoped checks and gate.log for governance. No production build or deployment was performed.
