import { BrainCircuit, Cloud, Code2, Combine, Layers3, Rocket, Server } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { Profile } from '../../lib/content';
import { Container } from '../ui/container';
import { Section } from '../ui/section';

const icons = [Server, Layers3, Combine, Cloud, BrainCircuit, Rocket, Code2];

export function HighlightsSection({ profile }: { profile: Profile | null }) {
  const t = useTranslations('HomePage');
  if (!profile?.specialties.length) return null;

  return (
    <Section className="relative">
      <Container>
        <div className="mb-12 grid gap-5 md:grid-cols-[0.9fr_1.1fr] md:items-end">
          <div>
            <p className="eyebrow mb-4">{t('highlightsEyebrow')}</p>
            <h2 className="text-balance text-3xl font-bold tracking-[-0.035em] text-white sm:text-4xl">{t('highlightsTitle')}</h2>
          </div>
          <p className="text-pretty max-w-xl text-sm leading-7 text-muted-foreground md:justify-self-end md:text-base">{t('highlightsDescription')}</p>
        </div>

        <div className="grid overflow-hidden rounded-[1.5rem] border border-border/60 bg-border/60 sm:grid-cols-2 lg:grid-cols-3">
          {profile.specialties.map((specialty, index) => {
            const Icon = icons[index % icons.length];
            return (
              <article key={specialty} className="group relative min-h-52 bg-background p-6 transition-colors hover:bg-card/95 sm:p-7">
                <div className="mb-10 flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl border border-primary/20 bg-primary/[0.07] text-primary transition-transform group-hover:-translate-y-0.5"><Icon className="h-5 w-5" /></span>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground">0{index + 1}</span>
                </div>
                <h3 className="text-lg font-semibold tracking-[-0.02em] text-white">{specialty}</h3>
                <p className="mt-3 max-w-xs text-xs leading-5 text-muted-foreground">{t('highlightCardText')}</p>
              </article>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
