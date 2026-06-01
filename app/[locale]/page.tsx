import { getProfile, getFeaturedSaaS } from '../../lib/content';
import { HeroSection } from '../../components/home/HeroSection';
import { HighlightsSection } from '../../components/home/HighlightsSection';
import { FeaturedProjectsSection } from '../../components/home/FeaturedProjectsSection';
import { FeaturedSaaSSection } from '../../components/home/FeaturedSaaSSection';
import { FinalCTASection } from '../../components/home/FinalCTASection';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  
  // Fetch data
  const profile = await getProfile(locale);
  const saasList = await getFeaturedSaaS(locale);

  return (
    <>
      <HeroSection profile={profile} />
      <HighlightsSection profile={profile} />
      <FeaturedProjectsSection />
      <FeaturedSaaSSection saasList={saasList} />
      <FinalCTASection />
    </>
  );
}
