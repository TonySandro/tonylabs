import {defineRouting} from 'next-intl/routing';
import {createNavigation} from 'next-intl/navigation';

export const routing = defineRouting({
  locales: ['en', 'pt'],
  defaultLocale: 'pt',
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
    },
    '/blog': {
      en: '/blog',
      pt: '/blog'
    },
    '/blog/[slug]': {
      en: '/blog/[slug]',
      pt: '/blog/[slug]'
    },
    '/nodejs-developer': {
      en: '/nodejs-developer',
      pt: '/nodejs-developer'
    },
    '/software-engineer-nodejs': {
      en: '/software-engineer-nodejs',
      pt: '/software-engineer-nodejs'
    },
    '/microservices-specialist': {
      en: '/microservices-specialist',
      pt: '/microservices-specialist'
    },
    '/aws-backend-engineer': {
      en: '/aws-backend-engineer',
      pt: '/aws-backend-engineer'
    },
    '/typescript-developer': {
      en: '/typescript-developer',
      pt: '/typescript-developer'
    },
    '/backend-engineer-brazil': {
      en: '/backend-engineer-brazil',
      pt: '/backend-engineer-brazil'
    },
    '/hire-nodejs-developer': {
      en: '/hire-nodejs-developer',
      pt: '/hire-nodejs-developer'
    },
    '/hire-backend-engineer': {
      en: '/hire-backend-engineer',
      pt: '/hire-backend-engineer'
    },
    '/hire-software-engineer': {
      en: '/hire-software-engineer',
      pt: '/hire-software-engineer'
    }
  }
});

export const {Link, redirect, usePathname, useRouter, getPathname} =
  createNavigation(routing);
