import { ArrowRight } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';
import { getFeaturedSaaS } from '../../lib/content';
import { Button } from '../ui/button';
import { Container } from '../ui/container';
import { Section } from '../ui/section';

export async function FeaturedSaaSSection() {
  const locale = await getLocale();
  const t = await getTranslations('HomePage');
  const [product] = await getFeaturedSaaS(locale);

  if (!product) return null;

  return (
    <Section padding="lg" className="border-t border-border/10">
      <Container>
        <div className="mb-16">
          <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">
            {t('saasEyebrow')}
          </p>
          <h2 className="mb-2 text-3xl font-bold tracking-tight text-white">
            {t('saasTitle')}
          </h2>
        </div>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                {t('flagshipProduct')}
              </span>
              <span className="rounded-sm bg-[#00875a]/20 px-2 py-0.5 text-[10px] font-bold uppercase text-[#00875a]">
                {t('liveAndScaling')}
              </span>
            </div>

            <h3 className="mb-6 text-4xl font-bold text-white">{product.name}</h3>
            <p className="mb-8 max-w-md text-sm leading-relaxed text-muted-foreground">
              {product.shortDescription}
            </p>

            <div className="mb-10 flex gap-8">
              <div>
                <p className="text-2xl font-bold text-white">12,400+</p>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                  {t('assessmentsRun')}
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">1,500+</p>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                  {t('clinicalUsers')}
                </p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">99.99%</p>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                  {t('uptime')}
                </p>
              </div>
            </div>

            <Button asChild className="h-12 w-full px-8 text-sm sm:w-auto">
              <a href={product.officialUrl} target="_blank" rel="noopener noreferrer">
                {product.ctaLabel} <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-card p-6 shadow-2xl">
            <div className="mb-8 flex items-center justify-between border-b border-border/40 pb-4">
              <h4 className="text-sm font-bold text-white">{t('suiteTitle')}</h4>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#00875a]" />
                <span className="text-[10px] text-muted-foreground">{t('systemOnline')}</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div className="col-span-1 border-r border-border/40 pr-6">
                <div className="mb-6">
                  <p className="mb-1 text-xs font-bold text-white">{t('attentionTest')}</p>
                  <p className="text-[10px] text-primary">{t('activeBattery')}</p>
                </div>
                <div>
                  <p className="mb-1 text-xs font-bold text-muted-foreground">
                    {t('memoryMatrix')}
                  </p>
                  <p className="text-[10px] text-muted-foreground/50">{t('completed')}</p>
                </div>
              </div>

              <div className="col-span-2">
                <p className="mb-6 text-xs font-bold text-white">{t('performanceIndex')}</p>
                <div className="flex flex-col gap-4">
                  {[
                    [t('visual'), '84%', 'w-[84%]'],
                    [t('focus'), '92%', 'w-[92%]'],
                    [t('memory'), '71%', 'w-[71%]'],
                  ].map(([label, value, width]) => (
                    <div key={label} className="flex items-center gap-4">
                      <p className="w-12 text-[10px] text-muted-foreground">{label}</p>
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-background">
                        <div className={`h-full rounded-full bg-primary ${width}`} />
                      </div>
                      <p className="w-6 text-right text-[10px] text-primary">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
