import type { Metadata } from 'next';
import { RecruitmentTemplate, generateRecruitmentMetadata } from '../../../../components/seo/RecruitmentTemplate';

const slug = 'hire-nodejs-developer';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return generateRecruitmentMetadata({
    locale,
    slug,
    seoTitle: 'Hire Senior Node.js Developer | Tony Sandro',
    seoDescription: 'Hire Tony Sandro as a Senior Node.js Developer. Specialist in TypeScript, Microservices, AWS Cloud, and High-Performance APIs.',
  });
}

export default async function HireNodejsDeveloperPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isPt = locale === 'pt';

  return (
    <RecruitmentTemplate
      locale={locale}
      slug={slug}
      roleTitle={isPt ? 'Contratar Desenvolvedor Node.js Senior' : 'Hire Senior Node.js Developer'}
      seoTitle="Hire Senior Node.js Developer"
      seoDescription="Hire Tony Sandro - Senior Node.js Engineer specializing in scalable APIs and AWS Cloud."
      headline={isPt ? 'Engenharia Backend de Alta Performance com Node.js & TypeScript' : 'High Performance Backend Engineering with Node.js & TypeScript'}
      summary={
        isPt
          ? 'Engenheiro de Software Sênior com vasta experiência no ecossistema Node.js. Especialista em construir sistemas desacoplados, de alta vazão, microsserviços resilientes e arquiteturas cloud.'
          : 'Senior Software Engineer specializing in Node.js, TypeScript, distributed systems, resilient microservices, and enterprise AWS cloud platforms.'
      }
      highlights={[
        isPt ? '+5 anos de experiência prática em engenharia de software backend' : '5+ years of hands-on experience in backend software engineering',
        isPt ? 'Especialista em TypeScript estrito, NestJS, Express e Fastify' : 'Expert in strict TypeScript, NestJS, Express, and Fastify',
        isPt ? 'Projeção de sistemas de alta concorrência com RabbitMQ e Redis' : 'Building high-concurrency systems using RabbitMQ and Redis',
        isPt ? 'Forte domínio de cultura remota assíncrona e entrega contínua' : 'Proficient in remote asynchronous culture and continuous delivery',
      ]}
      techCategories={[
        {
          category: isPt ? 'Linguagens & Core' : 'Languages & Core',
          items: ['Node.js', 'TypeScript', 'JavaScript', 'SQL'],
        },
        {
          category: isPt ? 'Frameworks & Libs' : 'Frameworks & Libraries',
          items: ['NestJS', 'Express', 'Fastify', 'Next.js'],
        },
        {
          category: isPt ? 'Cloud & Infra' : 'Cloud & Infrastructure',
          items: ['AWS', 'Docker', 'Kubernetes', 'GitHub Actions'],
        },
      ]}
    />
  );
}
