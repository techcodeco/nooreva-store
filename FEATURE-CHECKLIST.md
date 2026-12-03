# NOORÉVA Feature Checklist — v4.0.0

## Brand and boutique experience
- [x] NOORÉVA quiet-luxury direction and eyewear-inspired wordmark system
- [x] Warm ivory, champagne, taupe and charcoal design tokens; light/dark themes
- [x] Persian default and English secondary locale; RTL / LTR
- [x] Scroll-progress-driven street-to-boutique entrance with two sliding doors and staged interior reveal
- [x] Reduced-motion fallback for the entrance
- [x] Locally packaged boutique exterior/interior and editorial imagery
- [x] New v4 retail-editorial homepage replacing the previous v1–v3 visual direction
- [x] Fashion campaign hero, category discovery cards and frame-shape browser
- [x] Product collection tabs, lens feature cards, animated brand ribbon and editorial campaign
- [x] Scroll reveal, moving marquees, image drift, hover lifts and mobile touch-compatible controls

## Storefront and shopping UI
- [x] Explore catalog, search, combined filters and sorting
- [x] Brand listing and brand detail
- [x] Eyewear, contact lenses, accessories and lens-care routes
- [x] Product/lifestyle image treatment on cards where a distinct local image is available
- [x] Product detail gallery, variant selection, structured specifications and sample reviews
- [x] Product comparison, wishlist, cart and demo checkout/coupon UI
- [x] Product comparison and inner-table overflow contained to the comparison area
- [x] Login/register, account dashboard, profile gender preference and demo data
- [x] Profile/register gender preference stored in the current browser for Finder defaults
- [x] Journal, FAQ, contact, services, privacy and terms routes

## Cinematic stand and virtual experiences
- [x] On-demand cylindrical 3D product stand; loaded only after the user opens it
- [x] Stand drag/touch rotation, accessible rotation buttons, product selection and detail link
- [x] Non-WebGL fallback for the product stand
- [x] Virtual Store 3D room dynamically loaded only after entering
- [x] Photo-based Virtual Try-On with separate front / left / right assets per variant
- [x] Explicit camera activation; no Try-On worker/model on normal product-page load
- [x] Worker and MediaPipe Face Landmarker Smart Finder; loaded only after the user starts analysis
- [x] Local in-browser face-frame analysis and mock catalogue recommendations by face shape and audience
- [ ] Camera permission / tracking QA on real Android, iOS and desktop browsers
- [ ] Per-product and per-colour Try-On calibration for the real sellable catalogue
- [ ] Full end-to-end visual QA of the Virtual Store and every 3D stand device profile

## Product admin and demo operations
- [x] Bilingual product content fields; at least one language required for demo publish
- [x] Brand/category/audience/face-shape fields
- [x] Structured eyewear specifications and variants
- [x] Three Try-On image upload slots per colour; product/color enable flags
- [x] Product gallery and lifestyle image upload preview
- [x] Preview before publish and save draft
- [x] Product views/comments and quick price/stock UI
- [x] Dashboard sample visitors, page views, demo orders/revenue and engagement indicators
- [x] Products, orders, customers, brands, categories, reviews and discounts screens
- [x] Articles, FAQ, services, media and store settings screens

## SEO, performance and responsive
- [x] API-ready repository/service boundary and mock data separation
- [x] Metadata, sitemap, robots and localized canonical/hreflang helpers
- [x] Product JSON-LD foundation; admin/private pages noindex metadata
- [x] Lazy/dynamic module boundaries for Stand, Try-On, Finder and Virtual Store
- [x] No external stock-image URL in application source; local assets only
- [x] Responsive styles for mobile, tablet, laptop and desktop; narrow-screen safeguards
- [x] Viewport acceptance matrix from 351px to 1920px recorded
- [ ] Full browser overflow and layout QA for all routes at each viewport
- [ ] Visual approval of the new v4 art direction against the user reference
- [ ] Dependency-backed TypeScript check, ESLint and production build
- [ ] Lighthouse / Core Web Vitals, accessibility and reduced-motion QA on real devices
- [ ] Replace demo stock, analytics, reviews, content and prices with verified commercial data
- [ ] Integrate the independent backend/API after frontend approval

## Delivery notes

- The project is frontend-only. Real authentication, payment, orders, coupon validation, database writes and live analytics are not implemented.
- The Face Landmarker model is not bundled; run `bun run download:face-model` to host it locally. Otherwise it is fetched only after starting Finder analysis.
- Browser acceptance is still required for the previously reported `removeChild` route-transition issue; source-level checks alone cannot prove the runtime bug is gone.
