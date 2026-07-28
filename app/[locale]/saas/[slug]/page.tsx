import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { getSaaSProductBySlug, getSaaSProducts } from '../../../../lib/content';
import { getArticles } from '../../../../lib/blog';
import { Container } from '../../../../components/ui/container';
import { Section } from '../../../../components/ui/section';
import { Button } from '../../../../components/ui/button';
import { Link } from '../../../../i18n/routing';
import { ArrowLeft, ArrowUpRight, CheckCircle2, ShieldAlert, Sparkles, Target, Zap } from 'lucide-react';
import { getLocalizedUrl } from '../../../../lib/site-url';
import { notFound } from 'next/navigation';
import { getSoftwareApplicationSchema, getBreadcrumbSchema } from '../../../../lib/json-ld';
import { RelatedContent } from '../../../../components/seo/RelatedContent';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const product = await getSaaSProductBySlug(slug, locale);

  if (!product) return {};

  const href = { pathname: '/saas/[slug]' as const, params: { slug } };
  const canonical = getLocalizedUrl(locale, href);
  const title = `${product.name} | Solução SaaS | TONYLABS`;

  return {
    title,
    description: product.shortDescription,
    alternates: {
      canonical,
      languages: {
        'pt-BR': getLocalizedUrl('pt', href),
        'en': getLocalizedUrl('en', href),
      },
    },
    openGraph: {
      title,
      description: product.shortDescription,
      url: canonical,
    },
  };
}

export async function generateStaticParams() {
  const locales = ['en', 'pt'];
  const params: { locale: string; slug: string }[] = [];

  for (const locale of locales) {
    const products = await getSaaSProducts(locale);
    for (const product of products) {
      params.push({
        locale,
        slug: product.slug,
      });
    }
  }

  return params;
}

export default async function SaaSProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const product = await getSaaSProductBySlug(slug, locale);
  const t = await getTranslations('SaaSPage');

  if (!product) notFound();

  const isActive = product.status.toLowerCase() === 'active';
  const allArticles = await getArticles(locale);
  const relatedArticles = allArticles.filter(a => a.relatedSaas?.includes(product.slug));

  const softwareSchema = getSoftwareApplicationSchema(product);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: `/${locale}` },
    { name: 'SaaS', url: `/${locale}/saas` },
    { name: product.name, url: `/${locale}/saas/${product.slug}` },
  ]);

  return (
    <main className="min-h-screen text-white bg-background pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />

      <Section padding="sm" className="border-b border-border/10 pb-8 bg-card/10">
        <Container>
          <Link
            href="/saas"
            className="inline-flex items-center text-xs font-mono text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t('backToCatalog')}
          </Link>

          <div className="flex flex-wrap items-center gap-4 mb-4">
            <span className="text-primary text-xs font-bold tracking-widest uppercase">
              {locale === 'pt' ? 'PRODUTO SAAS' : 'SAAS PRODUCT'}
            </span>
            <span className={`px-2.5 py-0.5 text-[9px] font-bold rounded-sm uppercase ${isActive
              ? 'bg-[#00875a]/20 text-[#00875a] border border-[#00875a]/30'
              : 'bg-yellow-500/20 text-yellow-500 border border-yellow-500/30'
              }`}>
              {isActive ? t('statusActive') : t('statusBeta')}
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 text-white">
            {product.name}
          </h1>

          <p className="text-muted-foreground text-md max-w-3xl leading-relaxed">
            {product.shortDescription}
          </p>
        </Container>
      </Section>

      <Section padding="lg" className="pb-16">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 flex flex-col gap-10">
              <div>
                <p className="text-muted-foreground text-md leading-relaxed text-justify font-light">
                  {product.description}
                </p>
              </div>

              <div className="border-t border-border/10 pt-8">
                <h2 className="text-lg font-bold text-primary uppercase tracking-wider mb-4 flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-primary" />
                  {t('problemTitle')}
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed text-justify font-light">
                  {product.problem}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-border/10 pt-8">
                <div>
                  <h2 className="text-lg font-bold text-primary uppercase tracking-wider mb-4 flex items-center gap-2">
                    <Target className="w-5 h-5 text-primary" />
                    {t('targetAudienceTitle')}
                  </h2>
                  <ul className="flex flex-col gap-3">
                    {product.targetAudience.map((audience, idx) => (
                      <li key={idx} className="flex items-center text-sm text-muted-foreground font-light">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/80 mr-3 shrink-0"></span>
                        {audience}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h2 className="text-lg font-bold text-primary uppercase tracking-wider mb-4 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    {t('benefitsTitle')}
                  </h2>
                  <ul className="flex flex-col gap-3">
                    {product.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start text-sm text-muted-foreground font-light">
                        <CheckCircle2 className="w-4 h-4 text-[#00875a] mr-3 mt-0.5 shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="border-t border-border/10 pt-8">
                <h2 className="text-lg font-bold text-primary uppercase tracking-wider mb-6 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  {t('featuresTitle')}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {product.features.map((feature, idx) => (
                    <div key={idx} className="p-5 bg-card/40 border border-border/20 rounded-xl hover:border-primary/30 transition-all duration-300">
                      <h3 className="text-sm font-bold text-white mb-2 flex items-center gap-2">
                        <Zap className="w-4 h-4 text-primary" />
                        {feature.title}
                      </h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <div className="bg-card border border-border/20 rounded-2xl p-6 shadow-xl relative overflow-hidden sticky top-24">
                <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-bl-full pointer-events-none" />

                <h3 className="text-sm font-bold text-white tracking-wider uppercase mb-6 pb-2 border-b border-border/20">
                  {locale === 'pt' ? 'Detalhes do SaaS' : 'SaaS Details'}
                </h3>

                <div className="flex flex-col gap-5 text-xs mb-8">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground uppercase tracking-widest">{locale === 'pt' ? 'Status' : 'Status'}</span>
                    <span className="text-white font-mono font-semibold">
                      {isActive ? t('statusActive') : t('statusBeta')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground uppercase tracking-widest">{locale === 'pt' ? 'Website' : 'Website'}</span>
                    <a
                      href={product.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline font-semibold"
                    >
                      {product.officialUrl.replace('https://', '').replace('/', '')}
                    </a>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <Button asChild className="w-full text-xs shadow-lg shadow-primary/20 h-11">
                    <a href={product.ctaUrl} target="_blank" rel="noopener noreferrer">
                      <ArrowUpRight className="w-4 h-4 mr-2" />
                      {product.ctaLabel}
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <RelatedContent locale={locale} articles={relatedArticles} />
        </Container>
      </Section>

      <Section padding="lg" className="bg-card/20 border-t border-border/10">
        <Container className="max-w-4xl">
          <div className="bg-gradient-to-r from-primary/10 via-card to-background border border-primary/20 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
            <div className="flex-1 text-center md:text-left z-10">
              <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">
                {t('ctaTitle')}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-lg">
                {t('ctaText')}
              </p>
            </div>

            <div className="z-10">
              <Button asChild size="lg" className="shadow-lg shadow-primary/20 whitespace-nowrap">
                <Link href="/contato">
                  {t('ctaButton')}
                </Link>
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
