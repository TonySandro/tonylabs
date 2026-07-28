import type { Metadata } from 'next';
import { getProfile } from '../../lib/content';
import { HeroSection } from '../../components/home/HeroSection';
import { HighlightsSection } from '../../components/home/HighlightsSection';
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

  const title = 'Tony Sandro | Software Engineer | TONYLABS';
  const description = isPt
    ? 'Software Engineer especializado em Node.js, TypeScript, Microsserviços, AWS, DevOps e desenvolvimento de plataformas SaaS.'
    : 'Software Engineer specializing in Node.js, TypeScript, Microservices, AWS, DevOps, and SaaS platform development.';

  return {
    title,
    description,
    alternates: {
      canonical: `${BASE_URL}/${locale}`,
      languages: {
        'pt-BR': `${BASE_URL}/pt`,
        'en': `${BASE_URL}/en`,
      },
    },
    openGraph: {
      title,
      description,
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

  // Fetch data
  const profile = await getProfile(locale);

  return (
    <>
      <HeroSection profile={profile} />
      <HighlightsSection profile={profile} />
      <FeaturedSaaSSection />
      <FinalCTASection />
    </>
  );
}
