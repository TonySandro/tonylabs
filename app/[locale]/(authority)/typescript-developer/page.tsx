import type { Metadata } from 'next';
import { AuthorityTemplate, generateAuthorityMetadata } from '../../../../components/seo/AuthorityTemplate';

const slug = 'typescript-developer';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return generateAuthorityMetadata({
    locale,
    slug,
    seoTitle: 'TypeScript Developer Especialista | Fullstack & Backend',
    seoDescription: 'Desenvolvedor TypeScript especialista no ecossistema Node.js, React e Next.js, escrevendo código fortemente tipado, seguro e manutenível.',
  });
}

export default async function TypescriptDeveloperPage({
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
      title={isPt ? 'Especialista TypeScript & Fullstack Engineer' : 'TypeScript Specialist & Fullstack Engineer'}
      seoTitle="TypeScript Developer Especialista"
      seoDescription="Desenvolvimento TypeScript de ponta a ponta com rigor estático."
      badge="AUTHORITY // TYPESCRIPT SPECIALIST"
      intro={
        isPt
          ? 'Desenvolvimento end-to-end com TypeScript estrito, garantindo type-safety do banco de dados (Prisma/TypeORM) até a interface (Next.js), reduzindo erros de runtime a zero.'
          : 'End-to-end TypeScript architecture ensuring end-to-end type safety from database schemas to frontend React UI.'
      }
      coreSkills={[
        'TypeScript estrito (strict mode) com Generics avançados e Mapped Types',
        'Backend fortemente tipado em NestJS, Fastify e Express',
        'Frontend moderno com Next.js App Router e React Server Components',
        'Validação de schemas com Zod e DTOs tipados',
        'Testes e linting rigorosos com Jest e ESLint',
      ]}
      cases={[
        {
          title: isPt ? 'Plataforma TONYLABS & SaaS' : 'TONYLABS Platform & SaaS Products',
          description: isPt
            ? 'Sistemas fullstack desenvolvidos 100% em TypeScript estrito.'
            : 'Fullstack applications built entirely in strict TypeScript.',
          link: `/${locale}/saas/npp-avalia`,
        },
      ]}
      faqs={[
        {
          question: isPt ? 'Por que investir em TypeScript?' : 'Why invest in TypeScript?',
          answer: isPt
            ? 'TypeScript elimina classes inteiras de bugs em tempo de compilação, acelera o refactoring e serve como documentação viva do sistema.'
            : 'TypeScript eliminates compile-time runtime bugs, accelerates refactoring, and serves as living documentation.',
        },
      ]}
    />
  );
}
