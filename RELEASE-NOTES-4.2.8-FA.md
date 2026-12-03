# NOORÉVA 4.2.8 — TypeScript Renderer Build Fix

## Fixed
- Unified the `update` method contract for the WebGL and Canvas 2D virtual try-on renderers.
- Added explicit JSDoc parameter types so TypeScript accepts numeric head-yaw values and nullable landmarks.
- Constructed the selected renderer in a non-null local constant before calling `resize`, removing nullable/optional invocation errors.
- Kept the Canvas 2D resize initialization and the WebGL rendering path unchanged.

## Validation
- Source-level syntax and targeted regression checks were run.
- A full Next.js production build must still be confirmed in an environment with the project's dependencies installed.
