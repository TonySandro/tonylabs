import type { Metadata } from 'next';
import { AuthorityTemplate, generateAuthorityMetadata } from '../../../../components/seo/AuthorityTemplate';

const slug = 'nodejs-developer';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return generateAuthorityMetadata({
    locale,
    slug,
    seoTitle: 'Node.js Developer Especialista em Backend & APIs Escaláveis',
    seoDescription: 'Desenvolvedor Node.js sênior especializado em construção de APIs de alta performance, microsserviços, mensageria e Clean Architecture com TypeScript.',
  });
}

export default async function NodejsDeveloperPage({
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
      title={isPt ? 'Node.js Developer Senior & Especialista Backend' : 'Senior Node.js Developer & Backend Specialist'}
      seoTitle="Node.js Developer Especialista"
      seoDescription="Desenvolvedor Node.js com foco em APIs escaláveis e arquitetura distribuída."
      badge="AUTHORITY // NODE.JS ENGINEER"
      intro={
        isPt
          ? 'Desenvolvimento de ecossistemas backend robustos com Node.js, TypeScript e arquitetura orientada a eventos. Soluções projetadas para alta concorrência e baixa latência.'
          : 'Building high-performance Node.js backend systems using TypeScript, event-driven architectures, and scalable microservices.'
      }
      coreSkills={[
        'Desenvolvimento de APIs RESTful & GraphQL de alta vazão',
        'TypeScript avançado para type-safety e refatoração segura',
        'Mensageria distribuída com RabbitMQ e Apache Kafka',
        'Modelagem de banco de dados SQL (PostgreSQL) e NoSQL (MongoDB, Redis)',
        'Testes automatizados com Jest, Supertest e TDD',
        'Containers Docker e orquestração Kubernetes',
      ]}
      cases={[
        {
          title: isPt ? 'Microsserviços de Backoffice Financeiro' : 'Financial Backoffice Microservices',
          description: isPt
            ? 'Plataforma Node.js desacoplada com mensageria assíncrona, processando picos de tráfego com 99.99% de disponibilidade.'
            : 'Decoupled Node.js microservices handling transaction processing with RabbitMQ and Redis caching.',
          link: `/${locale}/projetos/microservices-backoffice`,
        },
        {
          title: isPt ? 'Plataforma SaaS Multitenant' : 'Multitenant SaaS Platform',
          description: isPt
            ? 'Backend escalável para gestão educacional e inteligência avaliativa.'
            : 'Scalable SaaS backend built for enterprise multi-tenancy and data analytics.',
          link: `/${locale}/saas/npp-avalia`,
        },
      ]}
      faqs={[
        {
          question: isPt ? 'Qual a experiência de Tony Sandro com Node.js?' : "What is Tony Sandro's experience with Node.js?",
          answer: isPt
            ? 'Possui ampla experiência projetando e mantendo sistemas Node.js/TypeScript em produção, aplicando Clean Architecture, NestJS, Express e microsserviços.'
            : 'Extensive background building production-grade Node.js systems, leveraging Clean Architecture, NestJS, Express, and distributed microservices.',
        },
        {
          question: isPt ? 'Quais frameworks Node.js são utilizados?' : 'Which Node.js frameworks are utilized?',
          answer: isPt
            ? 'NestJS para arquiteturas corporativas estruturadas, Fastify/Express para APIs ultra-rápidas, e Next.js App Router para aplicações fullstack.'
            : 'NestJS for structured enterprise platforms, Fastify/Express for high-throughput APIs, and Next.js for fullstack apps.',
        },
      ]}
    />
  );
}
