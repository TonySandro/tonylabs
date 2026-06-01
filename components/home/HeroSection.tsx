import { useTranslations } from 'next-intl';
import { Link } from '../../i18n/routing';
import { Button } from '../ui/button';
import { Container } from '../ui/container';
import { Section } from '../ui/section';
import type { Profile } from '../../lib/content';

export function HeroSection({ profile }: { profile: Profile | null }) {
  const t = useTranslations('HomePage');

  if (!profile) return null;

  return (
    <Section padding="lg" className="relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-[120px] pointer-events-none" />

      <Container className="relative z-10 flex flex-col items-center justify-center text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-medium mb-8">
          {profile.primaryRole} & {profile.secondaryRole}
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-foreground via-foreground/90 to-muted-foreground mb-6 max-w-4xl">
          {profile.headline}
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 font-light leading-relaxed">
          {profile.summary}
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link href="/projetos">{t('heroPrimaryCta')}</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
            <Link href="/saas">{t('heroSecondaryCta')}</Link>
          </Button>
        </div>
      </Container>
    </Section>
  );
}
