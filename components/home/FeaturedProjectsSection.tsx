import { useTranslations } from 'next-intl';
import { Container } from '../ui/container';
import { Section } from '../ui/section';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Link } from '../../i18n/routing';

export function FeaturedProjectsSection() {
  const t = useTranslations('HomePage');

  return (
    <Section padding="lg" className="border-t border-border/10">
      <Container>
        <div className="mb-12">
          <p className="text-primary text-xs font-bold tracking-widest uppercase mb-2">SELECTED ENGINEERING PROJECTS</p>
          <h2 className="text-3xl font-bold tracking-tight text-white mb-2">{t('projectsTitle')}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-card border-border/30 flex flex-col justify-between">
            <CardContent className="pt-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] text-muted-foreground uppercase tracking-widest">INFRASTRUCTURE</span>
                <span className="px-2 py-0.5 bg-[#00875a]/20 text-[#00875a] text-[10px] font-bold rounded-sm uppercase">STABLE</span>
              </div>
              <CardTitle className="text-xl text-white mb-3">Nexus API Gateway</CardTitle>
              <CardDescription className="text-sm mb-6 leading-relaxed">
                High-performance API gateway engineered in Go and Node.js. Handles 50M+ daily requests with distributed tracing, token bucket rate limiting, and dynamic routing.
              </CardDescription>
              <div className="flex gap-2 mb-6">
                <span className="text-xs px-2 py-1 rounded bg-secondary text-muted-foreground">Go</span>
                <span className="text-xs px-2 py-1 rounded bg-secondary text-muted-foreground">Redis</span>
              </div>
            </CardContent>
            <div className="px-6 pb-6 mt-auto">
              <Button variant="outline" className="w-full text-xs" disabled>
                View Architecture
              </Button>
            </div>
          </Card>

          <Card className="bg-card border-border/30 flex flex-col justify-between">
            <CardContent className="pt-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] text-muted-foreground uppercase tracking-widest">DEVOPS & CLOUD</span>
                <span className="px-2 py-0.5 bg-primary/20 text-primary text-[10px] font-bold rounded-sm uppercase">PRODUCTION</span>
              </div>
              <CardTitle className="text-xl text-white mb-3">Orion K8s Operator</CardTitle>
              <CardDescription className="text-sm mb-6 leading-relaxed">
                Custom Kubernetes operator built in Go to automate the scaling, multi-region backups, and hot failover orchestration for distributed analytical databases.
              </CardDescription>
              <div className="flex gap-2 mb-6">
                <span className="text-xs px-2 py-1 rounded bg-secondary text-muted-foreground">Go</span>
                <span className="text-xs px-2 py-1 rounded bg-secondary text-muted-foreground">Kubernetes</span>
              </div>
            </CardContent>
            <div className="px-6 pb-6 mt-auto">
              <Button variant="outline" className="w-full text-xs" disabled>
                View Repository
              </Button>
            </div>
          </Card>

          <Card className="bg-card border-border/30 flex flex-col justify-between">
            <CardContent className="pt-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] text-muted-foreground uppercase tracking-widest">DISTRIBUTED SYSTEMS</span>
                <span className="px-2 py-0.5 bg-primary/20 text-primary text-[10px] font-bold rounded-sm uppercase">BETA</span>
              </div>
              <CardTitle className="text-xl text-white mb-3">Aether Event Broker</CardTitle>
              <CardDescription className="text-sm mb-6 leading-relaxed">
                A lightweight, sub-millisecond latency distributed event broker utilizing Clean Architecture, designed for fast message replication and event sourcing.
              </CardDescription>
              <div className="flex gap-2 mb-6">
                <span className="text-xs px-2 py-1 rounded bg-secondary text-muted-foreground">TypeScript</span>
                <span className="text-xs px-2 py-1 rounded bg-secondary text-muted-foreground">Clean Arch</span>
              </div>
            </CardContent>
            <div className="px-6 pb-6 mt-auto">
              <Button variant="outline" className="w-full text-xs" disabled>
                View Source
              </Button>
            </div>
          </Card>
        </div>

        <div className="mt-8 text-center">
          <Button asChild variant="outline">
            <Link href="/projetos">Ver Todos os Projetos</Link>
          </Button>
        </div>
      </Container>
    </Section>
  );
}
