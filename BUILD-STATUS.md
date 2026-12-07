# Build status — 4.6.48

- Rebuilt the homepage Journal feature with the same responsive `face-guide` editorial panel structure as the face-finder feature; Journal-specific image, copy, details and CTA are retained.
- Removed obsolete one-off `.journal-teaser` CSS after the two homepage features began sharing the same component styling.
- Moved the seasonal hero note inward from the image edge on desktop and mobile so it remains fully visible.
- Anchored the homepage mobile entrance caption with physical viewport gutters and safe-area-aware spacing; the text no longer relies on a horizontal half-width transform.
- Preserved the homepage-only scroll-driven double doors, desktop caption behavior and reduced-motion handling.

## Validation

- `npm run check`: 215/215 automated tests passed; local-asset check passed (18 required assets present, no remote stock-image URLs in 115 source files).
- TypeScript/TSX syntax check: passed for the three affected storefront components.
- CSS parser: passed for 3,038 top-level rules.
- Full Next.js production build and visual browser test: not run because project dependencies are not installed in this environment.

## 4.6.50 — Desktop typography readability
- Automated suite: 223/223 passed (`npm run check`).
- Local asset check: 18 required assets present; no remote stock-image URLs found in 115 source files.
- PostCSS parser successfully parsed `src/app/globals.css`.
- Desktop type scale is scoped to viewports >= 901px; mobile/tablet rules remain unchanged.
- Next.js production build and browser visual QA were not run in this environment (Next.js CLI/dependencies are not installed locally).
