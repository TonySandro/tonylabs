import type { Metadata } from 'next';
import { getFeaturedSaaS, getProfile, getProjects } from '../../lib/content';
import { HeroSection } from '../../components/home/HeroSection';
import { HighlightsSection } from '../../components/home/HighlightsSection';
import { FeaturedProjectsSection } from '../../components/home/FeaturedProjectsSection';
import { FeaturedSaaSSection } from '../../components/home/FeaturedSaaSSection';
import { FinalCTASection } from '../../components/home/FinalCTASection';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://tonylabs.dev';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isPt = locale === 'pt';

  return {
    title: isPt
      ? 'Software Engineer & SaaS Builder'
      : 'Software Engineer & SaaS Builder',
    description: isPt
      ? 'Engenheiro de Software especializado em arquiteturas escaláveis, microsserviços, DevOps e produtos SaaS de alto impacto. Construindo o futuro digital.'
      : 'Software Engineer specializing in scalable architectures, microservices, DevOps and high-impact SaaS products. Building the digital future.',
    alternates: {
      canonical: `${BASE_URL}/${locale}`,
    },
    openGraph: {
      url: `${BASE_URL}/${locale}`,
    },
  };
}


export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  
  const [profile, projects, featuredSaaS] = await Promise.all([
    getProfile(locale),
    getProjects(locale),
    getFeaturedSaaS(locale),
  ]);

  return (
    <>
      <HeroSection profile={profile} />
      <HighlightsSection profile={profile} />
      <FeaturedProjectsSection projects={projects.filter((project) => project.isFeatured)} />
      <FeaturedSaaSSection product={featuredSaaS[0] ?? null} />
      <FinalCTASection />
    </>
  );
}
