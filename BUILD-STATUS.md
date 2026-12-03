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
