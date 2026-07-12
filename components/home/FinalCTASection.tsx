import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '../../i18n/routing';
import { Button } from '../ui/button';
import { Container } from '../ui/container';
import { Section } from '../ui/section';
import { GithubIcon, LinkedinIcon } from '../ui/social-icons';

export function FinalCTASection() {
  const t = useTranslations('HomePage');

  return (
    <Section className="pt-6 md:pt-10">
      <Container>
        <div className="relative overflow-hidden rounded-[1.75rem] border border-border/70 bg-card p-7 sm:p-10 lg:p-14">
          <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-primary/[0.08] blur-3xl" aria-hidden="true" />
          <div className="relative grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
            <div>
              <p className="eyebrow mb-5">{t('finalEyebrow')}</p>
              <h2 className="text-balance max-w-2xl text-3xl font-bold tracking-[-0.04em] text-white sm:text-5xl">{t('finalCtaTitle')}</h2>
              <p className="mt-5 max-w-xl text-pretty text-sm leading-7 text-muted-foreground sm:text-base">{t('finalCtaDescription')}</p>
              <Button asChild size="lg" className="mt-8 w-full sm:w-auto">
                <Link href="/contato">{t('finalCtaButton')} <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
            <div className="border-t border-border/60 pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">{t('finalSideLabel')}</p>
              <a href="https://www.linkedin.com/in/tony-duarte" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between border-t border-border/60 py-4 text-sm text-white"><span className="flex items-center gap-3"><LinkedinIcon className="h-4 w-4 text-primary" /> LinkedIn</span><ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary" /></a>
              <a href="https://github.com/TonySandro" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between border-y border-border/60 py-4 text-sm text-white"><span className="flex items-center gap-3"><GithubIcon className="h-4 w-4 text-primary" /> GitHub</span><ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary" /></a>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
