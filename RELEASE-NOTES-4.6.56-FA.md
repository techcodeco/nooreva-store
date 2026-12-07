# NOORÉVA 4.6.56 — Navbar spacing and frame chooser cleanup

- Slightly increased horizontal spacing between desktop navigation links while keeping the navigation group visually balanced with a clearer gap from the brand wordmark.
- Tuned the 901–1220px navigation spacing independently so links remain distinct without spreading across the header or changing to the hamburger menu.
- Removed the horizontal progress rail beneath the five face-shape cards; hovering or selecting a frame no longer draws a line beneath the options.
- Removed the now-unused progress markup, all related CSS rules and the per-frame inline scale transform; no hidden or disabled progress widget remains.
- Preserved the current frame highlight, navigation behavior, mobile layout and existing hover/keyboard accessibility.
- Added regression coverage for spacing, progress-rail removal and release synchronization.

## Verification

- Automated tests: 0 failures (see terminal run in the delivery summary).
- Local asset check: run and reported in the delivery summary.
- Production Next.js build and browser visual QA were not run in this environment.
