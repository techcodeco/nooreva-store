## 4.3.4 — Clearer Smart Finder camera layout and voice copy

- Kept the six-segment scan progress bar above the camera canvas.
- Moved live guidance/status messages (including distance prompts such as “Move a little closer”) and the Cancel scan button below the camera canvas, where they remain easy to reach without covering the preview.
- Replaced technical audio implementation details with customer-facing wording: Persian “راهنمای صوتی انجام اسکن” and English “Voice guidance for the scan”.
- Simplified unavailable-audio and playback-error messages in both locales.
- Added regression coverage for progress/canvas/footer order and localized voice-guidance copy.

## 4.3.1 — Larger separated Smart Finder arrowheads

- Replaced the attached SVG marker arrowhead with a separately drawn curved chevron path.
- Enlarged the arrowhead and moved its tip forward while leaving a deliberate visual gap between the shaft and the head, preventing the animated stem from crossing the arrowhead.
- Kept the horizontal guide tail compact and retained the mobile-specific stroke balance and reduced-motion support.
- Updated regression tests to verify the independent head geometry, forward placement and shaft gap.

## 4.2.8 — Virtual Try-On renderer type contract fix

- Explicitly typed the WebGL and Canvas 2D renderer `update` parameters so both accept nullable face landmarks and numeric head-yaw values consistently.
- Unified the renderer contract to require `resize(width, height)` on both implementations.
- Reworked renderer initialization to use a non-null selected renderer before calling `resize` and publishing it to the runtime ref, fixing TypeScript nullable/optional invocation errors.
- Added regression tests for both renderer method signatures and initialization flow.

## 4.2.6 — Smart Finder progress placement
- Moved the six-segment face-scan progress bar from the top of the page to immediately below the camera status and start guidance.
- Highlighted the active scan step separately from completed steps.
- Kept the six-stage scan sequence, camera flow, voice guidance, and face-shape analysis unchanged.

## 4.2.5
- Removed technical processing backend and scan-stage details from the face-finder result UI.
- Kept face analysis, worker backend selection, results, and retry flow unchanged.

## 4.2.0 — More responsive multi-angle face scan

- Lowered natural head-turn detection thresholds for yaw and pitch.
- Side turns can be detected from head-pose yaw or nose-to-eye displacement instead of requiring both signals on every frame.
- Reduced each directional pose capture from 6 frames / 650 ms to 3 frames / 260 ms.
- Added tolerance for up to two consecutive noisy inference frames without discarding movement progress.
- Calibrated direction signs only from meaningful first-turn measurements.
- Added regression tests for small turns, small nods, and short inference gaps.

## 4.1.9 — Bundled Persian Smart Finder Audio

- Added eight local Persian MP3 guidance clips under `public/audio/face-finder/fa/`.
- Persian playback no longer depends on browser/system Persian speech synthesis.
- Scan stages and face-quality warnings are mapped to their matching local clips.
- Audio can be stopped immediately when voice guidance is disabled or scan resources are released.
- English browser speech synthesis remains unchanged.

# Changelog

## 4.1.7 — Voice-guided Smart Finder and similarity profiles

- Added a contour-relative animated SVG direction arrow beside the live face outline for left, right, chin-up and chin-down prompts; the arrow follows the detected face position and respects reduced-motion settings.
- Added optional browser-native spoken instructions. The active route locale chooses `fa-IR` or `en-US`; users can mute/unmute guidance. Availability and voice quality depend on installed browser/operating-system speech voices.
- Shortened the capture thresholds from 4.0s/36 frames to 2.4s/22 frames for the first frontal capture, from 1.2s/10 frames to 0.65s/6 frames for each pose, and from 2.4s/20 frames to 1.45s/14 frames for the final frontal check. The six-stage flow, geometry consistency checks and multi-frame stability gates remain in place; the nominal minimum capture time is approximately 6.45 seconds, excluding camera/model startup and device processing.
- Added geometric similarity ranking for all nine reference face-shape profiles and a three-item result view with percentage-style similarity indices. These are heuristic geometric similarity scores, not calibrated probabilities or measured classification accuracy.
- Preserved the supplied 10-by-9 frame compatibility matrix and the existing gender lock/cancel behaviour.
- Added automated tests for shortened scan timing, the three closest similarity profiles and stable analysis output.

## 4.1.6 — Multi-angle Smart Finder

- Reworked the scanner into six guided stages: an initial frontal capture, left turn, right turn, chin-up movement, chin-down movement and a final frontal verification.
- Calibrates side-turn and vertical-movement direction from the user's own first movement, reducing assumptions about mirrored selfie previews and device-specific orientation.
- Uses MediaPipe's 4x4 facial transformation output and the live face mesh for pose guidance. The nine-way shape estimate is based on stable frontal geometry so angled views do not distort width ratios.
- Increased the initial frontal sample to at least 36 frames over 4 seconds; each directional pose requires 10 frames over 1.2 seconds; the final frontal verification requires 20 frames over 2.4 seconds.
- Requires 88% frame-level shape agreement, stable feature ratios, and agreement between the first and final frontal measurements before showing a result.
- Increased the total scan timeout to 75 seconds. The scanner still supports cancellation during permission, loading and analysis; gender choice remains locked only while the scan is active.
- Retained all nine face-shape groups and the exact 10-by-9 style compatibility matrix transcribed from the user-supplied reference image.
- Added automated checks for six-stage pose flow, front-to-front geometry repeatability, ambiguous/unstable measurements, nine face-shape groups and every compatibility cell.

Accuracy note: this is a geometric styling estimator, not a validated 95%-accuracy biometric classifier. The stricter gates improve repeatability and reject inconsistent captures, but do not establish population-level accuracy. A 95% figure requires a representative, consented, expert-labelled evaluation dataset across devices, lighting, ages and face populations.

## [4.1.5] - 2026-12-03
### Changed
- Replaced the static face-finder oval with a smoothed live contour traced from MediaPipe face-oval landmarks.
- Corrected face-proportion measurements to use source-video pixel dimensions and align the SVG guide with the mirrored `object-fit: cover` camera preview.
- Added alignment guidance for face position, face scale, yaw and head tilt.
- Delayed face-shape results until at least 38 valid frames, 5 seconds of uninterrupted alignment, stable geometric ratios and a 72% majority vote.
- Added a bounded 22-second scan timeout; uncertain scans now ask the user to reposition instead of guessing.
- Added unit tests for adaptive guide geometry, scan quality, stability gating and all seven styling categories.

# Changelog

## 4.1.7 — Voice-guided Smart Finder and similarity profiles

- Added a contour-relative animated SVG direction arrow beside the live face outline for left, right, chin-up and chin-down prompts; the arrow follows the detected face position and respects reduced-motion settings.
- Added optional browser-native spoken instructions. The active route locale chooses `fa-IR` or `en-US`; users can mute/unmute guidance. Availability and voice quality depend on installed browser/operating-system speech voices.
- Shortened the capture thresholds from 4.0s/36 frames to 2.4s/22 frames for the first frontal capture, from 1.2s/10 frames to 0.65s/6 frames for each pose, and from 2.4s/20 frames to 1.45s/14 frames for the final frontal check. The six-stage flow, geometry consistency checks and multi-frame stability gates remain in place; the nominal minimum capture time is approximately 6.45 seconds, excluding camera/model startup and device processing.
- Added geometric similarity ranking for all nine reference face-shape profiles and a three-item result view with percentage-style similarity indices. These are heuristic geometric similarity scores, not calibrated probabilities or measured classification accuracy.
- Preserved the supplied 10-by-9 frame compatibility matrix and the existing gender lock/cancel behaviour.
- Added automated tests for shortened scan timing, the three closest similarity profiles and stable analysis output.

## 4.1.1 — Locale, theme and boutique refinement

- Removed the `next-themes` client provider and its injected script; theme initialization now runs through Next.js `Script` at the root layout and a small persisted system-aware toggle.
- Kept the manual light/dark preference in `localStorage`, while the initial preference follows the operating system when no manual choice exists.
- Added a locale document synchronizer so switching between `/fa` and `/en` updates the document `lang` and `dir` attributes during client navigation.
- Isolated the NOORÉVA wordmark to left-to-right layout so the logo remains stable on Persian pages and after refresh.
- Replaced the crude CSS eyeglass drawings in frame-shape cards with proportioned SVG silhouettes and improved light/dark contrast.
- Refined the illuminated wall display with quieter architectural recesses, restrained lighting, better product image sizing and more credible brass mounts.
- Improved English typography using a more considered system-font stack, redesigned the language switch, and refined only the footer newsletter input and submit button.
- Corrected low-contrast announcement and marquee colors in dark mode and reduced excessive repeated marquee content.

## 4.1.0 — Signature wall display

- Replaced the artificial rotating-cylinder eyewear stand with a photo-led, illuminated wall display.
- Each frame now occupies an individual architectural bay with a dedicated light, physical holder detail, active selection state and close-up product panel.
- Added previous/next selection controls and accessible direct frame selection.
- Removed the old procedural 3D glasses scene from the stand feature; the wall display uses local product photography and does not start a WebGL renderer.
- Updated the stands page introduction to describe the new wall-display experience.
- Added responsive layouts for compact mobile widths, dark theme styling and reduced-motion support.


## 4.0.0 — New retail-editorial redesign

- Replaced the previous v1–v3 visual direction with a new, more expressive eyewear retail experience.
- Introduced warm ivory, optical green, coral, mint, butter and soft lilac design tokens.
- Rebuilt the homepage with a campaign hero, retail category cards, frame-shape discovery, product tabs, editorial split, lens-feature cards and brand ticker.
- Added scroll reveal, animated marquees, subtle image drift, floating campaign labels and more responsive hover/touch feedback.
- Reworked the navigation with a responsive shop mega-menu and mobile drawer.
- Preserved the street-to-boutique scroll entrance, 3D rotating stand and the previously implemented storefront/features.
- Added URL query initialization for category, frame, shape and lens-feature filters.
- Added local generated campaign photography; no third-party stock-image host is required at runtime.

## 3.0.0 — Immersive boutique foundation

- Added the scroll-driven double-door boutique entrance and on-demand cylindrical stand.
- Added local boutique/product imagery, MediaPipe worker isolation and responsive safeguards.


## [4.1.3] - 2026-12-03
### Changed
- Rebuilt the signature eyewear wall as a layered architectural fixture with recessed display bays, controlled linear lighting, metal holders and a grounded plinth.
- Added restrained entrance, selection and detail transitions; all decorative motion respects `prefers-reduced-motion`.
- Improved keyboard focus and selection feedback for individual display bays and frame controls.
- Restyled the Shop mega-menu face-finder action as a high-contrast pill button with explicit hover and focus states in both themes.
- Corrected the detail navigation arrow direction for Persian RTL and English LTR.

## [4.1.2] - 2026-12-03
### Changed
- Improved dark-mode face-finder banner contrast and Persian headline rendering.
- Lifted dark category and frame-shape card surfaces for better readability.
- Filled category image panels and refined product image crop behavior, including transparent wide frame assets.

## 4.1.8 — Face-shape result consistency

- Unified the primary face-shape label with the same geometric prototype ranking used by the three-match list.
- Similarity index is scaled to a 0–100 reference score; it is not a calibrated probability or validated accuracy percentage.
- Added a near-tie notice when the first two face-shape profiles differ by four points or less.
- Fixed the processing backend label by persisting the backend reported in the worker READY event.

## 4.2.1 — Smart Finder completion reliability

- Replaced the silent nullable final-analysis path with explicit diagnostic reasons for incomplete initial capture, incomplete final verification, unstable captures, mismatched frontal captures and invalid rankings.
- Reduced intermittent false rejections by allowing frame-level shape labels to fluctuate around adjacent prototype boundaries when median facial measurements remain stable.
- Relaxed per-capture variation tolerances slightly and fused the initial/final frontal measurements when they remain within bounded geometry limits; strongly inconsistent captures are still rejected.
- Kept the primary face label tied to the highest-ranked fused geometric profile and annotate borderline results instead of silently discarding them.
- Added a prominent, accessible scan-failure panel with localized reason text and a retry action. The progress indicator no longer remains at 100% when analysis cannot produce a result.
- Added an inference watchdog, consecutive frame-error handling and a worker error for attempts to process frames before the landmarker is initialized, preventing silent processing stalls.
- Added automated regression tests for boundary-label flicker, small front-capture differences, hard capture mismatches, diagnostics, visible errors, retry UI and worker/inference watchdog behavior.

## 4.2.4
- Corrected reversed Persian left/right voice recording contents while preserving semantic filenames and matching scan-stage mappings.

## 4.3.2 — Smart Finder desktop scroll
- Removed the viewport-width restriction from camera and result auto-scroll.
- On scan start, all viewport sizes scroll to the live camera preview.
- On successful completion, all viewport sizes scroll to the result summary.
- The compatibility matrix now centers the detected face-shape column on both desktop and mobile.
- Preserved reduced-motion preferences and the RTL/LTR direction handling of the matrix.
## [4.3.3] - 2026-12-04
### Changed
- Moved the six-stage Smart Finder progress indicator above the camera canvas, immediately after the user-facing scan status.
- Kept the completion message and scan-cancel control above the progress indicator so the full status context is visible before the live preview or captured image.
- Preserved automatic scroll-to-camera at scan start and scroll-to-results after successful completion.

