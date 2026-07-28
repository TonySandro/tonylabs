import type { Metadata } from 'next';
import { getArticleBySlug, getArticles } from '../../../../lib/blog';
import { getProjects, getSaaSProducts } from '../../../../lib/content';
import { Container } from '../../../../components/ui/container';
import { Section } from '../../../../components/ui/section';
import { getLocalizedUrl } from '../../../../lib/site-url';
import { Link } from '../../../../i18n/routing';
import { notFound } from 'next/navigation';
import { getArticleSchema, getBreadcrumbSchema } from '../../../../lib/json-ld';
import { RelatedContent } from '../../../../components/seo/RelatedContent';
import { ArrowLeft, Clock, Calendar, User } from 'lucide-react';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const article = await getArticleBySlug(slug, locale);

  if (!article) return {};

  const href = { pathname: '/blog/[slug]' as const, params: { slug } };
  const canonical = getLocalizedUrl(locale, href);
  const title = `${article.title} | Blog TONYLABS`;

  return {
    title,
    description: article.description,
    keywords: article.keywords,
    alternates: {
      canonical,
      languages: {
        'pt-BR': getLocalizedUrl('pt', href),
        'en': getLocalizedUrl('en', href),
      },
    },
    openGraph: {
      title,
      description: article.description,
      url: canonical,
      type: 'article',
      publishedTime: article.publishedAt,
      authors: [article.author],
      images: article.ogImage ? [{ url: article.ogImage }] : undefined,
    },
  };
}

export async function generateStaticParams() {
  const locales = ['en', 'pt'];
  const params: { locale: string; slug: string }[] = [];

  for (const locale of locales) {
    const articles = await getArticles(locale);
    for (const article of articles) {
      params.push({
        locale,
        slug: article.slug,
      });
    }
  }

  return params;
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const article = await getArticleBySlug(slug, locale);
  const isPt = locale === 'pt';

  if (!article) notFound();

  const allProjects = await getProjects(locale);
  const allSaas = await getSaaSProducts(locale);

  const relatedProjects = allProjects.filter((p) =>
    article.relatedProjects?.includes(p.slug) ||
    article.keywords.some((k) => p.technologies.includes(k))
  );

  const relatedSaas = allSaas.filter((s) => article.relatedSaas?.includes(s.slug));

  const articleSchema = getArticleSchema(article, locale);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: `/${locale}` },
    { name: 'Blog', url: `/${locale}/blog` },
    { name: article.title, url: `/${locale}/blog/${article.slug}` },
  ]);

  return (
    <main className="min-h-screen text-white bg-background pt-24 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      <Section padding="sm">
        <Container className="max-w-4xl">
          <Link
            href="/blog"
            className="inline-flex items-center text-xs font-mono text-neutral-400 hover:text-emerald-400 transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {isPt ? 'Voltar para o Blog' : 'Back to Blog'}
          </Link>

          <span className="text-emerald-400 text-xs font-bold tracking-widest uppercase block mb-3">
            Cluster: {article.cluster.toUpperCase()}
          </span>

          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-xs text-neutral-400 pb-8 border-b border-neutral-800">
            <span className="flex items-center gap-1.5">
              <User className="w-4 h-4 text-emerald-400" />
              {article.author}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-emerald-400" />
              {article.publishedAt}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-emerald-400" />
              {article.readingTime}
            </span>
          </div>
        </Container>
      </Section>

      <Section padding="lg" className="pt-8">
        <Container className="max-w-4xl">
          <div className="prose prose-invert max-w-none text-neutral-300 space-y-6 text-base leading-relaxed">
            {article.content.split('\n\n').map((paragraph, index) => {
              if (paragraph.startsWith('### ')) {
                return (
                  <h3 key={index} className="text-xl font-bold text-white mt-8 mb-4">
                    {paragraph.replace('### ', '')}
                  </h3>
                );
              }
              return (
                <p key={index} className="text-neutral-300 leading-relaxed font-light">
                  {paragraph}
                </p>
              );
            })}
          </div>

          <div className="mt-12 pt-6 border-t border-neutral-800 flex flex-wrap gap-2">
            {article.keywords.map((kw) => (
              <span
                key={kw}
                className="px-3 py-1 bg-neutral-900 border border-neutral-800 rounded-full text-xs font-mono text-neutral-400"
              >
                #{kw}
              </span>
            ))}
          </div>

          <RelatedContent
            locale={locale}
            projects={relatedProjects}
            saas={relatedSaas}
            title={isPt ? 'Projetos & SaaS Relacionados' : 'Related Projects & SaaS'}
          />
        </Container>
      </Section>
    </main>
  );
}
