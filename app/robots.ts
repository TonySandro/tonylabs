import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://tonylabs.dev';

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/private/*', '/admin/*', '/dashboard/*', '/_next/*'],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
