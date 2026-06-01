import { getTranslations } from 'next-intl/server';
import { getProjects } from '../../../lib/content';
import { Container } from '../../../components/ui/container';
import { Section } from '../../../components/ui/section';
import { Button } from '../../../components/ui/button';
import { Link } from '../../../i18n/routing';
import { ProjectsGrid } from '../../../components/projects/ProjectsGrid';

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const projects = await getProjects(locale);
  const t = await getTranslations('ProjectsPage');

  return (
    <main className="min-h-screen text-white bg-background pt-20">

      <Section padding="lg" className="border-b border-border/10 pb-12">
        <Container className="max-w-4xl text-center">
          <span className="text-primary text-xs font-bold tracking-widest uppercase mb-3 block">
            {locale === 'pt' ? 'PORTFÓLIO TÉCNICO' : 'TECHNICAL PORTFOLIO'}
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-primary/80">
            {t('title')}
          </h1>
          <p className="text-muted-foreground text-md md:text-lg leading-relaxed font-light">
            {t('subtitle')}
          </p>
        </Container>
      </Section>

      <Section padding="lg" className="pb-24">
        <Container>
          <ProjectsGrid projects={projects} />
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
