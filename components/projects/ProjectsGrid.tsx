"use client";

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Card, CardTitle, CardDescription, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Link } from '../../i18n/routing';
import type { Project } from '../../lib/content';
import { ArrowRight, Server, Layers, Terminal } from 'lucide-react';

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

    const categoriesLower = project.categories.map((c) => c.toLowerCase());

    if (activeFilter === 'backend') {
      return categoriesLower.includes('backend');
    }
    if (activeFilter === 'devops') {
      return categoriesLower.includes('devops') || categoriesLower.includes('nuvem') || categoriesLower.includes('cloud') || categoriesLower.includes('infraestrutura') || categoriesLower.includes('infrastructure');
    }
    if (activeFilter === 'systems') {
      return categoriesLower.includes('sistemas distribuídos') || categoriesLower.includes('distributed systems') || categoriesLower.includes('infra');
    }
    return true;
  });

  const getIconForProject = (slug: string) => {
    if (slug.includes('gateway')) return <Server className="w-5 h-5 text-primary" />;
    if (slug.includes('operator') || slug.includes('afili') || slug.includes('extension')) return <Layers className="w-5 h-5 text-primary" />;
    return <Terminal className="w-5 h-5 text-primary" />;
  };

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {filters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => setActiveFilter(filter.id)}
            className={`px-5 py-2 text-xs font-semibold uppercase tracking-wider rounded-full border transition-all duration-300 ${activeFilter === filter.id
              ? 'bg-primary text-black border-primary shadow-[0_0_12px_rgba(0,180,216,0.3)]'
              : 'bg-card border-border/30 text-muted-foreground hover:border-primary/50 hover:text-white'
              }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project) => (
          <Card
            key={project.id}
            className="bg-card border-border/20 flex flex-col justify-between hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 shadow-xl"
          >
            <CardContent className="pt-6">

              <div className="flex justify-between items-center mb-5">
                <div className="flex items-center gap-2">
                  {getIconForProject(project.slug)}
                  <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">
                    {project.categories.join(' // ')}
                  </span>
                </div>

                <span className={`px-2 py-0.5 text-[9px] font-bold rounded-sm uppercase ${project.status.toLowerCase().includes('estável') || project.status.toLowerCase().includes('stable')
                  ? 'bg-[#00875a]/20 text-[#00875a]'
                  : project.status.toLowerCase().includes('produção') || project.status.toLowerCase().includes('production')
                    ? 'bg-primary/20 text-primary'
                    : 'bg-yellow-500/20 text-yellow-500'
                  }`}>
                  {project.status}
                </span>
              </div>

              <CardTitle className="text-xl text-white mb-3 tracking-tight">
                {project.title}
              </CardTitle>

              <CardDescription className="text-sm text-muted-foreground mb-6 leading-relaxed min-h-[72px]">
                {project.shortDescription}
              </CardDescription>

              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="text-[9px] uppercase tracking-wider font-mono font-bold px-2 py-0.5 bg-background border border-border/50 rounded text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 4 && (
                  <span className="text-[9px] uppercase tracking-wider font-mono font-bold px-2 py-0.5 bg-background border border-border/50 rounded text-muted-foreground/60">
                    +{project.technologies.length - 4}
                  </span>
                )}
              </div>

            </CardContent>

            <div className="px-6 pb-6 mt-auto">
              <Button asChild variant="outline" className="w-full text-xs hover:bg-primary hover:text-black transition-colors duration-300">
                <Link href={{ pathname: '/projetos/[slug]', params: { slug: project.slug } }}>
                  {t('demoLink')} <ArrowRight className="ml-2 w-3.5 h-3.5" />
                </Link>
              </Button>
            </div>

          </Card>
        ))}
      </div>

    </div>
  );
}
