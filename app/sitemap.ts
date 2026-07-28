import type { MetadataRoute } from 'next';
import { getSaaSProducts, getProjects } from '../lib/content';
import { getArticles } from '../lib/blog';
import { getLocalizedUrl } from '../lib/site-url';

const LOCALES = ['pt', 'en'] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];

  const staticRoutes = [
    '/',
    '/sobre',
    '/curriculo',
    '/projetos',
    '/saas',
    '/blog',
    '/cases',
    '/contato',
    '/privacidade',
    '/termos',
    '/nodejs-developer',
    '/software-engineer-nodejs',
    '/microservices-specialist',
    '/aws-backend-engineer',
    '/typescript-developer',
    '/backend-engineer-brazil',
    '/hire-nodejs-developer',
    '/hire-backend-engineer',
    '/hire-software-engineer',
  ] as const;

  for (const locale of LOCALES) {
    for (const route of staticRoutes) {
      entries.push({
        url: getLocalizedUrl(locale, route),
        lastModified: new Date(),
        changeFrequency: route === '/' ? 'weekly' : 'monthly',
        priority: route === '/' ? 1.0 : route.startsWith('/hire-') ? 0.9 : 0.8,
        alternates: {
          languages: {
            'pt-BR': getLocalizedUrl('pt', route),
            'en': getLocalizedUrl('en', route),
          },
        },
      });
    }
  }

  // Dynamic SaaS products
  const ptSaas = await getSaaSProducts('pt');
  const uniqueSaasSlugs = [...new Set(ptSaas.map((p) => p.slug))];

  for (const slug of uniqueSaasSlugs) {
    const href = { pathname: '/saas/[slug]' as const, params: { slug } };
    for (const locale of LOCALES) {
      entries.push({
        url: getLocalizedUrl(locale, href),
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.8,
        alternates: {
          languages: {
            'pt-BR': getLocalizedUrl('pt', href),
            'en': getLocalizedUrl('en', href),
          },
        },
      });
    }
  }

  // Dynamic Projects
  const ptProjects = await getProjects('pt');
  const uniqueProjectSlugs = [...new Set(ptProjects.map((p) => p.slug))];

  for (const slug of uniqueProjectSlugs) {
    const href = { pathname: '/projetos/[slug]' as const, params: { slug } };
    for (const locale of LOCALES) {
      entries.push({
        url: getLocalizedUrl(locale, href),
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.8,
        alternates: {
          languages: {
            'pt-BR': getLocalizedUrl('pt', href),
            'en': getLocalizedUrl('en', href),
          },
        },
      });
    }
  }

  // Dynamic Blog Articles
  const ptArticles = await getArticles('pt');
  const uniqueArticleSlugs = [...new Set(ptArticles.map((a) => a.slug))];

  for (const slug of uniqueArticleSlugs) {
    const href = { pathname: '/blog/[slug]' as const, params: { slug } };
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
