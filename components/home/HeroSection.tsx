import { useTranslations } from 'next-intl';
import { Link } from '../../i18n/routing';
import { Button } from '../ui/button';
import { Container } from '../ui/container';
import { Section } from '../ui/section';
import type { Profile } from '../../lib/content';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

export function HeroSection({ profile }: { profile: Profile | null }) {
  const t = useTranslations('HomePage');

  if (!profile) return null;

  return (
    <Section padding="lg" className="relative overflow-hidden pt-24 pb-32">
      <Container className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="flex flex-col items-start text-left">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase mb-8">
            {profile.displayName.toUpperCase()} // {profile.primaryRole.toUpperCase()} & {profile.secondaryRole.toUpperCase()}
          </div>

          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            Building scalable software, SaaS platforms, and AI systems.
          </h1>

          <p className="text-lg text-muted-foreground mb-10 leading-relaxed max-w-xl">
            Specializing in high-performance backends, clean microservices, modern cloud architecture, applied artificial intelligence, and end-to-end SaaS engineering.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="/projetos">
                {t('heroPrimaryCta')} <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
              <Link href="/saas">{t('heroSecondaryCta')}</Link>
            </Button>
          </div>
        </div>

        <div className="hidden lg:flex justify-center items-center">
          <div className="w-[400px] h-[400px] rounded-full overflow-hidden border border-primary/20 relative shadow-2xl group hover:border-primary/50 transition-all duration-500">
            <Image 
              src="/avatar.jpg" 
              alt={profile.displayName} 
              width={400}
              height={400}
              priority
              className="w-full h-full object-cover grayscale contrast-[1.10] hover:grayscale-0 transition-all duration-700 ease-in-out scale-105 hover:scale-100"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
