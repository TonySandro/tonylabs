import type { MetadataRoute } from 'next';
import { getProjects, getSaaSProducts } from '../lib/content';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://tonylabs.dev';
const LOCALES = ['pt', 'en'] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];

  const staticRoutes = ['', '/sobre', '/projetos', '/saas', '/contato'];

  for (const locale of LOCALES) {
    for (const route of staticRoutes) {
      entries.push({
        url: `${BASE_URL}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: route === '' ? 'weekly' : 'monthly',
        priority: route === '' ? 1.0 : 0.8,
        alternates: {
          languages: {
            'pt-BR': `${BASE_URL}/pt${route}`,
            'en': `${BASE_URL}/en${route}`,
          },
        },
      });
    }
  }

  const ptProjects = await getProjects('pt');
  const uniqueProjectSlugs = [...new Set(ptProjects.map((p) => p.slug))];

  for (const slug of uniqueProjectSlugs) {
    for (const locale of LOCALES) {
      entries.push({
        url: `${BASE_URL}/${locale}/projetos/${slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
        alternates: {
          languages: {
            'pt-BR': `${BASE_URL}/pt/projetos/${slug}`,
            'en': `${BASE_URL}/en/projetos/${slug}`,
          },
        },
      });
    }
  }
  // Dynamic SaaS product pages
  const ptSaas = await getSaaSProducts('pt');
  const uniqueSaasSlugs = [...new Set(ptSaas.map((p) => p.slug))];

  for (const slug of uniqueSaasSlugs) {
    for (const locale of LOCALES) {
      entries.push({
        url: `${BASE_URL}/${locale}/saas/${slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
        alternates: {
          languages: {
            'pt-BR': `${BASE_URL}/pt/saas/${slug}`,
            'en': `${BASE_URL}/en/saas/${slug}`,
          },
        },
      });
    }
  }

  return entries;
}
