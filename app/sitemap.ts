import type { MetadataRoute } from 'next';
import { getProjects, getSaaSProducts } from '../lib/content';
import { getLocalizedUrl } from '../lib/site-url';

const LOCALES = ['pt', 'en'] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];

  const staticRoutes = [
    '/',
    '/sobre',
    '/projetos',
    '/saas',
    '/contato',
    '/privacidade',
    '/termos',
  ] as const;

  for (const locale of LOCALES) {
    for (const route of staticRoutes) {
      entries.push({
        url: getLocalizedUrl(locale, route),
        lastModified: new Date(),
        changeFrequency: route === '/' ? 'weekly' : 'monthly',
        priority: route === '/' ? 1.0 : 0.8,
        alternates: {
          languages: {
            'pt-BR': getLocalizedUrl('pt', route),
            'en': getLocalizedUrl('en', route),
          },
        },
      });
    }
  }

  const ptProjects = await getProjects('pt');
  const uniqueProjectSlugs = [...new Set(ptProjects.map((p) => p.slug))];

  for (const slug of uniqueProjectSlugs) {
    const href = { pathname: '/projetos/[slug]' as const, params: { slug } };
    for (const locale of LOCALES) {
      entries.push({
        url: getLocalizedUrl(locale, href),
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
        alternates: {
          languages: {
            'pt-BR': getLocalizedUrl('pt', href),
            'en': getLocalizedUrl('en', href),
          },
        },
      });
    }
  }
  // Dynamic SaaS product pages
  const ptSaas = await getSaaSProducts('pt');
  const uniqueSaasSlugs = [...new Set(ptSaas.map((p) => p.slug))];

  for (const slug of uniqueSaasSlugs) {
    const href = { pathname: '/saas/[slug]' as const, params: { slug } };
    for (const locale of LOCALES) {
      entries.push({
        url: getLocalizedUrl(locale, href),
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
        alternates: {
          languages: {
            'pt-BR': getLocalizedUrl('pt', href),
            'en': getLocalizedUrl('en', href),
          },
        },
      });
    }
  }

  return entries;
}
