import { useTranslations } from 'next-intl';
import { Container } from '../ui/container';
import { Section } from '../ui/section';
import { Card, CardHeader, CardTitle } from '../ui/card';
import { CheckCircle2 } from 'lucide-react';
import type { Profile } from '../../lib/content';

export function HighlightsSection({ profile }: { profile: Profile | null }) {
  const t = useTranslations('HomePage');

  if (!profile || !profile.specialties || profile.specialties.length === 0) {
    return null;
  }

  return (
    <Section padding="lg" className="bg-muted/30">
      <Container>
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight">{t('highlightsTitle')}</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {profile.specialties.map((specialty, index) => (
            <Card key={index} className="bg-background/50 hover:bg-muted/50 border-border/50">
              <CardHeader className="p-4 pb-2">
                <CardTitle className="text-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  {specialty}
                </CardTitle>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
