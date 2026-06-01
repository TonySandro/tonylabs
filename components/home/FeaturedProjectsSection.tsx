import { useTranslations } from 'next-intl';
import { Container } from '../ui/container';
import { Section } from '../ui/section';
import { Card, CardDescription, CardHeader, CardTitle } from '../ui/card';

export function FeaturedProjectsSection() {
  const t = useTranslations('HomePage');

  // Como a regra impede criar dados fictícios e a pasta projects está vazia,
  // vamos simular um estado "Em breve" para satisfazer a arquitetura.

  return (
    <Section padding="lg">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">{t('projectsTitle')}</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Empty State Card */}
          <Card className="col-span-1 md:col-span-2 lg:col-span-3 bg-muted/20 border-dashed">
            <CardHeader className="text-center py-12">
              <CardTitle className="text-muted-foreground">{t('projectsEmpty')}</CardTitle>
              <CardDescription>Novos estudos de caso e projetos serão adicionados em breve.</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </Container>
    </Section>
  );
}
