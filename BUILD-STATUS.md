# Build status — 4.6.20

- Regression suite: passed — 197 tests, 0 failures (`npm run check`).
- Local asset check: passed — 13 required assets present; no remote stock-image URLs found in 111 source files.
- Navbar search: search icon now opens an in-place, localized live-search panel on desktop and mobile; matches published products across eyewear, contact lenses and accessories without redirecting to a search page.
- Cart badge: fixed 20×20px circular count indicator, capped visually at `99+`; the accessible cart label retains the exact item count.
- Next.js production build, full TypeScript check, ESLint and browser visual QA: not run; project dependencies are not installed in the packaging environment.
