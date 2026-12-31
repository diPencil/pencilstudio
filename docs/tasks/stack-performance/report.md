# Homepage stack animation

## Scope
Keep the 41 interactive technology labels and increase the visibility of the wave background while reducing animation work.

## Changes
Reduce collision solver work and cap catch-up steps. Skip redundant transforms on sleeping labels. Composite the two wave layers separately with stronger strokes and a central gradient. Delay the adjacent cinematic gallery until it enters the viewport. The baseline did not record gallery work during the sample, so the gallery is not a confirmed cause.

## Evidence and QA
See evidence/status.txt and perf.cjs. The local development desktop sample recorded 25 frames in approximately six seconds before changes and 86 after optimization, before the final wave adjustment (before.log and after.log). The separate warm run in wavefinal.log recorded 143 frames, 41 visible labels and a drag position change. See wavefinal.png and wavephone.png for snapshots. The mobile snapshot is mid-motion and does not verify settled spacing. Frame counts vary with device and development server load. No production benchmark. Scoped checks and the repository gate are recorded under ../work-preview/evidence.
