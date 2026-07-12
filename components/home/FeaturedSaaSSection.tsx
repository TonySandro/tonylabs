import { ArrowRight, ArrowUpRight, Check, LayoutDashboard, Sparkles } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { SaaSProduct } from '../../lib/content';
import { Link } from '../../i18n/routing';
import { Button } from '../ui/button';
import { Container } from '../ui/container';
import { Section } from '../ui/section';

export function FeaturedSaaSSection({ product }: { product: SaaSProduct | null }) {
  const t = useTranslations('HomePage');
  if (!product) return null;

  return (
    <Section>
      <Container>
        <div className="overflow-hidden rounded-[1.75rem] border border-primary/20 bg-gradient-to-br from-primary/[0.075] via-card/85 to-background">
          <div className="grid lg:grid-cols-[0.92fr_1.08fr]">
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
              <p className="eyebrow mb-5">{t('saasEyebrow')}</p>
              <h2 className="text-balance text-3xl font-bold tracking-[-0.04em] text-white sm:text-5xl">{product.name}</h2>
              <p className="mt-5 max-w-lg text-pretty text-sm leading-7 text-muted-foreground sm:text-base">{product.description}</p>

              <div className="mt-8">
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.15em] text-white">{t('productBenefits')}</p>
                <ul className="space-y-3">
                  {product.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3 text-sm text-muted-foreground"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/10 text-primary"><Check className="h-3 w-3" /></span>{benefit}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <Link href={{ pathname: '/saas/[slug]', params: { slug: product.slug } }}>{t('viewProduct')} <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href={product.officialUrl} target="_blank" rel="noopener noreferrer">{t('visitWebsite')} <ArrowUpRight className="ml-2 h-4 w-4" /></a>
                </Button>
              </div>
            </div>

            <div className="relative min-h-[31rem] overflow-hidden border-t border-border/60 bg-[#080d13] p-5 sm:p-8 lg:border-l lg:border-t-0 lg:p-10">
              <div className="grid-surface absolute inset-0 opacity-60" aria-hidden="true" />
              <div className="glass-panel relative mx-auto max-w-xl overflow-hidden rounded-[1.35rem] border border-white/[0.09]">
                <div className="flex items-center justify-between border-b border-border/65 px-5 py-4">
                  <div className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-primary"><Sparkles className="h-4 w-4" /></span><div><p className="text-xs font-semibold text-white">{product.name}</p><p className="text-[9px] text-muted-foreground">Product workspace</p></div></div>
                  <span className="flex items-center gap-1.5 rounded-full bg-emerald-400/[0.07] px-2 py-1 text-[9px] font-semibold uppercase tracking-wider text-emerald-300"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> Live</span>
                </div>
                <div className="grid gap-3 p-5 sm:grid-cols-2">
                  {product.features.map((feature, index) => (
                    <div key={feature.title} className={`${index === 0 ? 'sm:col-span-2' : ''} rounded-xl border border-border/60 bg-background/75 p-4`}>
                      <div className="mb-5 flex items-center justify-between"><LayoutDashboard className="h-4 w-4 text-primary" /><span className="font-mono text-[9px] text-muted-foreground">0{index + 1}</span></div>
                      <h3 className="text-sm font-semibold text-white">{feature.title}</h3>
                      <p className="mt-2 text-xs leading-5 text-muted-foreground">{feature.description}</p>
                    </div>
                  ))}
                  <div className="rounded-xl border border-primary/15 bg-primary/[0.045] p-4">
                    <p className="font-mono text-[9px] uppercase tracking-widest text-primary">Secure by design</p>
                    <div className="mt-5 space-y-2"><span className="block h-1.5 w-5/6 rounded-full bg-primary/20" /><span className="block h-1.5 w-2/3 rounded-full bg-primary/10" /><span className="block h-1.5 w-3/4 rounded-full bg-primary/10" /></div>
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
