# Marketplace Search-First Hero

## Goal

Replace the marketplace's shared, image-heavy editorial hero with a simpler
search-first layout that helps visitors discover real products quickly.

## Acceptance criteria

- The hero prioritizes a concise bilingual heading, product search, and category
  shortcuts instead of three equal video cards.
- Search submits to the existing catalog filters; category shortcuts apply the
  existing category filter and move the visitor to the catalog.
- Keyboard access, visible focus, RTL/LTR, and mobile layouts are preserved.
- The selected visual direction is recorded in `.21st/design.json`.

## Design contract

- **Screen job:** help visitors find a ready digital product.
- **Primary action:** search products; secondary actions: browse a category.
- **Required content:** marketplace headline, localized description, search,
  all existing product categories, and concise marketplace context.
- **Responsive rule:** compact single-column search flow on mobile; editorial
  content and catalog context may sit side-by-side on wide screens.
- **Keep:** PENCIL's light paper palette, blue accent, Arabic/English support,
  existing product data, and catalog behavior.
- **Reject:** large decorative video cards, extra gradients, and new duplicate
  filtering logic.

## Context snapshot

The working tree already contains uncommitted RTL typography work and a
`package.json` edit. Those changes are outside this task and must be preserved.
The branch is `main`; the current marketplace route is `app/marketplace/page.tsx`
and renders `MarketplacePage`.

## Implementation and verification

Use the existing design-system input and button, reuse the marketplace's
search/category state, then verify the route in the browser at desktop and
mobile widths in both languages.
