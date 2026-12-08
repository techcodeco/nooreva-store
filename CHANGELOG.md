## 4.6.71 — Login remember-me control refinement
- Kept the Persian and English remember-me labels on a single line in the login form, with wrapping handled by the surrounding row instead of splitting the label text.
- Replaced the oversized browser checkbox with a compact 16px custom checkbox, including themed checked and keyboard-focus states.
- Preserved the existing remember-me interaction; this is a presentation-only refinement.

## 4.6.64 — Product status workflow and analytics chart granularity
- Restyled the product table status control as a compact order-style coloured pill: green for published, blue for draft and red for out of stock. Selecting a different value now requires an explicit confirmation before the status is committed.
- Added the same confirmed status control to the product editor; the selected status is included when the product changes are saved.
- Removed the category-type selector from the category create/edit dialog. New category types are inferred from the English category code, while existing category types are preserved during edits.
- Refined dashboard chart buckets: 7 daily bars for the week, 6 five-day bars for the month, 6 fifteen-day bars for the quarter and 12 monthly bars for the year. Updated annual monthly samples so their total matches the KPI.
- Added regression tests for status confirmation, editor persistence, category-type inference and chart bar counts.

## 4.6.63

- Added dashboard reporting period selector for last week, last month, last 3 months and last year, with period-specific sample KPIs and traffic charts.
- Added language and theme controls to the admin top bar.
- Added color-coded inline product status selectors (published, draft and out of stock).
- Moved order status save action beside its selector and added confirmation before committing every status change.
- Added lifetime purchase value and wallet balance to the customer table.
- Added brand short-description field and bilingual category names, category type and validated lowercase English category code. Product editor now uses the category registry and stores its code in `category`.
- The admin dashboard and catalog data remain demo-only and are not connected to a backend.

## 4.6.61
- Added a dedicated admin detail and management page for every order.
- Added buyer and recipient contact details, full shipping address, postal code, items, payment breakdown, timeline and internal notes.
- Moved order status management into the detail page and persisted demo overrides in browser storage.
- Added responsive order-detail layouts and contained line-item table scrolling.

## 4.6.60
- Rebuilt the admin responsive shell for widths from 350px upward.
- Replaced the broken tablet/mobile sidebar flow with a fixed, direction-aware drawer and full-screen backdrop.
- Added Escape handling, body scroll locking, route/desktop-resize close behavior, and accessible menu state.
- Kept sidebar labels visible on mobile even when the desktop collapsed state was active.
- Reflowed the admin topbar and bounded dashboard, tables, dialogs and product editor to the viewport.

## 4.6.59
- تبدیل قیمت جدول محصولات به نمایش فقط‌خواندنی.
- جایگزینی دو ورودی قیمت با قیمت اصلی و درصد تخفیف و محاسبهٔ خودکار قیمت نهایی.
- نمایش زندهٔ قیمت اصلی، قیمت پس از تخفیف و صرفه‌جویی.
- بازطراحی فرم افزودن/ویرایش محصول بر اساس دستهٔ عینک، لنز تماسی، لوازم جانبی و مراقبت از لنز.
- حذف فیلدهای نامرتبط عینک/لنز از فرم لوازم جانبی و محدودکردن Virtual Try-On به عینک.
- بهبود واکنش‌گرایی پنل مدیریت و فرم‌های محصول در موبایل، تبلت و دسکتاپ.

## 4.6.58
- Added a dedicated administrator-management page above Customers in the admin navigation. Demo admins can be added, have access revoked/restored, and be searched/paginated; the owner account and the final active administrator are protected. Demo changes persist in browser localStorage and are clearly marked as frontend-only, not production authorization.
- Added shared pagination controls below admin products, orders, customers, brands, categories, reviews, discount codes, journal/articles, and administrator lists. Search/filter changes reset to page one and lists clamp safely after deletions.
- Implemented the desktop sidebar collapse state visually, including compact icon-only navigation and accessible expand/collapse labels.
- Improved the dashboard traffic chart with keyboard-focusable bars and hover/focus tooltips showing period and visitor counts.
- Added regression coverage for admin management, list pagination, sidebar collapse and chart interactions.

## 4.6.57
- Increased the desktop navigation link gap and the brand-to-navigation spacing by approximately 3.2 CSS pixels, including the 901–1220px range, without changing the horizontal layout or hamburger breakpoint.
- Added Next.js image quality 78 to `images.qualities`, matching the existing local editorial image requests and removing the runtime configuration warning.
- Added regression coverage for precise spacing increments and configured image qualities.

## 4.6.56
- Slightly widened spacing between desktop navigation links and increased the gap between the brand and navigation group without changing the horizontal layout or hamburger breakpoint.
- Removed the hover-linked progress line below the five face-shape cards, including its obsolete markup, all CSS rules and inline transform.
- Added regression coverage for the updated navigation scale and progress-line removal.

## 4.6.55 — Refined navbar grouping and frame-card hover
- Grouped desktop navigation links beside the NOORÉVA wordmark instead of distributing them across the full header width.
- Added balanced internal gutters for the brand and the language/theme/action controls; the action group remains inset from the viewport edge.
- Increased nav link and “Find my frame” button sizing with fluid `rem`/`clamp()` values, retaining the horizontal desktop menu and the mobile hamburger breakpoint.
- Locked the finder CTA foreground/background contrast for hover, focus and active states in both themes.
- Removed pseudo-element and silhouette hover motion from the face-shape frame cards so no decorative line/sweep crosses the frame artwork.

## 4.6.54 — Compact grouped desktop navigation
- Restored a compact centered group of desktop navigation links; removed the excessive visual spacing created by `justify-content: space-between`.
- Tuned link gaps, finder CTA, header gutters and action controls to keep the nav visually close to its earlier balanced layout.
- Added a dedicated 901–1220px fluid type/spacing scale using `rem` and `clamp()` so labels remain readable without colliding or switching to the hamburger menu.
- Kept the hamburger menu limited to widths at or below 900px and preserved the removed stand feature state.
- Added regression assertions for compact link grouping and responsive sizing.

## 4.6.53 — Fluid desktop navigation and complete stand-feature removal
- Restored the full horizontal navbar for all desktop widths above 900px; retained the hamburger menu only through 900px.
- Replaced conflicting tablet breakpoint rules with one fluid `rem` / `clamp()` layout for navigation labels, gaps, brand, finder CTA and action icons.
- Removed the stand page, menu/footer links, homepage module, interactive components, stand-specific CSS and 3D pedestals from the Virtual Store scene.
- Kept the Virtual Store experience and the homepage cinematic doors intact.
- Updated regression tests and product documentation.

## 4.6.49 — Mobile product badge placement
- Moved discount, fast-shipping and featured-product badges out of the product image area on mobile; they now render in a compact responsive row between the image and product details.
- Preserved the existing image-overlay placement on desktop.
- Omitted the badge row entirely for products without badges to avoid empty spacing.
- Added regression coverage for mobile placement, desktop overlay and conditional badge rendering.

## 4.6.48 — Match homepage editorial features and secure mobile intro
- Rebuilt the homepage Journal feature using the same two-column editorial panel as the face-finder section: matching image frame, inset details, title hierarchy, benefit row and pill CTA, with Journal-specific image, copy and route.
- Removed the obsolete one-off Journal teaser CSS after both feature panels began sharing the face-guide visual system.
- Moved the “A fresh point of view” / “فصل تازه، نگاه تازه” note fully inward from the edge of the hero image on desktop and mobile, preventing clipping.
- Re-anchored the homepage boutique caption to fixed mobile viewport gutters instead of centering it with a half-width transform; added safe-area padding, bounded type sizing and wrapping so the caption cannot leave narrow phone screens.
- Preserved the homepage-only animated doors, desktop caption placement and reduced-motion behavior.
- Added regression coverage for the shared editorial structure, removal of obsolete Journal styles, inset campaign note and mobile caption geometry.

## 4.6.47 — Fix boutique caption spacing and mega-menu contrast
- Move and pad the homepage boutique caption to keep the OPEN sign visible.
- Lock featured frame-guide text and CTA contrast across hover/focus/active states in light and dark themes.

## 4.6.44 — Keep the homepage boutique introduction within the desktop viewport
- Fixed the desktop entrance caption anchoring: it now stays in the left content gutter without translating half of its own width outside the viewport.
- Kept the mobile caption behavior and the homepage-only scroll-driven doors unchanged.
- Added a regression test for desktop caption positioning and bumped the project version.

## 4.6.43 — Restore the homepage boutique doors with optimized scroll progress

- Restored the original homepage-only scroll-driven double-door opening effect.
- Kept the inner-page PageIntro treatment simple and unchanged.
- Replaced per-frame layout measurements with cached section/header geometry measured on mount and resize.
- Scroll updates are coalesced with requestAnimationFrame and only write transform/opacity styles.
- Added ResizeObserver-based geometry refresh and reduced-motion handling.
- Preserved open/closed boutique status, skip-to-collection link, interior details and progress indicator.
- Removed the fragile homepage-only CSS view-timeline mapping so the doors follow the same predictable scroll progress across browsers.

## 4.6.42 — Luxury palette, simple intros and performance refinement
- Replaced the night theme with a warm espresso, cacao, ivory and champagne-gold palette aligned with NOORÉVA’s luxury editorial direction; tuned homepage, boutique display, cards, links, navigation, footer and loading surfaces to the same tonal system.
- Standardized inner storefront page introductions to the calm cart-style layout with localized page-specific titles, descriptions and short reflective lines. The homepage-only cinematic double-door entrance remains isolated to the homepage.
- Rebuilt the homepage face-finder feature as a compact editorial split panel with a dedicated local portrait, controlled image crop, responsive stack and clearer call to action; product demo imagery remains untouched.
- Removed unused editorial helper sections and obsolete virtual-store intro rules after the new page-intro component replaced them.
- Deferred the homepage interactive product stand into a separately loaded chunk until it approaches the viewport, reserving layout space to avoid cumulative layout shift.
- Converted the frame-shape progress indicator from width animation to transform scaling and limited high-frequency storefront transitions to transform/opacity; removed image filters and paint-heavy stand effects from the homepage path.
- Compressed the homepage exterior LCP image from about 149 KB to about 102 KB while retaining the preload and high fetch priority.
- Kept scroll storytelling CSS-native and hydration-stable; the `journal-explorer` markup no longer receives post-hydration attribute mutations.
- Added regression coverage for the warm dark palette, simple intro isolation, deferred stand loading, transform-based progress and hydration safety.

## 4.6.41 — Simplified intros and performance cleanup
- Replaced every inner storefront double-door intro with a lightweight localized PageIntro containing page-specific copy and a reflective quote; the cinematic double-door entrance remains only on the homepage.
- Moved the homepage entrance into the server page, outside the hydrated ModernHome client island, so its markup and preloaded exterior image do not require client hydration.
- Removed the imperative scroll-motion mutator that added `data-scroll-motion` after hydration; journal and stand reveal wrappers are now plain markup with CSS-native view timelines, eliminating the reported hydration mismatch.
- Removed remaining observer/state-driven reveal paths from catalogue, brand, homepage and stand sections; scroll storytelling is driven by CSS view timelines with reduced-motion fallbacks.
- Flattened featured-product and display-stand card transforms, removed animated filters/blur/box-shadows/background-position transitions, and retained short transform/opacity motion only.
- Simplified route loading to an in-flow static NOORÉVA wordmark and non-animated skeleton surfaces; the route progress bar remains transform-only and scroll resets before navigation/loading.
- Compressed the homepage exterior image from about 302 KB to about 153 KB and made it discoverable as a preloaded Next Image with high fetch priority.
- Improved Lighthouse accessibility findings by replacing non-semantic swatch icons, correcting heading levels and increasing brand/footer contrast.
- Kept the face-finder editorial redesign and all non-product editorial images from 4.6.40; demo product photography was not changed.
- Added regression coverage for intro isolation, hydration stability, view-timeline motion, no forced layout reads on header scroll, static loading fallbacks and release metadata.

## 4.6.39 — Inner-page intro header alignment
- Removed the inherited top padding only from page wrappers whose first child is the shared boutique intro, placing those intros flush beneath the site header.
- Kept the homepage and Journal intro layouts unchanged by scoping the rule to `.page-wrap:has(> .eyewear-entry)`; neither uses that wrapper structure.
- Preserved bottom spacing and all content spacing after the intro; added regression coverage for scoping and page isolation.

## 4.6.38 — Full-width mobile inner-page intro
- Made the shared intro stage on mobile reach both viewport edges instead of leaving page-wrapper gutters.
- Removed the mobile stage's inset width and rounded side frame while keeping desktop and homepage entrance layouts unchanged.
- Added regression coverage for viewport-edge alignment and homepage isolation.

## 4.6.37 — Lightweight mobile entrance and cleaner navigation dropdown
- Replaced continuous scroll-linked 3D door updates on phone-sized screens with a one-shot IntersectionObserver trigger and a short 2D horizontal transition; desktop entrance behavior remains unchanged.
- Simplified the inner-page mobile entrance by removing sticky positioning, perspective transforms, heavy shadows, large blur filters, decorative grid/light layers and backdrop blur; the homepage cinematic entrance is untouched.
- Reduced mobile intro height and removed its animated scroll cue to lower repaint and compositing work.
- Added breathing room above the mobile “Find my frame” CTA after the Journal navigation row.
- Removed inherited text-width underline borders from links inside the mobile Shop dropdown while preserving the navigation links and desktop dropdown behavior.
- Added regression coverage for the mobile-only entrance path, homepage isolation, CTA spacing and dropdown link decoration.

## 4.6.36 — Compact purchase actions and header-safe Virtual Try-On
- Reduced the add-to-cart and wishlist controls to a compact, aligned 42px height/diameter, with a proportionally smaller heart glyph.
- Anchored the Virtual Try-On scrim below the live bottom edge of the sticky header, updated on scroll and resize.
- Lowered the Try-On overlay stacking layer beneath the header/navigation and constrained the modal to the remaining visible viewport height.
- Hid the decorative fixed glass halo while Try-On is open so it cannot appear above the dialog.

## 4.6.35 — Product actions and Virtual Try-On layout
- Reduced the add-to-cart button height and aligned it with the circular wishlist control while preserving the larger heart glyph.
- Kept the Virtual Try-On frame-color label directly beside the color choices at desktop and mobile widths, with wrapping rather than horizontal overflow.
- Anchored the Virtual Try-On backdrop below the measured sticky-header height so it no longer covers the navbar/header.

## 4.6.34 — Product favorites and focal-point zoom
- Reworked wishlist actions on product cards and product details with a larger heart inside a circular outline; active favorites use a solid red heart and matching red circular border.
- Added accessible pressed state and localized add/remove labels for wishlist controls.
- Upgraded the product lightbox to zoom toward the clicked point or mouse-wheel cursor position, pan by mouse/touch, and pinch-zoom on touch screens up to 400%.
- Preserved image navigation (including swipe at 100%), zoom controls, reset behavior and keyboard shortcuts; added regression coverage.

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

## 4.6.51 — Responsive tablet navigation and mobile stand flow
- Switch the storefront header to an accessible menu between 901px and 1220px; use a fluid, smaller desktop link scale above 1220px.
- Remove sticky positioning from the selected-frame panel on mobile and restore natural document flow below the stand display.
- Keep the desktop sticky selected-frame detail panel unchanged.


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

## 4.6.40 — Smooth navigation, editorial scroll motion and face-finder redesign
- Reset document scroll to the top before route progress and App Router loading fallbacks appear, including link, history and custom route starts, so loading content no longer appears at the previous page's footer position.
- Kept the inner-page double-door intro on both mobile and desktop, now triggered once by IntersectionObserver and animated with compositor-friendly transforms; removed continuous scroll/resize listeners and the artificial sticky scroll segment.
- Reduced heavy intro effects, blur and persistent `will-change` layers while preserving the visible door-opening moment.
- Added one-shot section-sheet reveals across internal pages and the homepage, plus progressive native scroll-timeline parallax on editorial imagery with a restrained mobile range and reduced-motion fallback.
- Rebuilt the homepage face-finder feature around a dedicated editorial portrait, controlled image height/crop and a compact responsive layout.
- Replaced repeated editorial artwork with distinct local visuals across the journal cards; kept all product catalogue demo images intact.
- Added regression checks for route scroll reset, one-shot motion, parallax fallbacks, responsive face-finder layout and unique article image assignments.

## 4.6.45 — Fix desktop boutique caption, remove Journal intro and refine night navigation
- Fixed the root cause of the homepage caption overflow: scroll updates now write only a vertical CSS variable and never overwrite horizontal positioning.
- Constrained the desktop boutique caption to the safe left half of the viewport while keeping mobile centered.
- Removed the redundant Journal masthead intro and its unused generic PageIntro copy.
- Refined dark mode to midnight graphite, muted olive and champagne gold, with coordinated surfaces across navigation, cards and footer.
- Increased Navbar typography for clearer reading in both themes and on mobile.


## 4.6.46 — Keep boutique caption in frame and refine Journal, night theme and navigation

- Fixed the homepage boutique entrance caption with a physical left-gutter anchor, viewport-bounded width and vertical-only scroll transform.
- Removed the redundant editorial masthead from the Journal listing route.
- Refined the dark palette to midnight graphite, muted olive and champagne gold, and increased navbar typography in both themes.

## 4.6.50 — Desktop typography readability
- Raised desktop navigation, editorial copy, product information, catalogue controls, journal metadata, account/dashboard, checkout, finder and virtual try-on typography to a clear role-based scale.
- Kept desktop supporting labels at a readable 12px floor and primary body copy at 14–15px; retained only deliberately compact decorative counters at smaller sizes.
- Scoped the changes to viewports from 901px upward so mobile and tablet typography remain unchanged.
- Added regression coverage for desktop font-size floors and responsive scope.

## 4.6.62
- Changed order status editing to a draft-only selection with an explicit save action at the bottom of the order detail page.
- Added a second confirmation step before cancelling an order; cancelled orders remain in the customer's order history with a cancelled status.
- Reordered buyer contact details so the phone number is shown before email and made the order placement date/time label explicit.
- Added direct product-detail links for every demo order line and visual variant color swatches.
- Added order-linked demo product detail records for items not otherwise present in the public catalogue; these records do not appear in catalogue grids.

## 4.6.65 — Fixed-width product status menus
- Added a consistent 152px minimum width to product status dropdown menus in both the products table and product editor, preventing longer status labels from overflowing narrow triggers.
- Aligned wider dropdown menus to the trigger's right edge in RTL and left edge in LTR, while clamping them inside the viewport.
- Added regression coverage for table/editor status menu sizing and RTL alignment.

## 4.6.66 — Remove stale Stands route artifacts
- Added an idempotent pre-dev/pre-build cleanup script that removes the retired localized and unlocalized Stands route folders, plus stale generated Next.js route artifacts. This prevents old files from surviving ZIP extraction over an existing Windows project directory and triggering a stale `PageIntroKind` type error.
- Kept `PageIntroKind` free of a `stands` member; no retired Stands page or navigation was restored.
- Added regression coverage for cleanup behavior and release version synchronization.


## 4.6.67 — Remove stale Next.js dev route validators
- Extended the retired Stands cleanup to remove `.next/dev/types` before dev/build starts. This clears the generated `validator.ts` from a previous development session, which can continue importing the deleted `/stands` route and fail the production TypeScript check on Windows.
- Added regression coverage that creates a stale `.next/dev/types/validator.ts` fixture and verifies the cleanup removes it together with other retired route artifacts.

## 4.6.68 — Admin profile, sign-out and mobile homepage refinements
- Added an admin-sidebar sign-out action that clears the demo admin session keys and returns to the storefront; linked the admin identity card and topbar avatar to a dedicated profile page.
- Added an admin profile page with locally saved account details, a security section with current/new/confirm password fields, validation and a password-recovery link. Added a dedicated localized forgot-password route; password changes and email delivery remain demo-only until authentication is connected.
- Reworked the homepage “Shop by shape” stage for mobile into a two-column, non-scrollable grid, with the fifth frame centered on the final row.
- Centered the homepage “Find frames for my face shape” action in the “I am looking for” section and changed the remaining mobile discovery chips to a two-column, non-scrolling grid.
- Restored the NOORÉVA loading wordmark as a staggered letter animation with a reduced-motion fallback.
- Added regression coverage for admin profile navigation, sign-out, security fields, recovery route, mobile homepage layout and loading animation.

## 4.6.69 — Admin account menus, notification centre and customer security
- Replaced the admin topbar avatar link with an accessible profile dropdown containing Profile, Go to Storefront and Sign out actions.
- Added one shared sign-out confirmation dialog for both the sidebar action and the profile dropdown; demo session keys are cleared only after confirmation.
- Added a notification dropdown to the admin navbar with unread count, recent alert previews and mark-all-read action.
- Added a dedicated admin notification centre in the sidebar with all/unread/read filters, per-item read-state controls, deletion and bulk actions; demo notification state is synchronized through local storage and a same-tab event.
- Added the same three-field account-security form and password-recovery link to the customer dashboard's Account Details section. Passwords are validated locally and never persisted; actual changes remain dependent on a connected authentication backend.
- Added regression coverage for both admin menus, logout confirmation, notification management and customer account security.


## 4.6.70 — Confirm customer dashboard sign-out
- Replaced the customer dashboard's immediate sign-out link with a confirmation action.
- Added an accessible, localized confirmation dialog matching the admin sign-out treatment; cancel, backdrop click and Escape keep the customer on the dashboard.
- Redirects to the localized login route only after explicit confirmation.
- Added regression coverage for customer sign-out confirmation and synchronized release metadata.
