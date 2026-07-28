import React from 'react';
import { Link } from '../../i18n/routing';
import type { Article } from '../../lib/blog';
import type { Project, SaaSProduct } from '../../lib/content';

interface RelatedContentProps {
  locale: string;
  articles?: Article[];
  projects?: Project[];
  saas?: SaaSProduct[];
  title?: string;
}

export function RelatedContent({
  locale,
  articles = [],
  projects = [],
  saas = [],
  title,
}: RelatedContentProps) {
  const isPt = locale === 'pt';
  const defaultTitle = isPt ? 'Conteúdo & Recursos Relacionados' : 'Related Content & Resources';

  if (articles.length === 0 && projects.length === 0 && saas.length === 0) {
    return null;
  }

  return (
    <section className="my-12 p-6 rounded-2xl bg-neutral-900/60 border border-neutral-800">
      <h3 className="text-xl font-bold text-white mb-6">
        {title || defaultTitle}
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article) => (
          <div
            key={article.slug}
            className="p-4 rounded-xl bg-neutral-800/50 border border-neutral-700/50 flex flex-col justify-between hover:border-emerald-500/50 transition-colors"
          >
            <div>
              <span className="text-xs uppercase font-semibold text-emerald-400 tracking-wider">
                Article ({article.cluster})
              </span>
              <h4 className="text-base font-semibold text-white mt-2 line-clamp-2">
                {article.title}
              </h4>
              <p className="text-xs text-neutral-400 mt-2 line-clamp-3">
                {article.description}
              </p>
            </div>
            <Link
              href={{ pathname: '/blog/[slug]', params: { slug: article.slug } }}
              className="mt-4 text-xs font-semibold text-emerald-400 hover:underline inline-flex items-center gap-1"
            >
              {isPt ? 'Ler Artigo' : 'Read Article'} &rarr;
            </Link>
          </div>
        ))}

        {projects.map((project) => (
          <div
            key={project.slug}
            className="p-4 rounded-xl bg-neutral-800/50 border border-neutral-700/50 flex flex-col justify-between hover:border-indigo-500/50 transition-colors"
          >
            <div>
              <span className="text-xs uppercase font-semibold text-indigo-400 tracking-wider">
                {isPt ? 'Projeto Técnico' : 'Technical Project'}
              </span>
              <h4 className="text-base font-semibold text-white mt-2 line-clamp-2">
                {project.title}
              </h4>
              <p className="text-xs text-neutral-400 mt-2 line-clamp-3">
                {project.shortDescription}
              </p>
            </div>
            <Link
              href={{ pathname: '/projetos/[slug]', params: { slug: project.slug } }}
              className="mt-4 text-xs font-semibold text-indigo-400 hover:underline inline-flex items-center gap-1"
            >
              {isPt ? 'Ver Projeto' : 'View Project'} &rarr;
            </Link>
          </div>
        ))}

        {saas.map((product) => (
          <div
            key={product.slug}
            className="p-4 rounded-xl bg-neutral-800/50 border border-neutral-700/50 flex flex-col justify-between hover:border-cyan-500/50 transition-colors"
          >
            <div>
              <span className="text-xs uppercase font-semibold text-cyan-400 tracking-wider">
                SaaS Solution
              </span>
              <h4 className="text-base font-semibold text-white mt-2 line-clamp-2">
                {product.name}
              </h4>
              <p className="text-xs text-neutral-400 mt-2 line-clamp-3">
                {product.shortDescription}
              </p>
            </div>
            <Link
              href={{ pathname: '/saas/[slug]', params: { slug: product.slug } }}
              className="mt-4 text-xs font-semibold text-cyan-400 hover:underline inline-flex items-center gap-1"
            >
              {isPt ? 'Conhecer SaaS' : 'Explore SaaS'} &rarr;
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
