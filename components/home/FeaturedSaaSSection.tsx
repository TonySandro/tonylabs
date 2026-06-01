import { useTranslations } from 'next-intl';
import { Container } from '../ui/container';
import { Section } from '../ui/section';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Link } from '../../i18n/routing';
import { ExternalLink } from 'lucide-react';
import type { SaaSProduct } from '../../lib/content';

export function FeaturedSaaSSection({ saasList }: { saasList: SaaSProduct[] }) {
  const t = useTranslations('HomePage');

  if (!saasList || saasList.length === 0) return null;

  return (
    <Section padding="lg" className="bg-muted/30">
      <Container>
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight">{t('saasTitle')}</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {saasList.map((saas) => (
            <Card key={saas.id} className="overflow-hidden flex flex-col">
              <CardHeader>
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <CardTitle className="text-2xl mb-2">{saas.name}</CardTitle>
                    <CardDescription className="text-base">{saas.shortDescription}</CardDescription>
                  </div>
                  <div className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full whitespace-nowrap">
                    {saas.status}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-sm text-muted-foreground mb-6">
                  {saas.description}
                </p>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-semibold mb-2">Público-alvo</h4>
                    <div className="flex flex-wrap gap-2">
                      {saas.targetAudience.map((audience, i) => (
                        <span key={i} className="text-xs px-2 py-1 bg-background border border-border rounded-md">
                          {audience}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="pt-6 border-t border-border/50 bg-background/50 flex flex-col sm:flex-row gap-4">
                <Button asChild className="w-full sm:w-auto">
                  <a href={saas.officialUrl} target="_blank" rel="noopener noreferrer">
                    {saas.ctaLabel}
                    <ExternalLink className="w-4 h-4 ml-2" />
                  </a>
                </Button>
                <Button asChild variant="outline" className="w-full sm:w-auto">
                  {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                  <Link href={`/saas/${saas.slug}` as any}>
                    Ver Detalhes
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
