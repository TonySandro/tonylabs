import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { getProjectBySlug, getProjects } from '../../../../lib/content';
import { Container } from '../../../../components/ui/container';
import { Section } from '../../../../components/ui/section';
import { Button } from '../../../../components/ui/button';
import { Link } from '../../../../i18n/routing';
import { ArrowLeft, ArrowUpRight, CheckCircle2, ShieldAlert } from 'lucide-react';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://tonylabs.dev';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = await getProjectBySlug(slug, locale);

  if (!project) return {};

  return {
    title: project.title,
    description: project.shortDescription,
    alternates: {
      canonical: `${BASE_URL}/${locale}/projetos/${slug}`,
      languages: {
        'pt-BR': `${BASE_URL}/pt/projetos/${slug}`,
        'en': `${BASE_URL}/en/projetos/${slug}`,
      },
    },
    openGraph: {
      title: `${project.title} | Tony Sandro`,
      description: project.shortDescription,
      url: `${BASE_URL}/${locale}/projetos/${slug}`,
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

  if (!project) {
    return (
      <main className="min-h-screen text-white bg-background flex flex-col items-center justify-center pt-20">
        <ShieldAlert className="w-16 h-16 text-red-500 mb-4" />
        <h1 className="text-2xl font-bold mb-4">Project Not Found</h1>
        <Button asChild>
          <Link href="/projetos">Back to Projects</Link>
        </Button>
      </main>
    );
  }

  return (
    <main className="min-h-screen text-white">

      <Section padding="default" className="relative overflow-hidden border-b border-white/[0.06] bg-white/[0.012]">
        <div className="grid-surface absolute inset-0 opacity-50" aria-hidden="true" />
        <Container className="relative">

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

          <h1 className="text-balance mb-5 text-4xl font-extrabold tracking-[-0.045em] text-white md:text-6xl">
            {project.title}
          </h1>

          <p className="text-muted-foreground text-md max-w-3xl leading-relaxed">
            {project.shortDescription}
          </p>

        </Container>
      </Section>

      <Section padding="lg" className="pb-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            <div className="lg:col-span-2 flex flex-col gap-10">

              <div>
                <p className="text-pretty text-base leading-8 text-muted-foreground">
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
                  <p className="text-pretty text-sm leading-7 text-muted-foreground">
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

            {/* Right Sidebar Column (Meta Card) */}
            <div className="flex flex-col gap-8">

              {/* Meta Card Box */}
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

                {/* Tech Stack List */}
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

                {/* Direct Repository / Demo Actions */}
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
        </Container>
      </Section>

      {/* Bottom CTA Section */}
      <Section padding="lg" className="border-t border-white/[0.06] bg-white/[0.015]">
        <Container className="max-w-4xl">
          <div className="glass-panel relative flex flex-col items-center justify-between gap-8 overflow-hidden rounded-[1.5rem] border border-primary/20 p-8 md:flex-row md:p-12">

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
