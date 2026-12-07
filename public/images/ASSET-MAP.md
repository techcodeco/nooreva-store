# Local NOORÉVA image assets

The storefront does not hot-link Unsplash, Pexels or Google image URLs. All imagery used by the demo site is packaged locally.

| Path | Use | Notes |
|---|---|---|
| `boutique/nooreva-exterior.webp` | Homepage street-view intro | Bespoke generated storefront visual, compressed to WebP |
| `boutique/nooreva-interior.webp` | Entrance reveal, virtual-store teasers | Previously generated NOORÉVA boutique visual |
| `editorial/nooreva-model.webp` | Editorial and lifestyle sections | Previously generated eyewear editorial image |
| `products/nooreva-studio.webp` | Black acetate frame | Previously generated local product photography |
| `products/nooreva-black-cat-eye.webp` | Cat-eye sunglasses | Previously generated local product photography |
| `products/nooreva-gold-round.webp` | Gold round optical frame | Previously generated local product photography |
| `products/aura-contact-hazel.svg` | Contact lens listing | Locally authored vector packshot, not a clinical product label |
| `products/nooreva-case.svg` | Cream eyewear case listing | Locally authored vector packshot |
| `products/nooreva-case-black.svg` | Black eyewear case variant | Locally authored dark-colour variant packshot for the black case option |
| `products/nooreva-lens-care.svg` | Lens-care listing | Locally authored vector packshot |
| `archive-assets/` | Product and try-on references | Previously saved eyewear references; converted to WebP where transparent |
| `demo-tryon/` | Three calibrated Virtual Try-On views | Transparent front / left / right product views converted to WebP |

The files under `archive-assets/` were saved with the earlier project work and are included as visual product references. Product listings and prices remain demo data and should be replaced with verified catalogue photography and commercial data before launch.

## Optimization notes

The boutique hero is stored as WebP; the transparent Try-On frames and saved reference cutouts are WebP with alpha preserved. The three Try-On views are roughly 60–90 KB each after conversion, down from several hundred KB each as PNG. The total `public/` image/icon directory is approximately 1.2 MB before Next.js responsive variants are generated.
