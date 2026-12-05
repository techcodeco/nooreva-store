# Build and QA Status — NOORÉVA 4.4.5

## 4.4.5 Boutique doors and pinned scroll reveal (2026-12-04)

- Door copy is physically nested inside each panel: left door carries NOORÉVA and its tagline; right door carries the Persian/English invitation. As the panels rotate and move beyond the viewport, their text travels with them.
- Added a hidden interior welcome line that reveals only as the doors begin to open.
- Replaced free-running scroll progress with a sticky stage and bounded track distance. The doors finish opening while the full scene remains in the viewport.
- Added stronger hinge-based perspective rotation, door thickness edge, inset frame and layered material/shadow treatment.
- `node --experimental-strip-types --test tests/*.test.mjs`: 86/86 passed.
- Targeted boutique entrance suite: 11/11 passed.
- `npm run check` cannot proceed to lint/assets/test stages because `node_modules` is absent (`next`, `react`, and related type declarations cannot be resolved). Run `npm install`, `npm run check`, and `npm run build` locally.
- Real-browser visual QA remains required on desktop and mobile; no claim of completed visual browser testing is made.

## 4.4.1 Eyewear hero compact refresh (2026-12-04)

- Reduced desktop eyewear hero height to 348px and tablet layout to 320px.
- Reduced mobile hero image height to 56vw and tightened page/section spacing.
- Converted the sunglasses and optical-frame signature labels into compact pill treatments.
- Automated suite: `node --experimental-strip-types --test tests/*.test.mjs` — 71/71 passed.
- Local assets: `node scripts/check-local-assets.mjs` — passed; 13 required assets exist and no remote stock-image URLs were found in 102 source files.
- Full `next build` / full TypeScript project check and real-browser visual QA were not run in this packaging environment. Run `npm install`, `npm run check`, and `npm run build` locally before deployment.

## v4.2.8 Virtual Try-On Renderer TypeScript fix (2026-12-04)

- Fixed the renderer method contract reported by the user's production build: both WebGL and Canvas 2D `update` methods explicitly accept `Float32Array | null` landmarks and optional `number | null` yaw values.
- Both renderer implementations expose the same required `resize(width, height)` method contract.
- Virtual Try-On now constructs the selected renderer into a non-null `nextRenderer` constant, initializes Canvas 2D sizing before publishing it, then assigns it to the cleanup variable and ref. This removes nullable/possibly-undefined `resize` calls.
- Added `tests/virtual-try-on-renderer-contract.test.mjs` and included it in `npm run check`.
- Automated tests: 53/53 passed across the project's Node-based suites.
- Targeted strict TypeScript contract harness using the source JS classes: passed.
- `npm install` did not complete in the packaging environment (timed out), so a full Next.js Production Build remains unverified here. The exact TypeScript errors supplied by the user have been addressed at their source.

## v4.2.1 Smart Finder completion reliability (2026-12-04)

- Improved final-result reliability by replacing the exact frame-label agreement gate with stable median-geometry summaries and bounded fusion of initial/final frontal captures.
- Slightly relaxed per-capture variation thresholds while retaining minimum valid samples, minimum duration and hard limits against materially inconsistent frontal captures.
- Added structured failure reasons for insufficient/unstable initial or final captures, mismatched frontal captures and invalid output.
- Added a prominent localized failure panel with retry action. Failed scans never leave the progress bar at 100% without a result.
- Added a 5-second worker-response watchdog, consecutive frame-error handling and explicit worker errors instead of silent frame drops.
- `node --experimental-strip-types --test tests/*.test.mjs`: 43/43 passed.
- `node scripts/check-local-assets.mjs`: passed; 13 required local assets present and no remote stock-image URLs found in 100 source files.
- Standalone strict TypeScript check for `face-shape-analysis.ts` and `frame-style-compatibility.ts`: passed (to be run during packaging).
- Full project typecheck and Next.js build are not verified because `node_modules` is not present in the packaging environment.
- Real webcam testing is still required on the user's target browser/device.
