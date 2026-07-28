import type { Metadata } from 'next';
import { RecruitmentTemplate, generateRecruitmentMetadata } from '../../../../components/seo/RecruitmentTemplate';

const slug = 'hire-software-engineer';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return generateRecruitmentMetadata({
    locale,
    slug,
    seoTitle: 'Hire Senior Software Engineer | Tony Sandro',
    seoDescription: 'Hire Tony Sandro - Senior Software Engineer & SaaS Builder specializing in Fullstack TypeScript, Node.js, Next.js, and Cloud Solutions.',
  });
}

export default async function HireSoftwareEngineerPage({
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
      roleTitle={isPt ? 'Contratar Engenheiro de Software Senior' : 'Hire Senior Software Engineer'}
      seoTitle="Hire Senior Software Engineer"
      seoDescription="Hire Tony Sandro - Senior Software Engineer & SaaS Builder."
      headline={isPt ? 'Engenharia de Software End-to-End & Criador de Produtos SaaS' : 'End-to-End Software Engineering & SaaS Product Builder'}
      summary={
        isPt
          ? 'Desenvolvimento completo de produtos dixitais de alto impacto, combinando visão de negócios, excelência em código TypeScript/Node.js e produto SaaS.'
          : 'End-to-end digital product engineering combining business strategy, technical excellence in TypeScript/Node.js, and SaaS architecture.'
      }
      highlights={[
        isPt ? 'Capacidade comprovada de transformar requisitos em produtos de valor' : 'Proven track record of building complex products from scratch',
        isPt ? 'Domínio completo de pilha fullstack com TypeScript, Node.js e Next.js' : 'Mastery of fullstack TypeScript with Node.js and Next.js',
        isPt ? 'Experiência sólida na construção e operação de SaaS em produção' : 'Solid experience building and operating SaaS products in production',
        isPt ? 'Excelente comunicação assíncrona, proatividade e ownership' : 'Strong asynchronous communication, ownership, and execution',
      ]}
      techCategories={[
        {
          category: isPt ? 'Fullstack Core' : 'Fullstack Core',
          items: ['TypeScript', 'Node.js', 'Next.js', 'React'],
        },
        {
          category: isPt ? 'Arquitetura' : 'Architecture',
          items: ['Clean Architecture', 'Microservices', 'Event-Driven', 'SOLID'],
        },
        {
          category: isPt ? 'Plataforma & DevOps' : 'Platform & DevOps',
          items: ['AWS', 'Docker', 'PostgreSQL', 'Redis', 'CI/CD'],
        },
      ]}
    />
  );
}
