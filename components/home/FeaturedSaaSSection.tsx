import { useTranslations } from 'next-intl';
import { Container } from '../ui/container';
import { Section } from '../ui/section';
import { Button } from '../ui/button';
import { ArrowRight } from 'lucide-react';

export function FeaturedSaaSSection() {
  const t = useTranslations('HomePage');

  return (
    <Section padding="lg" className="border-t border-border/10">
      <Container>

        <div className="mb-16">
          <p className="text-primary text-xs font-bold tracking-widest uppercase mb-2">02 / PORTFOLIO & SAAS</p>
          <h2 className="text-3xl font-bold tracking-tight text-white mb-2">{t('saasTitle')}</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest">FLAGSHIP SAAS PRODUCT</span>
              <span className="px-2 py-0.5 bg-[#00875a]/20 text-[#00875a] text-[10px] font-bold rounded-sm uppercase">LIVE & SCALING</span>
            </div>

            <h3 className="text-4xl font-bold text-white mb-6">NPP Avalia</h3>

            <p className="text-muted-foreground text-sm leading-relaxed mb-8 max-w-md">
              A comprehensive digital platform for psychopedagogical and neuropsychopedagogical assessment. NPP Avalia digitizes complex diagnostic workflows, automates assessment scoring, and generates immediate cognitive reports, helping hundreds of specialists across Brazil scale their clinical operations.
            </p>

            <div className="flex gap-8 mb-10">
              <div>
                <p className="text-2xl font-bold text-white">12,400+</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Assessments Run</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">1,500+</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Clinical Users</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">99.99%</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Uptime on AWS</p>
              </div>
            </div>

            <Button asChild className="w-full sm:w-auto h-12 text-sm px-8">
              <a href="https://nppavalia.com.br/" target="_blank" rel="noopener noreferrer">
                Visit nppavalia.com.br <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </Button>
          </div>

          <div className="bg-card border border-border/40 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
            <div className="flex justify-between items-center mb-8 border-b border-border/40 pb-4">
              <h4 className="text-sm font-bold text-white">NPP Avalia Diagnostic Suite</h4>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#00875a]"></span>
                <span className="text-[10px] text-muted-foreground">System Online</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div className="col-span-1 border-r border-border/40 pr-6">
                <div className="mb-6">
                  <p className="text-xs font-bold text-white mb-1">Attention Test</p>
                  <p className="text-[10px] text-primary">Active Battery</p>
                </div>
                <div>
                  <p className="text-xs font-bold text-muted-foreground mb-1">Memory Matrix</p>
                  <p className="text-[10px] text-muted-foreground/50">Completed</p>
                </div>
              </div>

              <div className="col-span-2">
                <p className="text-xs font-bold text-white mb-6">Patient Cognitive Performance Index</p>

                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-4">
                    <p className="text-[10px] text-muted-foreground w-12">Visual</p>
                    <div className="flex-1 h-1.5 bg-background rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full w-[84%]"></div>
                    </div>
                    <p className="text-[10px] text-primary w-6 text-right">84%</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <p className="text-[10px] text-muted-foreground w-12">Focus</p>
                    <div className="flex-1 h-1.5 bg-background rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full w-[92%]"></div>
                    </div>
                    <p className="text-[10px] text-primary w-6 text-right">92%</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <p className="text-[10px] text-muted-foreground w-12">Memory</p>
                    <div className="flex-1 h-1.5 bg-background rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full w-[71%]"></div>
                    </div>
                    <p className="text-[10px] text-primary w-6 text-right">71%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </Container>
    </Section>
  );
}
