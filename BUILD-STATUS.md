# Build status — 4.6.21

- Regression suite: passed — 204 tests, 0 failures (`npm run check`).
- Local asset check: passed — 13 required assets present; no remote stock-image URLs found in 113 source files.
- Services overview: added the shared scroll-led double-door intro with a handshake emblem and redesigned animated service cards with full-card navigation to dedicated pages.
- Service detail pages: added localized, statically generated pages for frame consultation, virtual try-on and personal shopping, each with a service overview, benefits, steps and a relevant next action.
- Sitemap: active service detail routes are included for both locales.
- TypeScript syntax transpilation: passed for the five changed TS/TSX modules; this is a syntax check, not a full project typecheck.
- Next.js production build, full TypeScript check, ESLint and browser visual QA: not run; project dependencies are not installed in the packaging environment.
