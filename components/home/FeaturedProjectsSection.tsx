import { getLocale, getTranslations } from 'next-intl/server';
import { getProjects } from '../../lib/content';
import { Link } from '../../i18n/routing';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardTitle } from '../ui/card';
import { Container } from '../ui/container';
import { Section } from '../ui/section';

export async function FeaturedProjectsSection() {
  const locale = await getLocale();
  const t = await getTranslations('HomePage');
  const projects = (await getProjects(locale))
    .filter((project) => project.isFeatured)
    .slice(0, 3);

  if (projects.length === 0) return null;

  return (
    <Section padding="lg" className="border-t border-border/10">
      <Container>
        <div className="mb-12">
          <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">
            {t('projectsEyebrow')}
          </p>
          <h2 className="mb-2 text-3xl font-bold tracking-tight text-white">
            {t('projectsTitle')}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <Card
              key={project.id}
              className="flex flex-col justify-between border-border/30 bg-card"
            >
              <CardContent className="pt-6">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                    {project.categories[0]}
                  </span>
                  <span className="rounded-sm bg-primary/20 px-2 py-0.5 text-[10px] font-bold uppercase text-primary">
                    {project.status}
                  </span>
                </div>
                <CardTitle className="mb-3 text-xl text-white">{project.title}</CardTitle>
                <CardDescription className="mb-6 text-sm leading-relaxed">
                  {project.shortDescription}
                </CardDescription>
                <div className="mb-6 flex flex-wrap gap-2">
                  {project.technologies.slice(0, 3).map((technology) => (
                    <span
                      key={technology}
                      className="rounded bg-secondary px-2 py-1 text-xs text-muted-foreground"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </CardContent>
              <div className="mt-auto px-6 pb-6">
                <Button asChild variant="outline" className="w-full text-xs">
                  <Link
                    href={{
                      pathname: '/projetos/[slug]',
                      params: { slug: project.slug },
                    }}
                  >
                    {t('projectDetails')}
                  </Link>
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Button asChild variant="outline">
            <Link href="/projetos">{t('projectsViewAll')}</Link>
          </Button>
        </div>
      </Container>
    </Section>
  );
}
