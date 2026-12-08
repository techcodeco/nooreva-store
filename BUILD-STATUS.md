# Build status — v4.6.64

## Implemented
- Product table status remains directly selectable through a compact pill styled to match order status badges. A confirmation dialog names the product and proposed status; Redux state changes only after confirmation.
- Product editor now contains the same status control. A status choice requires confirmation and is committed with the product form's Save changes action.
- Removed the category-type selector from category create/edit. Category types are inferred from the English code on both create and edit.
- Dashboard traffic chart shows 7 daily bars for a week, 6 five-day buckets for a month, 6 fifteen-day buckets for a quarter and 12 monthly bars for a year.
- Annual chart sample values now sum to the annual visitor KPI.

## Verification
- `npm run check`: passed — 265/265 tests.
- Local asset scan passed: 18 required assets present, no remote stock-image URLs in 120 source files.
- Full TypeScript typecheck, production build and browser visual QA were not run in this environment; dependencies are not installed.
- Admin product state and category registry remain frontend demo data (Redux/localStorage); no backend/API was introduced.


# Build status — v4.6.65

## Implemented
- Product status dropdown menus in both the products table and product editor now use a 152px minimum width instead of shrinking to the selected pill label width.
- Wider RTL menus align to the trigger's right edge; LTR menus align to the left edge, with viewport clamping to avoid horizontal overflow.

## Verification
- `npm run check`: passed — 266/266 tests. Local asset scan passed: 18 required assets present; no remote stock-image URLs in 120 source files.
- Browser visual QA and Next.js production build were not run; dependencies were not installed in the working environment.

# Build status — v4.6.66

## Implemented
- Added `scripts/cleanup-retired-stands.mjs`, an idempotent cleanup that removes stale `src/app/[locale]/stands` and `src/app/stands` source routes, as well as corresponding stale generated Next.js type/server route artifacts.
- Wired the cleanup to run before MediaPipe preparation in both `predev` and `prebuild`, so `npm run build` removes obsolete files left behind when a ZIP is extracted over an older project directory.
- Kept Stands absent from the actual route tree and `PageIntroKind`; no type union workaround was introduced.

## Verification
- `npm run check`: passed — 269/269 tests.
- Local asset scan passed: 18 required assets present; no remote stock-image URLs in 120 source files.
- Cleanup behavior was tested in an isolated fixture containing stale source, generated type and server route artifacts; all were removed successfully.
- Full Next.js production build was not run in this environment because project dependencies are not installed here.


# Build status — v4.6.67

## Implemented
- Extended `scripts/cleanup-retired-stands.mjs` to remove the generated `.next/dev/types` directory before `next dev` and `next build`. This directly addresses the stale `.next/dev/types/validator.ts` import observed after an earlier development session, which otherwise references the retired `src/app/[locale]/stands/page.tsx` route.
- Kept Stands fully retired; no `stands` member was added to `PageIntroKind`, and no route page was restored.

## Verification
- `npm run check`: passed — 269/269 tests.
- Local asset scan passed: 18 required assets present; no remote stock-image URLs in 120 source files.
- The cleanup regression fixture creates `.next/dev/types/validator.ts` with the stale route reference and confirms the entire generated dev-types folder is removed before Next starts.
- Next.js production build was not run in this environment because `node_modules/next/dist/bin/next` is not installed here; verify with `npm run build` in the user's Windows project after extracting this release.


# Build status — v4.6.68

## Implemented
- Added sign-out to the admin sidebar, clearing demo admin session keys before returning to the localized storefront home.
- Made the admin identity/profile card and topbar avatar open `/admin/profile`; the active breadcrumb recognizes the profile route.
- Added a bilingual admin profile page with locally stored account details and a security panel containing current, new and repeated password fields, client-side validation and a dedicated forgot-password route.
- Updated the home “Shop by shape” cards for mobile: two columns, no nested horizontal or vertical scrolling, and the fifth card centered in the final row.
- Centered the face-shape recommendation link in the quick-discovery section and changed mobile quick links into a two-column grid without horizontal scrolling.
- Restored the NOORÉVA wordmark in route loading as a staggered letter animation with reduced-motion support.

## Verification
- `npm run check`: passed — 277/277 tests.
- Local asset scan passed: 18 required assets present; no remote stock-image URLs found in 124 source files.
- Changed TS/TSX files are syntax-transpiled separately; CSS is parsed with PostCSS.
- Full Next.js typecheck/build and browser visual QA were not run in this environment because project dependencies (`node_modules`) are not installed.
- Admin logout/profile and password recovery remain frontend demo behavior; password values are not persisted, and actual password changes/email delivery require a real backend authentication service.

# Build status — v4.6.69

## Implemented
- Added an accessible topbar profile dropdown with profile, storefront and sign-out destinations.
- Routed both sidebar and navbar sign-out actions through one explicit confirmation dialog; the demo admin session is cleared only after confirmation.
- Added the topbar notification dropdown with unread count, recent previews and mark-all-read.
- Added a full admin notification-centre route and sidebar entry. Read/unread changes, per-item deletion and bulk management are synchronized between the page and navbar via a shared localStorage contract and custom event.
- Added a customer-facing account-security card to the Account Details tab with current/new/confirm password inputs, validation and the existing forgot-password route. Password values are never persisted.

## Verification
- `npm run check`: passed — 284/284 tests.
- Local asset scan passed: 18 required assets present; no remote stock-image URLs found in 128 source files.
- TypeScript syntax transpilation passed for the five changed TS/TSX files.
- PostCSS parsed the complete stylesheet successfully (472,249 characters).
- Full Next.js production build and browser visual QA were not run because `node_modules` is not installed in this environment.
- Notification records are demo data stored in the browser. Password updates and authenticated sign-in/sign-out require a backend authentication integration.

# Build status — v4.6.70

## Implemented
- Replaced the customer dashboard sidebar's immediate login link with an explicit sign-out confirmation action.
- Added a localized accessible alert dialog that matches the admin sign-out confirmation style; cancel, backdrop click and Escape close it without leaving the dashboard.
- The localized login route is opened only after the customer confirms sign-out.
- Styled the new button to preserve the existing dashboard sidebar link appearance across desktop and mobile layouts.

## Verification
- `npm run check`: passed — 285/285 tests.
- Local asset scan passed: 18 required assets present; no remote stock-image URLs found in 128 source files.
- Dedicated regression coverage verifies the confirmation trigger, alert-dialog semantics, cancel action, explicit redirect, Escape handling and matching button styles.
- Full Next.js typecheck/build and browser visual QA were not run because `node_modules` is not installed in this environment.


## v4.6.71
- Refined the login remember-me row: the label stays on one line and the checkbox is a compact, themed 16px custom control.
- Automated test coverage added for the label wrapping and checkbox states.
