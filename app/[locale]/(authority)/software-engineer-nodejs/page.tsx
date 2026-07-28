import type { Metadata } from 'next';
import { AuthorityTemplate, generateAuthorityMetadata } from '../../../../components/seo/AuthorityTemplate';

const slug = 'software-engineer-nodejs';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return generateAuthorityMetadata({
    locale,
    slug,
    seoTitle: 'Software Engineer Node.js | Arquitetura de Software & Cloud',
    seoDescription: 'Engenheiro de Software com foco em ecossistema Node.js, microsserviços, AWS Cloud e princípios SOLID para aplicações de missão crítica.',
  });
}

export default async function SoftwareEngineerNodejsPage({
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
      title={isPt ? 'Software Engineer Node.js & Cloud Architect' : 'Software Engineer Node.js & Cloud Architect'}
      seoTitle="Software Engineer Node.js"
      seoDescription="Engenharia de software focada em Node.js e microsserviços."
      badge="AUTHORITY // SOFTWARE ENGINEER"
      intro={
        isPt
          ? 'Projeção e implementação de soluções de software robustas com Node.js, com ênfase em escalabilidade vertical e horizontal, resiliência e boas práticas de engenharia.'
          : 'Designing enterprise software systems with Node.js, focused on resilience, horizontal scalability, and engineering best practices.'
      }
      coreSkills={[
        'Clean Architecture, DDD (Domain-Driven Design) e Hexagonal Architecture',
        'Modelagem de microsserviços e mensageria assíncrona com RabbitMQ',
        'Infraestrutura cloud na AWS (ECS Fargate, RDS, ElastiCache, S3)',
        'Pipelines de CI/CD automatizadas no GitHub Actions',
        'TypeScript estritamente tipado para manutenibilidade a longo prazo',
      ]}
      cases={[
        {
          title: isPt ? 'Arquitetura Hexagonal & Microsserviços' : 'Hexagonal Architecture & Microservices',
          description: isPt
            ? 'Estruturação de microsserviços desacoplados e resilientes.'
            : 'Designing domain-centric microservices decoupled from external dependencies.',
          link: `/${locale}/projetos/microservices-backoffice`,
        },
      ]}
      faqs={[
        {
          question: isPt ? 'Como garantimos a qualidade do código?' : 'How is code quality enforced?',
          answer: isPt
            ? 'Através de testes unitários/integrados, revisão por pares, análise estática com ESLint/SonarQube e integração contínua rigorosa.'
            : 'Via unit and integration tests, strict TypeScript checking, ESLint rules, and CI pipelines.',
        },
      ]}
    />
  );
}
