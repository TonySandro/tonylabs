import {defineRouting} from 'next-intl/routing';
import {createNavigation} from 'next-intl/navigation';

export const routing = defineRouting({
  locales: ['en', 'pt'],
  defaultLocale: 'en',
  pathnames: {
    '/': '/',
    '/sobre': {
      en: '/about',
      pt: '/sobre'
    },
    '/curriculo': {
      en: '/resume',
      pt: '/curriculo'
    },
    '/projetos': {
      en: '/projects',
      pt: '/projetos'
    },
    '/projetos/[slug]': {
      en: '/projects/[slug]',
      pt: '/projetos/[slug]'
    },
    '/cases': {
      en: '/cases',
      pt: '/cases'
    },
    '/cases/[slug]': {
      en: '/cases/[slug]',
      pt: '/cases/[slug]'
    },
    '/saas': {
      en: '/saas',
      pt: '/saas'
    },
    '/saas/[slug]': {
      en: '/saas/[slug]',
      pt: '/saas/[slug]'
    },
    '/busca': {
      en: '/search',
      pt: '/busca'
    },
    '/contato': {
      en: '/contact',
      pt: '/contato'
    },
    '/privacidade': {
      en: '/privacy',
      pt: '/privacidade'
    },
    '/termos': {
      en: '/terms',
      pt: '/termos'
    }
  }
});

export const {Link, redirect, usePathname, useRouter, getPathname} =
  createNavigation(routing);
