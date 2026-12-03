# NOORÉVA — Luxury Eyewear Boutique

**Version 4.0.0 · Frontend experience · Persian / English**

NOORÉVA is a lively, editorial eyewear storefront inspired by category-led optical retail and the feeling of a real boutique. Version 4.0.0 replaces the earlier v1–v3 visual direction with a new shopping experience: bold collection discovery, warm optical colors, animated editorial imagery, product-led browsing and a scroll-driven glass-door entrance.

## What is included

- Street-to-boutique homepage intro with a scroll-driven double-door reveal and locally hosted boutique imagery.
- Light and dark themes, with the OS preference used on first visit and a saved manual choice taking priority afterwards.
- Persian (default, RTL) and English (LTR) routes through `next-intl`.
- Eyewear, contact lenses, lens care and accessory catalogue pages.
- Search, combined product filters, sorting, wishlist, compare, product detail galleries, product specifications and a demo shopping bag.
- An on-demand 3D cylindrical eyewear display. Three.js / React Three Fiber is not requested until the user opens the stand.
- Photo-based Virtual Try-On. Its camera and face-processing worker are activated only after the user opens Try-On.
- Smart Eyewear Finder using MediaPipe Face Landmarker in a dedicated worker. The model is requested only after the user starts face analysis. The app processes camera frames in the browser and does not upload them to an application server.
- On-demand virtual boutique scene with adaptive quality controls.
- Journal, FAQ, contact, login/register, account, compare, cart and checkout UI.
- Demo admin modules for analytics, products, categories, brands, orders, users, discounts, reviews, media, FAQ, services, magazine and settings.
- Local images and SVG packshots; the storefront does not hot-link Unsplash/Pexels images.
- Metadata, canonical/hreflang, sitemap, robots and Product JSON-LD foundations.

## Stack

- Next.js 16 App Router, React 19 and TypeScript
- Tailwind CSS 4 plus a dedicated design-system stylesheet
- Redux Toolkit for shared storefront state
- `next-intl` for routing and translations
- `next-themes` for system-aware light/dark themes
- Three.js, React Three Fiber and Drei for the on-demand 3D experiences
- MediaPipe Tasks Vision 1.2.3, isolated to the Finder/Try-On workers
- Sharp for image optimization workflows

## Run locally

Use Node.js 22+ and Bun or npm.

```bash
bun install
bun run dev
```

Open `http://localhost:3000/fa` (default Persian) or `http://localhost:3000/en`.

The `predev` and `prebuild` lifecycle scripts copy the MediaPipe WASM runtime from `node_modules/@mediapipe/tasks-vision/wasm` into `public/wasm`. Do not rename the package's generated WASM files manually.

## Optional: host the Face Landmarker model locally

The Finder is intentionally lazy: it does not request its model on initial page load. On first activation it checks `/public/models/face_landmarker.task`; if that file is absent, the worker falls back to the official MediaPipe model URL. To avoid that first-use third-party download, run this once on a machine with access to Google Cloud Storage:

```bash
bun run download:face-model
```

This places the model under `public/models/`. The model is then served from the same origin and remains outside the initial JavaScript bundle. The model is not included in this ZIP because the build container could not resolve the model host at packaging time.

## Useful scripts

```bash
bun run typecheck
bun run lint
bun run check:assets
bun run test:face-pose
bun run build
bun run start
```

`check:assets` verifies required local image files and checks that stock-image URLs are not referenced from application source.

## Responsive release requirement

The storefront is designed to reflow from **351px upward**, not simply scale down from desktop. Use the viewport matrix and checks in [`RESPONSIVE-QA.md`](./RESPONSIVE-QA.md). Test both languages and themes, touch and pointer input, landscape orientation, reduced motion and safe areas. Do not consider a page complete solely because it fits at a desktop width.

## Frontend-only scope

This release intentionally does not contain a production backend, database, real authentication, payment gateway, order submission, coupon validation or production analytics. Those flows use mock data and local UI state and are intended to connect later to the separate backend/API. Do not treat demo product prices, ratings, stock or review counts as real commercial listings.

## Deployment configuration

Before publishing, set `NEXT_PUBLIC_SITE_URL` in `.env.local` to the real production domain. It is used for metadata, canonical links, hreflang, sitemap and robots. `NEXT_PUBLIC_API_BASE_URL` is reserved for the future separate API.

## Version 4 design direction

The prior dark, restrained v1–v3 direction is not the design target anymore. The current visual system uses warm off-white, optical green, coral, mint, butter and soft lilac. The homepage uses more visible retail categories and shopping pathways, based on the broad information architecture visible on the Lunato reference (categories by frame/lens/color, best sellers, new arrivals, brands and discounted collections), while keeping NOORÉVA's own identity and original layouts.

## Local image assets

- `public/images/boutique/nooreva-exterior.webp`: bespoke storefront visual for the opening scene.
- `public/images/boutique/nooreva-interior.webp`: previously created NOORÉVA boutique visual.
- `public/images/editorial/` and `public/images/products/`: previously generated campaign/product images and locally authored product SVG packshots.
- `public/images/archive-assets/`: eyewear reference assets saved with the earlier project work.
- `public/demo-tryon/`: calibrated three-view transparent eyewear images for the sample Try-On product.

All these assets are served locally by the application. No Unsplash URL is requested by the storefront.
