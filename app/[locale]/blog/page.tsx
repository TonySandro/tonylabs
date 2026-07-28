import type { Metadata } from 'next';
import { getArticles } from '../../../lib/blog';
import { Container } from '../../../components/ui/container';
import { Section } from '../../../components/ui/section';
import { getLocalizedUrl } from '../../../lib/site-url';
import { Link } from '../../../i18n/routing';
import { getBreadcrumbSchema } from '../../../lib/json-ld';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isPt = locale === 'pt';
  const canonical = getLocalizedUrl(locale, '/blog');
  const title = isPt ? 'Blog Técnico & Architecture Insights | TONYLABS' : 'Technical Blog & Architecture Insights | TONYLABS';
  const description = isPt
    ? 'Artigos aprofundados sobre Node.js, Microsserviços, Clean Architecture, AWS Cloud, DevOps e Inteligência Artificial.'
    : 'In-depth articles on Node.js, Microservices, Clean Architecture, AWS Cloud, DevOps, and Artificial Intelligence.';

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        'pt-BR': getLocalizedUrl('pt', '/blog'),
        'en': getLocalizedUrl('en', '/blog'),
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
    },
  };
}

export default async function BlogListingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isPt = locale === 'pt';
  const articles = await getArticles(locale);

  const clusters = [
    { key: 'backend', name: 'Backend & Clean Architecture' },
    { key: 'cloud', name: 'AWS & Cloud Infrastructure' },
    { key: 'devops', name: 'DevOps & CI/CD Pipelines' },
    { key: 'ia', name: 'IA Aplicada & Agentes Autônomos' },
  ] as const;

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: `/${locale}` },
    { name: 'Blog', url: `/${locale}/blog` },
  ]);

  return (
    <main className="min-h-screen text-white bg-background pt-24 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      <Section padding="sm" className="border-b border-border/10 pb-8 bg-card/10">
        <Container>
          <span className="text-emerald-400 text-xs font-bold tracking-widest uppercase mb-3 block">
            {isPt ? 'ARTIGOS & TOPIC CLUSTERS' : 'ARTICLES & TOPIC CLUSTERS'}
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-white">
            {isPt ? 'Blog de Engenharia & Arquitetura' : 'Engineering & Architecture Blog'}
          </h1>
          <p className="text-neutral-400 text-base max-w-3xl">
            {isPt
              ? 'Conhecimento prático, padrões de projeto e estratégias de escalabilidade backend, cloud e inteligência artificial.'
              : 'Practical knowledge, design patterns, and scalability strategies for backend, cloud, and AI systems.'}
          </p>
        </Container>
      </Section>

      <Section padding="lg">
        <Container>
          {clusters.map((cluster) => {
            const clusterArticles = articles.filter((a) => a.cluster === cluster.key);
            if (clusterArticles.length === 0) return null;

            return (
              <div key={cluster.key} className="mb-16">
                <div className="flex items-center gap-3 mb-6 pb-2 border-b border-neutral-800">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                  <h2 className="text-2xl font-bold text-white tracking-wide">
                    {cluster.name}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {clusterArticles.map((article) => (
                    <article
                      key={article.slug}
                      className="p-6 rounded-2xl bg-neutral-900/60 border border-neutral-800 hover:border-emerald-500/50 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between text-xs text-neutral-400 mb-3">
                          <span>{article.readingTime}</span>
                          <span>{article.publishedAt}</span>
                        </div>
                        <h3 className="text-lg font-bold text-white mb-3 hover:text-emerald-400 transition-colors">
                          <Link href={{ pathname: '/blog/[slug]', params: { slug: article.slug } }}>
                            {article.title}
                          </Link>
                        </h3>
                        <p className="text-xs text-neutral-400 leading-relaxed line-clamp-3">
                          {article.description}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-neutral-800/60 flex items-center justify-between">
                        <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/50 px-2 py-0.5 rounded border border-emerald-800/40">
                          {article.author}
                        </span>
                        <Link
                          href={{ pathname: '/blog/[slug]', params: { slug: article.slug } }}
                          className="text-xs font-bold text-emerald-400 hover:underline"
                        >
                          {isPt ? 'Ler artigo' : 'Read article'} &rarr;
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </Container>
      </Section>
    </main>
  );
}
