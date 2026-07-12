import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { ArrowRight, CheckCircle2, Code2, Sparkles } from 'lucide-react';
import type { Profile } from '../../lib/content';
import { Link } from '../../i18n/routing';
import { Button } from '../ui/button';
import { Container } from '../ui/container';
import { Section } from '../ui/section';

export function HeroSection({ profile }: { profile: Profile | null }) {
  const t = useTranslations('HomePage');
  if (!profile) return null;

  return (
    <Section padding="none" className="relative overflow-hidden border-b border-white/[0.06] py-16 md:py-24 lg:py-28">
      <div className="grid-surface absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="absolute left-[12%] top-16 h-72 w-72 rounded-full bg-blue-500/[0.06] blur-3xl" aria-hidden="true" />

      <Container className="relative z-10 grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div className="max-w-3xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-1.5 text-xs font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_10px_#6ee7b7]" />
            {t('available')}
          </div>

          <p className="eyebrow mb-5">{t('heroEyebrow')}</p>
          <h1 className="text-balance max-w-4xl text-[clamp(2.75rem,7vw,5.4rem)] font-extrabold leading-[0.98] tracking-[-0.055em] text-white">
            {t('heroTitle')}
          </h1>
          <p className="text-pretty mt-7 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            {t('heroDescription')}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="/projetos">{t('heroPrimaryCta')} <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
              <Link href="/sobre">{t('viewProfile')}</Link>
            </Button>
          </div>

          <dl className="mt-12 grid max-w-2xl grid-cols-3 gap-3 border-t border-border/60 pt-7">
            <div>
              <dt className="text-[10px] leading-4 text-muted-foreground sm:text-xs">{t('experienceLabel')}</dt>
              <dd className="mt-1 text-xl font-bold text-white sm:text-2xl">7+</dd>
            </div>
            <div className="border-l border-border/60 pl-4 sm:pl-6">
              <dt className="text-[10px] leading-4 text-muted-foreground sm:text-xs">{t('specialtiesLabel')}</dt>
              <dd className="mt-1 text-xl font-bold text-white sm:text-2xl">{profile.specialties.length}</dd>
            </div>
            <div className="border-l border-border/60 pl-4 sm:pl-6">
              <dt className="text-[10px] leading-4 text-muted-foreground sm:text-xs">{t('productsLabel')}</dt>
              <dd className="mt-1 text-xl font-bold text-white sm:text-2xl">01</dd>
            </div>
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-[30rem] lg:mr-0">
          <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-primary/16 via-blue-500/[0.06] to-transparent blur-2xl" aria-hidden="true" />
          <div className="glass-panel relative overflow-hidden rounded-[1.75rem] border border-white/[0.1] p-2.5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-secondary">
              <Image src="/avatar.jpg" alt={profile.displayName} fill priority sizes="(max-width: 1024px) 90vw, 38vw" className="object-cover object-top grayscale-[0.15] contrast-[1.04]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071018] via-transparent to-transparent" />
              <div className="absolute inset-x-4 top-4 flex items-center justify-between rounded-xl border border-white/10 bg-black/35 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/75 backdrop-blur-md">
                <span className="flex items-center gap-2"><Code2 className="h-3.5 w-3.5 text-primary" /> TonyLabs / Profile</span>
                <span className="flex items-center gap-1.5 text-emerald-300"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> Online</span>
              </div>
              <div className="absolute inset-x-5 bottom-5">
                <div className="rounded-2xl border border-white/10 bg-black/45 p-4 backdrop-blur-xl">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-lg font-bold text-white">{profile.displayName}</p>
                      <p className="mt-1 text-xs text-white/60">{profile.primaryRole} · {profile.secondaryRole}</p>
                    </div>
                    <Sparkles className="h-5 w-5 shrink-0 text-primary" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-5 -left-4 hidden items-center gap-3 rounded-2xl border border-white/[0.1] bg-[#0c141d]/95 px-4 py-3 shadow-2xl backdrop-blur-xl sm:flex">
            <CheckCircle2 className="h-5 w-5 text-primary" />
            <div><p className="text-xs font-semibold text-white">Production minded</p><p className="mt-0.5 font-mono text-[9px] uppercase tracking-widest text-muted-foreground">Scale · Security · DX</p></div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
