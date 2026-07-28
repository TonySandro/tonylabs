import type { Metadata } from 'next';
import { AuthorityTemplate, generateAuthorityMetadata } from '../../../../components/seo/AuthorityTemplate';

const slug = 'backend-engineer-brazil';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return generateAuthorityMetadata({
    locale,
    slug,
    seoTitle: 'Backend Engineer Brazil | Senior Software Engineer for Remote Roles',
    seoDescription: 'Senior Backend Engineer based in Brazil specializing in Node.js, TypeScript, AWS, and Microservices for international remote teams.',
  });
}

export default async function BackendEngineerBrazilPage({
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
      title={isPt ? 'Senior Backend Engineer do Brasil para o Mundo' : 'Senior Backend Engineer from Brazil'}
      seoTitle="Backend Engineer Brazil"
      seoDescription="Engenheiro Backend sênior no Brasil para times globais e remotos."
      badge="AUTHORITY // REMOTE BACKEND ENGINEER"
      intro={
        isPt
          ? 'Engenheiro Backend Sênior com atuação em projetos nacionais e internacionais, oferecendo alta performance em Node.js, AWS, Kubernetes e cultura remota assíncrona.'
          : 'Senior Backend Engineer based in Brazil providing high-performance Node.js, AWS Cloud, and Kubernetes expertise to global remote engineering teams.'
      }
      coreSkills={[
        'Fluência em trabalho remoto assíncrono e metodologias ágeis',
        'Inglês fluente para comunicação técnica e alinhamento estratégico',
        'Domínio completo de Node.js, TypeScript, PostgreSQL e Redis',
        'Arquitetura Cloud em AWS (ECS, RDS, S3) e Docker/Kubernetes',
        'Entrega contínua com foco em métricas de negócio e qualidade',
      ]}
      cases={[
        {
          title: isPt ? 'Projetos Globais & SaaS' : 'Global Projects & SaaS Solutions',
          description: isPt
            ? 'Plataformas de alta escala desenvolvidas com padrão internacional.'
            : 'Enterprise systems built with international engineering standards.',
          link: `/${locale}/projetos/microservices-backoffice`,
        },
      ]}
      faqs={[
        {
          question: isPt ? 'Qual o fuso horário e disponibilidade?' : 'What is the time zone and availability?',
          answer: isPt
            ? 'Fuso horário BRT (UTC-3), com excelente sobreposição de horário com equipes nos EUA (EST/PST) e Europa (WET/CET).'
            : 'BRT timezone (UTC-3), providing significant overlap with US East/West Coast and European teams.',
        },
      ]}
    />
  );
}
