# NOORÉVA responsive QA matrix

Responsive behavior is a release requirement, not a visual extra. Verify the complete route set at the following CSS viewport widths:

`351, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440, 1920px`

For each width, check both locales (`/fa` RTL and `/en` LTR), light and dark themes, portrait and landscape where relevant, and the following areas:

- Home: street-to-boutique entrance, doors, hero, category cards, product grid, 3D stand opener.
- Catalog: search, filter drawer, sorting, product cards, empty state.
- Product detail: gallery/lightbox, variants, try-on entry point, specs and related products.
- Stand: opening state, canvas interaction, touch rotation, keyboard rotation controls and selected-product panel.
- Smart Finder: gender choice, camera viewport, status messages, results and product grid.
- Virtual Store and Virtual Try-On: modal height, camera aspect ratio, action controls and safe-area spacing.
- Account, auth, cart, compare, checkout and contact forms.
- Admin: sidebar drawer, top bar, metric cards, tables, editors and upload fields.

Acceptance checks:

1. `document.documentElement.scrollWidth <= document.documentElement.clientWidth` at every tested viewport, except intentionally scrollable inner tables/compare panels.
2. No clipped primary actions, overlapping labels, unreadable controls or horizontally overflowing page sections.
3. Inputs and buttons remain operable with touch and keyboard; focus indicators remain visible.
4. Mobile safe-area insets and dynamic viewport height are respected in full-screen camera and modal views.
5. `prefers-reduced-motion` keeps all content accessible and skips the scroll-driven door animation.
6. The stand opens only after user interaction; MediaPipe worker/model loads only after Finder activation; Try-On camera/model loads only after explicit Try-On activation.
7. Route navigation does not produce uncaught runtime errors or React DOM ownership warnings.

For a browser-based acceptance run, serve the production build and inspect the viewport matrix in Chromium/Firefox/WebKit. Do not treat a successful desktop screenshot as proof of responsive completion.
