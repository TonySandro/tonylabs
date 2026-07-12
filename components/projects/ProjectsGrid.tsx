"use client";

import { useState } from 'react';
import { ArrowRight, Layers3, Server, TerminalSquare } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { Project } from '../../lib/content';
import { Link } from '../../i18n/routing';

export function ProjectsGrid({ projects }: { projects: Project[] }) {
  const t = useTranslations('ProjectsPage');
  const [activeFilter, setActiveFilter] = useState<'all' | 'backend' | 'devops' | 'systems'>('all');
  const filters = [
    { id: 'all', label: t('filterAll') },
    { id: 'backend', label: t('filterBackend') },
    { id: 'devops', label: t('filterDevOps') },
    { id: 'systems', label: t('filterSystems') },
  ] as const;

  const filteredProjects = projects.filter((project) => {
    if (activeFilter === 'all') return true;
    const categories = project.categories.map((category) => category.toLocaleLowerCase());
    if (activeFilter === 'backend') return categories.includes('backend');
    if (activeFilter === 'devops') return categories.some((category) => ['devops', 'nuvem', 'cloud', 'infraestrutura', 'infrastructure'].includes(category));
    return categories.some((category) => ['sistemas distribuídos', 'distributed systems', 'infra'].includes(category));
  });

  const getIcon = (slug: string) => slug.includes('gateway') ? Server : slug.includes('operator') ? Layers3 : TerminalSquare;

  return (
    <div>
      <div className="mb-10 flex flex-col gap-4 border-b border-border/60 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label={t('filtersLabel')}>
          {filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id)}
              aria-pressed={activeFilter === filter.id}
              className={`rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors ${activeFilter === filter.id ? 'border-primary bg-primary text-primary-foreground' : 'border-border/70 bg-white/[0.02] text-muted-foreground hover:border-primary/30 hover:text-white'}`}
            >
              {filter.label}
            </button>
          ))}
        </div>
        <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">{filteredProjects.length.toString().padStart(2, '0')} / {projects.length.toString().padStart(2, '0')}</p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project, index) => {
          const Icon = getIcon(project.slug);
          return (
            <article key={project.id} className="group flex min-h-[25rem] flex-col rounded-[1.4rem] border border-border/65 bg-card/75 p-6 transition-all hover:-translate-y-1 hover:border-primary/30">
              <div className="flex items-center justify-between gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-border bg-background text-primary"><Icon className="h-5 w-5" /></span>
                <span className="rounded-full border border-emerald-400/15 bg-emerald-400/[0.06] px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-widest text-emerald-300">{project.status}</span>
              </div>

              <div className="mt-auto pt-12">
                <p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-primary">0{index + 1} / {project.categories.join(' · ')}</p>
                <h2 className="mt-3 text-2xl font-bold tracking-[-0.035em] text-white">{project.title}</h2>
                <p className="mt-4 line-clamp-3 text-sm leading-6 text-muted-foreground">{project.shortDescription}</p>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 4).map((technology) => <span key={technology} className="rounded-md border border-border/65 bg-background/70 px-2 py-1 font-mono text-[9px] text-muted-foreground">{technology}</span>)}
                </div>
                <Link href={{ pathname: '/projetos/[slug]', params: { slug: project.slug } }} className="mt-7 flex items-center justify-between border-t border-border/60 pt-5 text-sm font-semibold text-white transition-colors hover:text-primary">
                  {t('demoLink')} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
