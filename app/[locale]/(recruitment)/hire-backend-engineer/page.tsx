import type { Metadata } from 'next';
import { RecruitmentTemplate, generateRecruitmentMetadata } from '../../../../components/seo/RecruitmentTemplate';

const slug = 'hire-backend-engineer';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return generateRecruitmentMetadata({
    locale,
    slug,
    seoTitle: 'Hire Senior Backend Engineer | Tony Sandro',
    seoDescription: 'Hire Tony Sandro - Senior Backend Engineer specialized in Scalable Systems, Distributed Architecture, Node.js, and AWS.',
  });
}

export default async function HireBackendEngineerPage({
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
      roleTitle={isPt ? 'Contratar Engenheiro Backend Senior' : 'Hire Senior Backend Engineer'}
      seoTitle="Hire Senior Backend Engineer"
      seoDescription="Hire Tony Sandro - Senior Backend Engineer specializing in scalable architectures and cloud infrastructure."
      headline={isPt ? 'Arquitetura Backend Distribuída, Cloud & Microsserviços' : 'Distributed Backend Architecture, Cloud & Microservices'}
      summary={
        isPt
          ? 'Profissional focado no desenvolvimento de sistemas backend robustos, garantindo tolerância a falhas, baixíssima latência e alta disponibilidade em ambientes críticos.'
          : 'Focused on engineering fault-tolerant, low-latency, and high-availability backend systems across cloud and hybrid environments.'
      }
      highlights={[
        isPt ? 'Expertise em Clean Architecture e Domain-Driven Design (DDD)' : 'Expert in Clean Architecture and Domain-Driven Design (DDD)',
        isPt ? 'Infraestrutura Cloud automatizada com AWS ECS, RDS e Docker' : 'Automated AWS Cloud infrastructure (ECS, RDS, S3, Docker)',
        isPt ? 'Pipelines CI/CD com zero-downtime deployment' : 'Automated CI/CD pipelines with zero-downtime deployments',
        isPt ? 'Forte foco em observabilidade, logs e métricas' : 'Strong focus on observability, central logs, and metrics',
      ]}
      techCategories={[
        {
          category: isPt ? 'Linguagens & Core' : 'Languages & Core',
          items: ['Node.js', 'TypeScript', 'SQL', 'C#'],
        },
        {
          category: isPt ? 'Bancos de Dados' : 'Databases',
          items: ['PostgreSQL', 'MongoDB', 'Redis', 'AWS RDS'],
        },
        {
          category: isPt ? 'DevOps & Cloud' : 'DevOps & Cloud',
          items: ['AWS', 'Docker', 'Kubernetes', 'GitHub Actions'],
        },
      ]}
    />
  );
}
