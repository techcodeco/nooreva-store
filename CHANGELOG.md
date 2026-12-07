## 4.6.33 — Premium global scrollbars
- Unified every page and nested scroll area with the NOORÉVA muted-gold scrollbar palette, including menus, dashboards, tables, dialogs, product details and Virtual Try-On panels.
- Added coordinated light/dark theme colors, rounded gradient thumbs, subtle tracks and hover/active states for Chromium/WebKit, plus matching Firefox scrollbar colors.
- Kept scroll behavior and touch interaction unchanged; reduced scrollbar thickness on small screens and respected reduced-motion preferences.
- Added regression coverage for the global scrollbar rules and release version.

## 4.6.32 — Cleaner Virtual Try-On controls
- Removed the redundant head-yaw/automatic-view and calibrated-image explanatory paragraph from the Virtual Try-On controls in Persian and English.
- Kept automatic head-pose view selection, calibration requirements and live rendering logic unchanged; this is a UI-copy-only refinement.
- Removed obsolete fine-print CSS rules and added regression coverage.

## 4.6.31 — Expanded Virtual Try-On workspace
- Removed the Virtual Try-On title, explanatory sentence, introductory label and header SVG icon; retained an accessible text-glyph close control.
- Reduced the header to a compact close-only row and increased the available modal/camera-stage height on desktop and mobile, including narrow screens.
- Added regression coverage for the text-free header and expanded canvas area.

## 4.6.30 — Single-product gallery and Virtual Try-On responsive refinement
- Reduced the product gallery frame and made the selected product photo fill the rounded frame without internal padding or letterboxing.
- Moved product badges beside the product title in a wrapping horizontal row instead of overlaying the gallery image.
- Increased the wishlist heart glyph while removing the button border and added a two-column desktop specification grid that stacks on narrow screens.
- Kept visible previous/next gallery arrows before zoom, retained touch-swipe navigation, and expanded the Solstice product with four local product/detail images.
- Rendered the Virtual Try-On modal through a document-body portal to prevent the underlying “View details” gallery action from appearing above it.
- Reworked modal sizing and responsive layout: the modal begins below the sticky navigation, mobile camera stage stays fully visible, controls remain readable, and horizontal overflow is prevented down to 350px.
- Preserved the existing face-detection, processing, FPS, WebGL/Canvas renderer and live tuning behavior.

## 4.6.29 — Product detail and Virtual Try-On refinement
- Reduced the single-product gallery footprint and changed the active product image to use the selected variant's own image set, with a safe fallback to the product gallery.
- Added localized discount, fast-shipping and NOORÉVA selection badges to the single-product gallery; introduced a distinct local black eyewear-case packshot for the black accessory variant.
- Removed the compare action from single-product details, enlarged the wishlist heart within its existing compact button, and limited the Virtual Try-On CTA to eyewear products only.
- Added a product-image lightbox with zoom-in, zoom-out, reset, click-to-zoom, wheel zoom and keyboard shortcuts.
- Raised Virtual Try-On modal stacking order above catalogue/gallery controls and contained desktop layout overflow; mobile now keeps the larger 4:3 live canvas and all three tuning sliders visible together without a separate settings scroll.
- Applied frame scale, vertical position and bridge-depth changes immediately to the current renderer frame.

## 4.6.28 — Product detail variant initialization fix
- Initialized the selected product variant before cart selectors read it, eliminating the runtime Temporal Dead Zone error when opening product detail pages.
- Added regression coverage to ensure `variantId` is initialized before `quantityInCart` is selected from the cart.

## 4.6.27 — Clean payment method selection
- Simplified checkout payment choices into compact text-first cards with clearly separated titles and descriptions.
- Removed decorative card and wallet icons and per-option DEMO badges while retaining accessible native radio controls.
- Improved spacing, wrapping and focus states across desktop and mobile layouts; kept the page-level demo disclosure.

## 4.6.26 — Refined cart and saved-address checkout
- Rebuilt the cart page with a minimal dashboard-style heading, compact item rows, fixed-width quantity steppers and per-line totals for multi-product carts.
- Added in-cart quantity indicators to product cards and product detail pages so the cart state is visible after adding items.
- Reworked checkout into the same minimal page language, with recipient details and a saved-address selector that preselects the user's default address.
- The checkout now displays saved address details when selected and only reveals manual province, city, full-address and postal-code fields for a new address.
- Moved the discount section above payment and refined the payment-method cards; demo orders require complete recipient and delivery details.

## 4.6.25
- حذف Intro سینمایی از داشبورد برای دسترسی سریع‌تر به فضای شخصی و کاهش ارتفاع شروع صفحه.
- بازطراحی انتخاب موقعیت آدرس با نقشهٔ CARTO Voyager، قاب مدرن، کنترل‌های شیشه‌ای، نشانگر سفارشی و راهنمای حرکت نقشه.
- جداسازی بصری بخش نقشه از فیلد نشانی و افزایش فاصلهٔ دکمهٔ «موقعیت من» از فرم آدرس.

# Changelog

## 4.6.24
- Added a localized cinematic double-door introduction to the customer dashboard route, reusing the shared inner-page entrance architecture with a personal-client emblem and dashboard-specific copy.
- Kept the dashboard content and navigation below the entrance, while legacy `/account` continues redirecting to `/dashboard`.

## 4.6.23
- Replaced the primary localized account destination with `/{locale}/dashboard`; retained `/{locale}/account` as a compatibility redirect and updated header, wishlist and footer links.
- Rebuilt the customer area as a responsive private-client dashboard with a profile identity card and wallet grouped in the sidebar, plus a structured section navigation.
- Added overview order status summaries for active, delivered and returned orders, recent orders, a saved-for-later collection, a full wishlist view and paginated/filterable order history.
- Expanded profile editing into separate first/last name, phone, email and gender fields, persisted locally in the browser.
- Added a multi-address book with create/edit/delete/default controls, recipient details, full postal address, required postal code and an interactive OpenStreetMap pin picker with browser geolocation support.
- Persisted demo profile, wallet balance, addresses and saved-for-later items in localStorage; no live authentication, payment or backend integration was introduced.
- Added responsive RTL/LTR dashboard layouts and regression coverage for route migration, sections, profile fields and address coordinates.

## 4.6.22
- Restored the shared architectural domed-vitrine treatment for the Services overview and all dedicated service pages, with matching double-arch, crown, shelf and support detailing.
- Replaced the previous rotating atomic-style ellipse ornaments with a centered, elegant handshake emblem and soft ambient lighting inside the dome.
- Removed repeated service titles from the right-door copy; the category title remains in its established door position while the supporting line now uses distinct guidance copy.
- Kept the shared service entrance component consistent across the services index and individual service routes, without changing homepage or other category entrances.

## 4.6.21
- Redesigned the services overview with animated, full-card links and clear calls to explore each service.
- Added dedicated localized detail pages for frame consultation, virtual try-on and personal shopping, including benefits, guided steps and contextual next actions.
- Added a service-only scroll-led boutique entrance with a central handshake emblem symbolizing trust and personal connection; existing category and homepage entrances remain unchanged.
- Added service detail routes to the sitemap.


## 4.6.20
- Replaced the navbar search-page link with an expandable, live product search panel that works on desktop and mobile.
- Added localized Persian/English search placeholders, live product matches across eyewear, contact lenses and accessories, keyboard Escape handling, and responsive result rows.
- Changed the cart quantity indicator to a fixed circular badge with a compact 99+ cap and an exact accessible cart label.


## 4.6.19
- At widths below the `lg` breakpoint, expanded the shared inner-page intro doors to exactly half the viewport each, so together they span the full page width with no side gutters.
- Kept the full-open translation and fade-out behavior from 4.6.18, and left the homepage cinematic entrance untouched.

## 4.6.18
- Fixed inner-page intro doors below the `lg` breakpoint: horizontal travel now occurs outside the 3D rotation, carrying each door fully beyond the viewport.
- Added a progressive opacity fade so both doors are completely invisible at the end of the opening sequence.
- Scoped the change to shared inner-page entrances; the homepage entrance remains untouched.


## 4.6.17
- Fixed mobile double-door entrances that previously remained partially visible at the end of the reveal because the narrowed door leaves were translated by too small a percentage of their own width.
- Increased the mobile-only door travel so both leaves clear the viewport completely at full scroll progress; desktop opening geometry remains unchanged.

## 4.6.16
- Expanded the bottom glass halo to the full viewport width and reduced footer bottom spacing while preserving safe-area support.
- Made shared inner-page boutique entrances full-bleed at every breakpoint, shortened their mobile stage heights, and left the homepage cinematic entrance untouched.
- Removed the selected-frame panel's internal scroll containment so wheel and touch gestures over it continue scrolling the page while the panel remains section-bounded sticky.


## 4.6.15
- Narrowed the shared inner-page boutique doors at tablet and mobile breakpoints while leaving the homepage cinematic entrance untouched.
- Redesigned the homepage “A FRAME THAT FEELS LIKE YOU” banner with a framed editorial portrait, clearer copy hierarchy and a more prominent call to action.
- Stacked the finder banner at widths up to 1024px and used a square portrait crop on mobile to keep the model’s face and eyewear properly framed.
- Added localized image descriptions and preserved light/dark theme and reduced-motion support.


## 4.6.14
- Narrowed the fixed bottom glass halo to a centered 680px maximum width, reduced its height and backdrop blur, and softened its surface so it reads as a subtle glass accent instead of a full-width fog layer.
- Added a responsive footer bottom safe area, including device safe-area inset, and kept the footer-bottom row above the halo so the copyright and “Made with an eye for detail” lines remain comfortably visible.

## 4.6.13
- Forced the animated NOORÉVA loading wordmark to LTR with an isolated English direction, regardless of the active Persian/RTL page direction.
- Added a fixed, pointer-transparent glassmorphism halo at the bottom of the storefront viewport; its masked backdrop blur and soft moving highlight let incoming page content transition from hazy to clear as it scrolls upward.
- Replaced the stand detail panel's hard-coded sticky offsets with a live measurement of the actual sticky header height using ResizeObserver, so the panel pins exactly against the header edge across responsive breakpoints.
- Kept the halo shimmer disabled for reduced-motion preferences.

## 4.6.12
- Replaced the rotating optical loading emblem with a centered NOORÉVA wordmark whose letters animate in a staggered vertical wave, plus a subtle loading line.
- Pinned the selected-frame detail panel with section-bounded sticky positioning on both the homepage and stands page; mobile layout places the panel before the selectable display so the current selection remains visible while browsing.
- Preserved reduced-motion support for the loading typography.

## 4.6.10 — Refined optical loading experience
- Removed the visible NOORÉVA label from beside the global top-edge route progress indicator.
- Replaced the plain progress sweep with a gold optical-light trail and a moving lens-like highlight.
- Added a reusable animated optical emblem to general and journal streaming fallbacks, while retaining skeleton content and reduced-motion support.

## 4.6.9 — Journal experience and global loading
- Added the editorial journal boutique entrance with a custom open-book domed vitrine.
- Added journal search, URL-backed sorting and pagination, plus replayable animated article cards.
- Added a global navigation progress line and streaming loading skeletons for locale routes.

4.6.8 — Signature-wall hit-area repair and stand entrance copy refinement
- Replaced perspective/3D-transformed frame buttons with flat, full-width rectangular hit areas to fix incomplete hover and click coverage in RTL and LTR layouts.
- Removed sticky positioning from the selected-frame panel and corrected stacking order so it cannot overlap the frame grid.
- Removed the extra stand-rotation instruction and gallery sublabels; the entrance now retains only the welcome line and a refined signature-frames headline.

## 4.6.7 — Fixed cylindrical stand and signature-wall interaction
- Replaced rotating rack illustration with a static premium cylindrical display.
- Removed rotation copy and introduced curated-frame discovery copy.
- Fixed full-card pointer hit areas and stacking for signature-wall selections.

## 4.6.6
- Refined the stands-page entrance display into fuller circular carousel tiers with separate rotations around each tier's center, avoiding the previous full-rack perspective skew.
- Moved the floating selected frame inward and refreshed the stand's introductory copy; the upper display line no longer uses a rotation slogan, while the lower line guides visitors to rotate the stand and inspect frames from different angles.
- Updated the interactive signature-wall copy to invite visitors to find a favourite frame and inspect its details up close.
- Removed the repetitive homepage campaign split with the model portrait, “A frame that speaks your language” headline and repeated frame-guide button; retained the dedicated face-shape FinderBanner.

## 4.6.5
- Added the shared NOORÉVA boutique double-door entrance to the stands page, with localized stand-specific copy and scroll cue.
- Replaced a generic central emblem with a custom rotating cylindrical eyewear rack illustration featuring three display tiers, mounted frames and a floating picked-frame detail.
- Added staged, replayable scroll reveals to the signature wall, its frame bays, the “Three edits, three characters” heading and stand cards.
- Extended homepage replay animations to the interactive stand, frame-shape discovery tiles and lens-feature cards.
- Added reduced-motion fallbacks and expanded the regression suite; `npm run check` now runs every test file and the local asset check.

## 4.6.4
- Removed the OPEN / باز status plaque from the shared eyewear, contact-lenses, accessories and selected-brands entrances.
- Moved each entrance's localized category title into the former plaque position on the right door, with responsive positioning retained.
- Kept the OPEN / باز status plaque exclusively on the main homepage entrance.

## 4.6.3
- Brands boutique entrance now uses the same double-line domed vitrine, layered reveal and category-style greeting as eyewear, contact lenses and accessories.
- Added a custom architectural brand-house emblem inside the dome, with localized “Most loved brands” copy and matching responsive/reduced-motion styles.


## 4.6.2
- Restored the NOORÉVA wordmark and introductory copy on the left door of the selected-brands entrance, matching the other boutique category entries.
- Replaced the plain central BRANDS heading with a premium editorial typographic composition, subtle concentric light treatment and bilingual supporting copy; no third-party brand logo or icon is used.
- Updated the brands scroll cue to “برای دیدن برندهای منتخب، اسکرول کن” / “SCROLL TO DISCOVER SELECTED BRANDS”.


## 4.6.1
- Moved the page-size select to the last position within the product filter fields on eyewear, contact lenses and accessories.
- Made the product filters category-aware: eyewear keeps brand/frame/face/lens/audience; contact lenses keeps brand/lens/audience; accessories keeps only accessory type and audience.
- Added accessory subtype metadata and the case, eyewear cleaning and lens storage filter choices; accessory subtype selection is URL-backed.
- Replaced the selected-brand entrance emblem with a central BRANDS / برندها typographic reveal and removed the NOORÉVA door-side heading.
- Redesigned brand cards with typographic wordmarks, monogram treatments, hover depth and scroll-triggered entrance animation.
- Added URL-based brand pagination with six brands per page.


## 4.5.9
- Added the same URL-based product pagination used by EYEWEAR to contact lenses and accessories, including a visible single-page state for the current demo catalogue.
- Preserved existing query parameters while navigating catalog pages and filtered the category lists to published products.
- Removed the frame, background and plaque styling from the category title on the boutique door; increased its size and weight.
- Repositioned the OPEN status sign toward the middle of the door, directly below the larger category title.

## 4.5.8
- Added category-specific double-door boutique introduction to the accessories page.
- Added a premium eyewear case and cleaning-cloth reveal for accessories.
- Added localized category labels above the NOORÉVA OPEN sign on the right door across eyewear, contact lenses, and accessories.
- Removed the circular frame around the scroll cue and replaced it with a minimal animated arrow and vertical line.
- Added responsive and reduced-motion styling and regression tests.

## 4.6.0
- Added URL-backed catalogue page-size controls to eyewear, contact-lens and accessories collections.
- Removed the Explore page, redirected legacy localized URLs and updated internal destinations.
- Rebuilt the selected brands page with the shared boutique entrance and dedicated emblem artwork.
- Simplified the Shop mega-menu and fixed desktop hover/navigation dismissal.

## 4.6.11
- Centered the optical loading emblem in the viewport and added a smooth full-emblem rotation.
- Preserved the underlying streaming skeleton and reduced-motion support.
