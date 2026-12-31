# Product detail pages

Scope covers the shared product detail template and the ten existing product routes. The opening adapts section 06 from the supplied Adapty capture, using its gradient in PENCIL blue, a three-step illustrative flow, a gallery and linked feature summaries. The navigation, page width, two-part headings and action buttons follow the marketplace. The text below uses an example for each product, followed by tasks, technology, handover terms and inquiry options.

## Content and media

English and Arabic stories are based on the existing catalog. The miniature screens and examples illustrate use cases. They are not live product screens or customer testimonials. The gallery resolves moved sector images, uses the local mobile-app illustration and omits missing clips. The catalog files and pricing terms were left in place. The gallery contains two to four available entries per product.

## Verification

- Browser checks covered all ten detail URLs across English and Arabic and widths from 320 to 1536 pixels. See evidence/marketproduct.log and route screenshots.
- Verified play and pause for SuperFeliz, gallery navigation and expanded previews, and customization selection in the Arabic and English request dialogs. No WhatsApp messages or emails were sent.
- The content check verifies ten matching slugs, both languages, four capabilities per story and available gallery files.
- Focused type and lint checks returned exit code 0. The type-check scope is recorded in evidence/types-scope.txt.
- No deployment or Git commit was performed.
- Project-wide ESLint still reports 14 errors outside the changes. The production bundle compiled, but the type check failed on the existing missing ./reveal import in docs/archive/scratch/backups/business-features-section.tsx. See evidence/project-lint.txt and evidence/build.txt.

## Related systems, gallery and delivery follow-up

- Adapted the four original section 03 illustrations, texture and hover transitions to PENCIL blue. The first four eligible products are linked with category matches first. The current product is excluded. Desktop scrolling, drag, arrows, RTL and the stacked mobile layout were checked locally.
- Gallery images fill their card. Both views place navigation inside the media bounds. The counter is available to assistive technology only. The lightbox hides the site header, retains a single thumbnail row and provides video playback. Verified that closing restores the header.
- The delivery panel reuses the consultation chart within its existing bounds. The title and radio controls use contrasting colors. The chart is lower on mobile to keep the text clear.
- Evidence includes related-check.log, expanded-gallery.log, pencil-delivery.log, related-lint.txt and related-types.txt. The follow-up uses targeted checks and does not resolve the previously recorded repository build and lint failures.
The final delivery background spans the full viewport width without rounded corners. Its inner grid uses the same container-custom class as the product overview. The final measurements in pencil-delivery.log supersede delivery-first-pass.log.

## Product heading and sidebar

The opening now uses the product stack entries for a compact logo row. Each combined entry has one representative mark and its full name in the title and accessible label. The full stack remains in the article. The lead paragraph and actions follow the specification rows. Product details links directly to the overview heading area. The delivery section is unchanged.

The focused lint and type checks passed. In the browser log an initial wait for the overview fragment ran before navigation on each page. Those initial timeouts are test setup noise. The subsequent details entries record the URL and actual top position after activation. The demo checks opened the form without submitting it.

## Sales count and documentation badge

The sales figure and its unit now share one bold run, and a document icon precedes the documentation badge so both items in the row start with an icon. The trailing check badge keeps its blue fill. The row is present on all ten products; the counts are editorial values chosen for the catalog and live in lib/marketplace/marketplace-data.ts, one line per product, and are not measured sales data.

Evidence: meta-bold-icon-browser.txt covers the ten routes plus the Arabic row, meta-bold-icon-lint.txt and meta-bold-icon-types.txt are the focused checks, and meta-bold-icon-governance.txt is the gate run.

### Stack mark size

The technology circles above the product heading are smaller: 38px instead of 44px with a 20px mark, and 34px below 900px. The circle diameter is a single custom property, so the connector line follows it. Sizes are recorded in meta-bold-icon-stack-size.txt.

### Meta row, sidebar and delivery actions

The rating now sits in the row next to the documentation badge, the green star uses the same 16px mark, and the documentation check sits before its label instead of after it. The sidebar keeps a single full-width request button, stays sticky at 88px while the article scrolls, and uses a tighter scale: 20px heading, 13px specification rows, 14px summary text. The delivery band still offers both actions, now with equal widths in one row. Measurements are recorded in sidebar-meta-delivery-browser.txt.

### Delivery action width

After the first pass the two delivery buttons filled the whole band at 249px each, which read as too wide. They are now capped at 200px (`flex: 1 1 0` plus `max-width: 12.5rem`), still equal and on one row, with the labels fitting comfortably inside. The cap keeps them side by side instead of wrapping on narrow widths. Numbers are recorded in delivery-buttons-narrower.txt.

### Overview copy scale

The product article set under "Why are collections trailing sales?" was too large next to the rest of the page. The body drops from 20px to 17px with a 1.7 line height, the section heading from 52px to 40px, and the sub-headings from 32px to 24px. Recorded in overview-typography.txt.



Product titles use a single medium-weight style. Stack marks are circular and connected. The supplied sales and documentation fields are optional. The title checks and product-title screenshots record the final appearance.
