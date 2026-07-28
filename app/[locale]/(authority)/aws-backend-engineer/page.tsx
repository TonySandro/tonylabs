import type { Metadata } from 'next';
import { AuthorityTemplate, generateAuthorityMetadata } from '../../../../components/seo/AuthorityTemplate';

const slug = 'aws-backend-engineer';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return generateAuthorityMetadata({
    locale,
    slug,
    seoTitle: 'AWS Backend Engineer | Arquitetura Cloud & Serverless',
    seoDescription: 'Engenheiro Backend especialista em AWS Cloud, ECS Fargate, RDS PostgreSQL, ElastiCache e automação de infraestrutura em nuvem.',
  });
}

export default async function AwsBackendEngineerPage({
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
      title={isPt ? 'AWS Backend Engineer & Cloud Solutions Architect' : 'AWS Backend Engineer & Cloud Solutions Architect'}
      seoTitle="AWS Backend Engineer"
      seoDescription="Arquitetura de infraestrutura e serviços backend na Amazon Web Services."
      badge="AUTHORITY // AWS CLOUD ENGINEER"
      intro={
        isPt
          ? 'Desenvolvimento e hospedagem de aplicações de alta disponibilidade na nuvem AWS, com foco em infraestrutura imutável, segurança, retenção de custos e alta vazão.'
          : 'Building scalable cloud backend solutions on AWS utilizing ECS, RDS, S3, Secrets Manager, and ElastiCache.'
      }
      coreSkills={[
        'Deploy de containers em AWS ECS Fargate com autoscaling',
        'Bancos de dados gerenciados AWS RDS (PostgreSQL) com failover Multi-AZ',
        'Cache distribuído com AWS ElastiCache Redis',
        'Políticas de segurança IAM, VPC Networking e Secrets Manager',
        'Monitoramento e alertas com AWS CloudWatch',
      ]}
      cases={[
        {
          title: isPt ? 'Ambiente Cloud AWS Fargate' : 'AWS Fargate Cloud Infrastructure',
          description: isPt
            ? 'Infraestrutura containerizada em Fargate com banco de dados RDS e cache Redis.'
            : 'Containerized deployment on Fargate with RDS PostgreSQL and Redis caching.',
          link: `/${locale}/projetos/microservices-backoffice`,
        },
      ]}
      faqs={[
        {
          question: isPt ? 'Quais serviços AWS são os principais?' : 'Which AWS services are used?',
          answer: isPt
            ? 'ECS Fargate, RDS PostgreSQL, ElastiCache, S3, Route53, IAM e Secrets Manager.'
            : 'ECS Fargate, RDS PostgreSQL, ElastiCache, S3, Route53, IAM, and Secrets Manager.',
        },
      ]}
    />
  );
}
