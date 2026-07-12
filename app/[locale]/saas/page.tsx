import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { getSaaSProducts } from '../../../lib/content';
import { Container } from '../../../components/ui/container';
import { Section } from '../../../components/ui/section';
import { Button } from '../../../components/ui/button';
import { Card, CardContent, CardDescription, CardTitle } from '../../../components/ui/card';
import { Link } from '../../../i18n/routing';
import { ArrowRight, Globe, Sparkles, Zap } from 'lucide-react';
import { getLocalizedUrl } from '../../../lib/site-url';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isPt = locale === 'pt';

  const title = isPt ? 'Produtos SaaS' : 'SaaS Products';
  const description = isPt
    ? 'Soluções de software prontas para uso, desenvolvidas para resolver problemas reais de negócios e otimizar processos.'
    : 'Ready-to-use software solutions, developed to solve real business problems and optimize workflows.';
  const canonical = getLocalizedUrl(locale, '/saas');

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        'pt-BR': getLocalizedUrl('pt', '/saas'),
        'en': getLocalizedUrl('en', '/saas'),
      },
    },
    openGraph: {
      title: `${title} | Tony Sandro`,
      description,
      url: canonical,
    },
  };
}


export default async function SaaSPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const products = await getSaaSProducts(locale);
  const t = await getTranslations('SaaSPage');

  return (
    <main className="min-h-screen text-white bg-background pt-20">
      <Section padding="lg" className="border-b border-border/10 pb-12">
        <Container className="max-w-4xl text-center">
          <span className="text-primary text-xs font-bold tracking-widest uppercase mb-3 block animate-pulse">
            {locale === 'pt' ? 'SOLUÇÕES SAAS' : 'SAAS SOLUTIONS'}
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-primary/80">
            {t('title')}
          </h1>
          <p className="text-muted-foreground text-md md:text-lg leading-relaxed font-light">
            {t('subtitle')}
          </p>
        </Container>
      </Section>

      <Section padding="lg" className="pb-24">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => {
              const isActive = product.status.toLowerCase() === 'active';
              return (
                <Card
                  key={product.id}
                  className="bg-card border-border/20 flex flex-col justify-between hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 shadow-xl relative overflow-hidden group"
                >
                  <CardContent className="pt-6">
                    {/* Glowing effect on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                    <div className="flex justify-between items-center mb-5 relative z-10">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                        <Sparkles className="w-5 h-5" />
                      </div>

                      <span className={`px-2 py-0.5 text-[9px] font-bold rounded-sm uppercase tracking-wider ${isActive
                        ? 'bg-[#00875a]/20 text-[#00875a] border border-[#00875a]/30'
                        : 'bg-yellow-500/20 text-yellow-500 border border-yellow-500/30'
                        }`}>
                        {isActive ? t('statusActive') : t('statusBeta')}
                      </span>
                    </div>

                    <CardTitle className="text-2xl text-white mb-3 tracking-tight relative z-10 group-hover:text-primary transition-colors">
                      {product.name}
                    </CardTitle>

                    <CardDescription className="text-sm text-muted-foreground mb-6 leading-relaxed min-h-[60px] relative z-10">
                      {product.shortDescription}
                    </CardDescription>

                    {product.benefits && (
                      <div className="space-y-2 mb-6 relative z-10">
                        {product.benefits.slice(0, 2).map((benefit, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Zap className="w-3 h-3 text-primary flex-shrink-0" />
                            <span className="truncate">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>

                  <div className="px-6 pb-6 mt-auto flex flex-col gap-2 relative z-10">
                    <Button asChild variant="outline" className="w-full text-xs hover:bg-primary hover:text-black transition-colors duration-300 border-border/30">
                      <Link href={{ pathname: '/saas/[slug]', params: { slug: product.slug } }}>
                        {locale === 'pt' ? 'Ver Detalhes' : 'View Details'} <ArrowRight className="ml-2 w-3.5 h-3.5" />
                      </Link>
                    </Button>

                    <Button asChild variant="ghost" className="w-full text-xs text-muted-foreground hover:text-white hover:bg-transparent">
                      <a href={product.officialUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1.5">
                        <Globe className="w-3.5 h-3.5" />
                        {product.officialUrl.replace('https://', '').replace('/', '')}
                      </a>
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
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
