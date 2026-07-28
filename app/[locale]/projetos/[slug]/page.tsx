import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { getProjectBySlug, getProjects } from '../../../../lib/content';
import { getArticles } from '../../../../lib/blog';
import { Container } from '../../../../components/ui/container';
import { Section } from '../../../../components/ui/section';
import { Button } from '../../../../components/ui/button';
import { Link } from '../../../../i18n/routing';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { getLocalizedUrl } from '../../../../lib/site-url';
import { notFound } from 'next/navigation';
import { getBreadcrumbSchema } from '../../../../lib/json-ld';
import { RelatedContent } from '../../../../components/seo/RelatedContent';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = await getProjectBySlug(slug, locale);

  if (!project) return {};

  const href = { pathname: '/projetos/[slug]' as const, params: { slug } };
  const canonical = getLocalizedUrl(locale, href);
  const title = `${project.title} | Projeto Técnico | TONYLABS`;

  return {
    title,
    description: project.shortDescription,
    alternates: {
      canonical,
      languages: {
        'pt-BR': getLocalizedUrl('pt', href),
        'en': getLocalizedUrl('en', href),
      },
    },
    openGraph: {
      title,
      description: project.shortDescription,
      url: canonical,
    },
    keywords: project.technologies,
  };
}

const GithubIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export async function generateStaticParams() {
  const locales = ['en', 'pt'];
  const params: { locale: string; slug: string }[] = [];

  for (const locale of locales) {
    const projects = await getProjects(locale);
    for (const project of projects) {
      params.push({
        locale,
        slug: project.slug,
      });
    }
  }

  return params;
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const project = await getProjectBySlug(slug, locale);
  const t = await getTranslations('ProjectsPage');

  if (!project) notFound();

  const allArticles = await getArticles(locale);
  const relatedArticles = allArticles.filter(a =>
    a.relatedProjects?.includes(project.slug) ||
    a.keywords.some(k => project.technologies.includes(k))
  );

  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: `/${locale}` },
    { name: 'Projetos', url: `/${locale}/projetos` },
    { name: project.title, url: `/${locale}/projetos/${project.slug}` },
  ]);

  return (
    <main className="min-h-screen text-white bg-background pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      <Section padding="sm" className="border-b border-border/10 pb-8 bg-card/10">
        <Container>
          <Link
            href="/projetos"
            className="inline-flex items-center text-xs font-mono text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t('backLink')}
          </Link>

          <div className="flex flex-wrap items-center gap-4 mb-4">
            <span className="text-primary text-xs font-bold tracking-widest uppercase">
              {project.categories.join(' // ')}
            </span>
            <span className={`px-2.5 py-0.5 text-[9px] font-bold rounded-sm uppercase ${project.status.toLowerCase().includes('estável') || project.status.toLowerCase().includes('stable')
              ? 'bg-[#00875a]/20 text-[#00875a]'
              : project.status.toLowerCase().includes('produção') || project.status.toLowerCase().includes('production')
                ? 'bg-primary/20 text-primary'
                : 'bg-yellow-500/20 text-yellow-500'
              }`}>
              {project.status}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 text-white">
            {project.title}
          </h1>

          <p className="text-muted-foreground text-md max-w-3xl leading-relaxed">
            {project.shortDescription}
          </p>
        </Container>
      </Section>

      <Section padding="lg" className="pb-16">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 flex flex-col gap-10">
              <div>
                <p className="text-muted-foreground text-md leading-relaxed text-justify font-light">
                  {project.description}
                </p>
              </div>

              <div className="border-t border-border/10 pt-8">
                <h2 className="text-lg font-bold text-primary uppercase tracking-wider mb-4">
                  {t('problemTitle')}
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed text-justify font-light">
                  {project.problem}
                </p>
              </div>

              <div className="border-t border-border/10 pt-8">
                <h2 className="text-lg font-bold text-primary uppercase tracking-wider mb-4">
                  {t('solutionTitle')}
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed text-justify font-light">
                  {project.solution}
                </p>
              </div>

              {project.architecture && (
                <div className="border-t border-border/10 pt-8">
                  <h2 className="text-lg font-bold text-primary uppercase tracking-wider mb-4">
                    {t('architectureTitle')}
                  </h2>
                  <p className="text-muted-foreground text-sm leading-relaxed text-justify font-light">
                    {project.architecture}
                  </p>
                </div>
              )}

              {project.challenges && project.challenges.length > 0 && (
                <div className="border-t border-border/10 pt-8">
                  <h2 className="text-lg font-bold text-primary uppercase tracking-wider mb-4">
                    {t('challengesTitle')}
                  </h2>
                  <ul className="flex flex-col gap-3">
                    {project.challenges.map((challenge, idx) => (
                      <li key={idx} className="flex items-start text-sm text-muted-foreground font-light">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/80 mr-3 mt-2 shrink-0"></span>
                        {challenge}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.results && project.results.length > 0 && (
                <div className="border-t border-border/10 pt-8">
                  <h2 className="text-lg font-bold text-primary uppercase tracking-wider mb-4">
                    {t('resultsTitle')}
                  </h2>
                  <ul className="flex flex-col gap-3">
                    {project.results.map((result, idx) => (
                      <li key={idx} className="flex items-start text-sm text-muted-foreground font-light">
                        <CheckCircle2 className="w-4 h-4 text-[#00875a] mr-3 mt-0.5 shrink-0" />
                        {result}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Right Sidebar Column */}
            <div className="flex flex-col gap-8">
              <div className="bg-card border border-border/20 rounded-2xl p-6 shadow-xl relative overflow-hidden lg:sticky lg:top-24">
                <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-bl-full pointer-events-none" />

                <h3 className="text-sm font-bold text-white tracking-wider uppercase mb-6 pb-2 border-b border-border/20">
                  {t('metaTitle')}
                </h3>

                <div className="flex flex-col gap-5 text-xs mb-8">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground uppercase tracking-widest">{t('statusLabel')}</span>
                    <span className="text-white font-mono font-semibold">{project.status}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground uppercase tracking-widest">{t('categoryLabel')}</span>
                    <span className="text-white font-semibold">{project.categories.join(', ')}</span>
                  </div>
                </div>

                <div className="mb-8">
                  <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest block mb-4">
                    {t('techStack')}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1.5 bg-background border border-border/50 rounded-lg text-[10px] font-semibold text-muted-foreground hover:border-primary/50 hover:text-white transition-all cursor-default"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  {project.repositoryUrl && (
                    <Button asChild variant="outline" className="w-full text-xs hover:bg-primary hover:text-black transition-colors">
                      <a href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">
                        <GithubIcon className="w-4 h-4 mr-2" />
                        {t('githubLink')}
                      </a>
                    </Button>
                  )}
                  {project.demoUrl && (
                    <Button asChild className="w-full text-xs shadow-lg shadow-primary/10">
                      <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                        <ArrowUpRight className="w-4 h-4 mr-2" />
                        {t('demoLink')}
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>

          <RelatedContent locale={locale} articles={relatedArticles} />
        </Container>
      </Section>

      <Section padding="lg" className="bg-card/20 border-t border-border/10">
        <Container className="max-w-4xl">
          <div className="bg-gradient-to-r from-primary/10 via-card to-background border border-primary/20 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
            <div className="flex-1 text-center md:text-left z-10">
              <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">
                {t('ctaTitle')}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-lg">
                {t('ctaText')}
              </p>
            </div>
            <div className="z-10">
              <Button asChild size="lg" className="shadow-lg shadow-primary/20 whitespace-nowrap">
                <Link href="/contato">
                  {t('ctaButton')}
                </Link>
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
