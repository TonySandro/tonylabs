import { useTranslations } from 'next-intl';
import { Container } from '../ui/container';
import { Section } from '../ui/section';
import { Card, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Server, Layers, Combine, Cloud, BrainCircuit, Rocket } from 'lucide-react';
import type { Profile } from '../../lib/content';

function getIconForSpecialty(specialty: string) {
  const s = specialty.toLowerCase();
  if (s.includes('backend') || s.includes('servidor')) return <Server className="w-5 h-5 text-primary" />;
  if (s.includes('arquitetura') || s.includes('architecture')) return <Layers className="w-5 h-5 text-primary" />;
  if (s.includes('micro') || s.includes('distrib')) return <Combine className="w-5 h-5 text-primary" />;
  if (s.includes('cloud') || s.includes('nuvem') || s.includes('devops')) return <Cloud className="w-5 h-5 text-primary" />;
  if (s.includes('ia') || s.includes('ai') || s.includes('artificial')) return <BrainCircuit className="w-5 h-5 text-primary" />;
  return <Rocket className="w-5 h-5 text-primary" />;
}

export function HighlightsSection({ profile }: { profile: Profile | null }) {
  const t = useTranslations('HomePage');

  if (!profile || !profile.specialties || profile.specialties.length === 0) {
    return null;
  }

  return (
    <Section padding="lg">
      <Container>
        <div className="mb-12 text-left">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-2">{t('highlightsTitle')}</h2>
          <p className="text-muted-foreground text-sm max-w-2xl">
            Engineered with precision. Designed for scale, security, and exceptional performance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {profile.specialties.map((specialty, index) => (
            <Card key={index} className="bg-card hover:bg-card/90 border-border/40 p-6 flex flex-col justify-start">
              <div className="mb-4">
                {getIconForSpecialty(specialty)}
              </div>
              <CardTitle className="text-lg text-white mb-2">
                {specialty}
              </CardTitle>
              <CardDescription className="text-sm leading-relaxed">
                Expertise robusta em {specialty.toLowerCase()}, construindo soluções escaláveis e arquiteturas limpas para garantir alta performance.
              </CardDescription>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}
