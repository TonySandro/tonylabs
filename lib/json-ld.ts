import { BASE_URL } from './site-url';
import type { SaaSProduct } from './content';
import type { Article } from './blog';

export function getPersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Tony Sandro',
    url: BASE_URL,
    image: `${BASE_URL}/avatar.jpg`,
    jobTitle: 'Software Engineer',
    worksFor: {
      '@type': 'Organization',
      name: 'TONYLABS',
      url: BASE_URL,
    },
    sameAs: [
      'https://github.com/TonySandro',
      'https://linkedin.com/in/tonysandro',
    ],
    knowsAbout: [
      'Node.js',
      'TypeScript',
      'Microservices',
      'AWS',
      'DevOps',
      'Software Architecture',
      'SaaS Platforms',
      'Docker',
      'Kubernetes',
    ],
  };
}

export function getWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'TONYLABS',
    url: BASE_URL,
    description: 'Plataforma de Engenharia de Software, produtos SaaS e autoridade técnica por Tony Sandro.',
    publisher: getPersonSchema(),
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${BASE_URL}/busca?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function getSoftwareApplicationSchema(saas: SaaSProduct) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: saas.name,
    description: saas.description || saas.shortDescription,
    url: saas.officialUrl || `${BASE_URL}/saas/${saas.slug}`,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    offers: {
      '@type': 'Offer',
      price: '0.00',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    author: {
      '@type': 'Person',
      name: 'Tony Sandro',
      url: BASE_URL,
    },
  };
}

export function getArticleSchema(article: Article, locale: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    image: article.ogImage ? `${BASE_URL}${article.ogImage}` : `${BASE_URL}/avatar.jpg`,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    inLanguage: locale === 'pt' ? 'pt-BR' : 'en',
    author: {
      '@type': 'Person',
      name: article.author || 'Tony Sandro',
      url: BASE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'TONYLABS',
      logo: {
        '@type': 'ImageObject',
        url: `${BASE_URL}/avatar.jpg`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${BASE_URL}/${locale}/blog/${article.slug}`,
    },
    keywords: article.keywords ? article.keywords.join(', ') : undefined,
  };
}

export function getBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${BASE_URL}${item.url}`,
    })),
  };
}

export function getFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
