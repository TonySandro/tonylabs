import type { Metadata } from 'next';
import { AuthorityTemplate, generateAuthorityMetadata } from '../../../../components/seo/AuthorityTemplate';

const slug = 'microservices-specialist';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return generateAuthorityMetadata({
    locale,
    slug,
    seoTitle: 'Especialista em Microsserviços | Arquitetura Distribuída & Mensageria',
    seoDescription: 'Consultoria e desenvolvimento de sistemas de microsserviços escaláveis, utilizando Node.js, RabbitMQ, Redis, Docker e Kubernetes.',
  });
}

export default async function MicroservicesSpecialistPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isPt = locale === 'pt';

  return (
    <AuthorityTemplate
      locale={locale}
      slug={slug}
      title={isPt ? 'Especialista em Arquitetura de Microsserviços' : 'Microservices Architecture Specialist'}
      seoTitle="Especialista em Microsserviços"
      seoDescription="Projeção de sistemas distribuídos e microsserviços orientados a eventos."
      badge="AUTHORITY // DISTRIBUTED SYSTEMS"
      intro={
        isPt
          ? 'Especialista em migração de monolitos para microsserviços, mensageria orientada a eventos, rastreamento distribuído e tolerância a falhas em produção.'
          : 'Expertise in monolith-to-microservices migration, event-driven architectures, distributed tracing, and high-availability operations.'
      }
      coreSkills={[
        'Event-Driven Architecture com RabbitMQ e Kafka',
        'Database-per-service e consistência eventual',
        'Rastreamento distribuído e observabilidade (Prometheus/Grafana)',
        'Containerização Docker e orquestração Kubernetes',
        'Decomposição orientada a domínio (Domain-Driven Design)',
      ]}
      cases={[
        {
          title: isPt ? 'Refatoração para Microsserviços' : 'Refactoring to Microservices',
          description: isPt
            ? 'Transformação de arquitetura legada em serviços desacoplados.'
            : 'Decomposing legacy backend into resilient event-driven microservices.',
          link: `/${locale}/projetos/microservices-backoffice`,
        },
      ]}
      faqs={[
        {
          question: isPt ? 'Quando utilizar microsserviços?' : 'When should microservices be adopted?',
          answer: isPt
            ? 'Quando a complexidade do domínio e a necessidade de escalabilidade independente justificam o custo de complexidade distribuída.'
            : 'When domain complexity and independent scaling needs outweigh operational overhead.',
        },
      ]}
    />
  );
}
