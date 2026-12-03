# NOORÉVA Frontend Architecture — v4.0.0

## Project boundary

- Next.js is the frontend rendering, routing and SEO layer only.
- The future backend is a separate service/project with its own API and business logic.
- Do not introduce Next.js Route Handlers or Server Actions as a substitute backend.
- Keep mock repositories separate from UI components so they can later be replaced by API-backed repositories.

## Data flow

```text
Route / Server Component
        |
        v
Feature UI / Client Component
        |
        v
Domain service / repository contract
        |
        +---- Demo mock repository (current)
        |
        +---- Independent API repository (future)
```

## State and rendering

- Redux Toolkit holds shared cart, wishlist and comparison state; `createEntityAdapter` is used for normalized catalog entities where appropriate.
- Local React state is preferred for ephemeral UI state (dialogs, tabs, accordions, sliders and form controls).
- Use `React.memo`, `useMemo` and `useCallback` only where stable inputs or measured computation costs justify them.
- Prefer Server Components for SEO-visible catalog, brand, editorial and product content. Use Client Components for actual interaction.
- Avoid importing Three.js, MediaPipe, camera code or admin-only UI into the global layout.
- Do not globally prefetch or serialize entire catalog/editorial datasets when a route needs only a slice.

## Version 4 visual system

- The v4 homepage combines the existing scroll-driven storefront entrance with a new category-led retail editorial experience.
- `ModernHome` owns ephemeral visual controls: frame-shape selection, product tabs and scroll reveal observers. These are local UI states, not Redux domain state.
- Scroll reveal uses one IntersectionObserver per homepage mount and unobserves each element after it becomes visible. Reduced-motion users see content immediately.
- Marquees pause on hover; other visual motion is transform/opacity based.
- The refreshed palette is warm ivory, optical green, coral, mint and soft lilac. The layout is reflowed rather than uniformly scaled on mobile.

## Immersive entrance

- The homepage opens on a locally hosted street-side storefront image.
- A sticky scene maps scroll progress to the two glass-door panels through CSS custom properties and transforms.
- The boutique interior and secondary scene details reveal in stages as the doors open.
- The effect does not reparent DOM nodes and does not depend on GSAP pinning.
- `prefers-reduced-motion` shows the interior without requiring a scroll animation.

## On-demand feature loading

- The cylindrical product stand's Three.js / React Three Fiber scene is a dynamic import and is rendered only after the user opens the stand. A non-WebGL fallback remains available.
- The Virtual Store 3D scene is separate from the initial storefront bundle and loads only after entering that experience.
- Virtual Try-On imports its modal and renderer after a product-level Try-On action. Only then does it ask for camera permission, create its worker and initialize MediaPipe/WASM.
- Smart Eyewear Finder creates a dedicated MediaPipe worker only after the user chooses a shopping preference and explicitly starts camera analysis. Its model is requested at that time, not during normal site navigation.
- MediaPipe's generated WASM loader is fetched as text and passed through a Blob URL; the binary is served from the same-origin `/wasm` directory copied by `predev` / `prebuild`.
- The model may be hosted locally at `/models/face_landmarker.task` using `bun run download:face-model`. If absent, the worker falls back to the official MediaPipe model URL only when analysis is started.
- Camera frames are analysed locally in the browser; they are not posted to an application API.

## Virtual Try-On lifecycle

1. Product page renders a Try-On CTA and the selected variant's availability metadata.
2. Clicking the CTA dynamically imports the Try-On modal/engine.
3. The modal first presents a clear action to enable the camera.
4. After explicit camera consent, request `getUserMedia`, prepare the selected variant's three view images, create the Worker and initialize MediaPipe/WASM.
5. On close: cancel frame callbacks, stop all `MediaStream` tracks, close/terminate the Worker, dispose renderer/textures and clear video/canvas references.

Only a variant with all three matching Front/Left/Right assets and enabled flags is available for Try-On. Do not use a different colour's photos as a fallback.

## Images and responsive behavior

- All stock and product imagery used by the storefront is packaged under `public/images` or `public/demo-tryon`; no Unsplash/Pexels hotlinks are used.
- Local image assets are compressed and delivered with responsive `sizes` where Next Image is used.
- Layouts are designed to reflow from 351px to large desktop widths; the required viewport matrix and acceptance checks are in `RESPONSIVE-QA.md`.
- Test both `fa`/RTL and `en`/LTR, light/dark themes, portrait/landscape, touch/mouse/keyboard and reduced-motion preferences.

## Localization and SEO

- Locales: `fa` (default) and `en`; locale prefix is always present (`/fa`, `/en`).
- Set document `lang` and `dir` correctly.
- Public pages use localized metadata and canonical/hreflang alternates, with sitemap, robots and Product JSON-LD foundations.
- Admin, login, register, cart, checkout, account and compare pages are noindex.
- Set `NEXT_PUBLIC_SITE_URL` to the actual production origin before publishing; `noreva.example` is a development placeholder.

## Mock versus production behavior

Product catalog, stock, prices, reviews, account, wallet, addresses, orders, coupons, analytics and admin operations are demo UI data. Real authentication, API calls, database persistence, order submission and payment are intentionally out of scope until the separate backend/API phase.
