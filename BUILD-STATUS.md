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
