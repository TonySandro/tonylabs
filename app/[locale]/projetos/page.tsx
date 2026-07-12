import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { getProjects } from '../../../lib/content';
import { Container } from '../../../components/ui/container';
import { Section } from '../../../components/ui/section';
import { Button } from '../../../components/ui/button';
import { Link } from '../../../i18n/routing';
import { ProjectsGrid } from '../../../components/projects/ProjectsGrid';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://tonylabs.dev';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isPt = locale === 'pt';

  const title = isPt ? 'Projetos de Engenharia' : 'Engineering Projects';
  const description = isPt
    ? 'Exploração de desafios reais de engenharia de software, desenvolvimento de infraestrutura e arquitetura de sistemas distribuídos.'
    : 'Exploration of real-world software engineering challenges, infrastructure development, and distributed systems architecture.';

  return {
    title,
    description,
    alternates: {
      canonical: `${BASE_URL}/${locale}/projetos`,
      languages: {
        'pt-BR': `${BASE_URL}/pt/projetos`,
        'en': `${BASE_URL}/en/projetos`,
      },
    },
    openGraph: {
      title: `${title} | Tony Sandro`,
      description,
      url: `${BASE_URL}/${locale}/projetos`,
    },
  };
}


export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const projects = await getProjects(locale);
  const t = await getTranslations('ProjectsPage');

  return (
    <main className="min-h-screen text-white">

      <Section padding="lg" className="relative overflow-hidden border-b border-white/[0.06]">
        <div className="grid-surface absolute inset-0 opacity-60" aria-hidden="true" />
        <Container className="relative max-w-4xl text-center">
          <span className="eyebrow mb-5">
            {locale === 'pt' ? 'PORTFÓLIO TÉCNICO' : 'TECHNICAL PORTFOLIO'}
          </span>
          <h1 className="text-balance text-4xl font-extrabold tracking-[-0.045em] text-white md:text-6xl">
            {t('title')}
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-pretty text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
            {t('subtitle')}
          </p>
        </Container>
      </Section>

      <Section padding="lg">
        <Container>
          <ProjectsGrid projects={projects} />
        </Container>
      </Section>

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
