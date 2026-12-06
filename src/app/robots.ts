import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://noreva.example';
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/fa/admin', '/en/admin',
        '/fa/account', '/en/account',
        '/fa/dashboard', '/en/dashboard',
        '/fa/checkout', '/en/checkout',
        '/fa/cart', '/en/cart',
        '/fa/compare', '/en/compare',
        '/fa/login', '/en/login',
        '/fa/register', '/en/register'
      ]
    },
    sitemap: `${base}/sitemap.xml`
  };
}
