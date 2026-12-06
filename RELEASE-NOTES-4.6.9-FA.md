# NOORÉVA 4.6.9 — Journal Experience & Global Streaming Loading

## Journal boutique entrance
- Reuses the shared two-door NOORÉVA boutique entrance with a dedicated editorial category.
- The opened interior reveals a custom domed optical library with an open book artwork and an eyewear-inspired cover detail.
- Localized welcome, central headline, editorial description and scroll cue for journal discovery.

## Journal discovery
- Added a searchable editorial library with URL-backed query state.
- Added sorting by newest, oldest, most viewed and popularity.
- Added six published editorial demo stories so pagination and sorting are immediately usable.
- Added six-item URL-backed pagination and replayable, staggered article-card reveals.
- Article cards now use independent framed surfaces, refined metadata and responsive image treatment.

## Global navigation loading
- Added a slim NOORÉVA progress line at the top edge during same-site navigation.
- Added custom route-start/route-finish hooks for query-based journal controls.
- Added App Router streaming skeletons for all locale pages and a journal-specific skeleton.
- Respects reduced-motion preferences.

## Validation status
- Automated regression tests: **178 passed, 0 failed**.
- Local asset validation: passed (13 required assets present; no external stock-image URLs found in 110 source files).
- Next.js production build, full TypeScript, ESLint and browser visual QA are not run in this packaging environment because project dependencies are not installed.
