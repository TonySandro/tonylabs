import { ArrowRight, Box, Layers3, Server } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { Project } from '../../lib/content';
import { Link } from '../../i18n/routing';
import { Button } from '../ui/button';
import { Container } from '../ui/container';
import { Section } from '../ui/section';

const icons = [Server, Layers3, Box];

export function FeaturedProjectsSection({ projects }: { projects: Project[] }) {
  const t = useTranslations('HomePage');

  return (
    <Section className="border-y border-white/[0.06] bg-white/[0.012]">
      <Container>
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow mb-4">{t('projectsEyebrow')}</p>
            <h2 className="text-balance text-3xl font-bold tracking-[-0.035em] text-white sm:text-4xl">{t('projectsTitle')}</h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground">{t('projectsDescription')}</p>
          </div>
          <Button asChild variant="outline" className="w-full shrink-0 sm:w-auto">
            <Link href="/projetos">{t('viewAllProjects')} <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>

        {projects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-12 text-center text-sm text-muted-foreground">{t('projectsEmpty')}</div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-12">
            {projects.slice(0, 3).map((project, index) => {
              const Icon = icons[index % icons.length];
              return (
                <article key={project.id} className={`${index === 0 ? 'lg:col-span-6' : 'lg:col-span-3'} group relative flex min-h-[23rem] flex-col overflow-hidden rounded-[1.5rem] border border-border/65 bg-card/75 p-6 transition-all hover:-translate-y-1 hover:border-primary/30 sm:p-7`}>
                  <div className="absolute right-0 top-0 h-44 w-44 translate-x-16 -translate-y-16 rounded-full bg-primary/[0.055] blur-2xl transition-colors group-hover:bg-primary/[0.09]" aria-hidden="true" />
                  <div className="relative flex items-center justify-between gap-4">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-border bg-background text-primary"><Icon className="h-5 w-5" /></span>
                    <span className="rounded-full border border-emerald-400/15 bg-emerald-400/[0.06] px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-widest text-emerald-300">{project.status}</span>
                  </div>
                  <div className="relative mt-auto pt-16">
                    <p className="mb-3 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-primary">{project.categories.join(' · ')}</p>
                    <h3 className={`${index === 0 ? 'text-3xl' : 'text-2xl'} text-balance font-bold tracking-[-0.035em] text-white`}>{project.title}</h3>
                    <p className="mt-4 line-clamp-3 text-sm leading-6 text-muted-foreground">{project.shortDescription}</p>
                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 4).map((technology) => (
                        <span key={technology} className="rounded-md border border-border/70 bg-background/70 px-2 py-1 font-mono text-[9px] text-muted-foreground">{technology}</span>
                      ))}
                    </div>
                    <Link href={{ pathname: '/projetos/[slug]', params: { slug: project.slug } }} className="mt-7 inline-flex items-center text-sm font-semibold text-white transition-colors hover:text-primary">
                      {t('viewCaseStudy')} <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </Container>
    </Section>
  );
}
