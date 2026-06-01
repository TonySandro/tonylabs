import { useTranslations } from 'next-intl';
import { Container } from '../ui/container';
import { Section } from '../ui/section';
import { Button } from '../ui/button';
import { Link } from '../../i18n/routing';
import { Sparkles } from 'lucide-react';

export function FinalCTASection() {
  const t = useTranslations('HomePage');

  return (
    <Section padding="lg" className="border-t border-border">
      <Container className="text-center max-w-3xl">
        <div className="flex justify-center mb-6">
          <div className="p-3 bg-primary/10 rounded-full">
            <Sparkles className="w-8 h-8 text-primary" />
          </div>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
          {t('finalCtaTitle')}
        </h2>
        <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
          {t('finalCtaDescription')}
        </p>
        <Button asChild size="lg" className="px-8">
          <Link href="/contato">{t('finalCtaButton')}</Link>
        </Button>
      </Container>
    </Section>
  );
}
