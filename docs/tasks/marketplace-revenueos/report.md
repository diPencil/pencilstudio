# Marketplace showcase

The marketplace now uses the supplied RevenueOS hero with PENCIL typography, blue lighting, and white studio marks. Four tabs group the existing ten systems. Mobile apps have a separate tab. The desktop layout places the title opposite the description and actions.

The scale panel derives counts from the catalog. Section 11 adapts the expanding panels to PENCIL branding, growth and hosting services. The three illustrated delivery paths use the original customization dialog and contact route. The legacy search and card experience remains available in the existing component when no showcase is provided. No product data or detail routes were changed.

## QA

See the evidence directory for Chrome captures, browser checks and tool output. Local testing covers English and Arabic, tab selection, preview images, paths and opening the customization dialog. No form was submitted. Browser font selection may use fallbacks when Google Fonts is unavailable.

The project build compiled the bundle but stopped at an unresolved Reveal import in docs/archive/scratch/backups/business-features-section.tsx. Full lint reported 14 errors, including an existing explicit any in the legacy marketplace filter. The focused lint log covers the new components and route. No deployment was performed.

## Scale heading follow-up
Use the Signature Capabilities size and line height with a light italic second line in translucent white for the blue background. Keep the original wording and alignment in both locales.

## Service scenes, consultation and badge

The three service scenes illustrate brand assets, a store campaign and cloud deployment. They are illustrative UI, with no live analytics or server monitoring. The existing service links remain intact. Narrow viewports show one full-size scene and three selectors. The consultation uses section 07 chart layers and local SVGs. The chart scales from the original 1080px design to the entire section width. The CTA keeps the contact and WhatsApp destinations with shorter localized copy and an internal link to the system selector. The notch uses the existing SuperFeliz SVG.

Chrome evidence includes viewport and chart widths, service destinations, the badge and the contact links. The link checks did not send messages. The checks for this update are recorded in cards-browser.txt, cards-lint.txt and cards-governance.txt. The earlier project-wide build and lint blockers remain outside this update.
## Studio buttons and notch edge

Action links use the same PencilButton primary and white variants as the home design step. Buttons wrap on narrow screens. The curved SVG edges overlap the blue background by one pixel and the badge center covers fractional rounding at the top edge. The marketbtn captures supersede the earlier CTA and notch screenshots. The 1536px capture uses a device scale factor of 1.25. The delivery anchor, original colored icons and button sizes were checked locally.
## Marketplace section widths

The hero, system preview, statistics, service scenes and delivery grid now use container-custom from the solutions page. The preview fills available space without transform scaling. The consultation remains edge to edge.

Chrome measurements in marketwidth.log show matching content margins and widths at ten viewport sizes from 320px through 1920px, in English and Arabic. At 1536px the content measures 1440px with 48px side margins. The diagnostic named clipped flags scroll dimensions larger than the element box, including the English heading with visible overflow. The 1536px screenshot shows the full heading and mark. The marketwidth screenshots supersede earlier width captures.
