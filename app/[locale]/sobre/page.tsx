import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { getProfile } from '../../../lib/content';
import { Container } from '../../../components/ui/container';
import { Section } from '../../../components/ui/section';
import { Button } from '../../../components/ui/button';
import { Link } from '../../../i18n/routing';
import Image from 'next/image';
import {
  Briefcase,
  GraduationCap,
  MapPin,
  Mail,
  Calendar,
  ArrowUpRight
} from 'lucide-react';
import { getLocalizedUrl } from '../../../lib/site-url';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const profile = await getProfile(locale);
  const isPt = locale === 'pt';

  const title = isPt ? 'Sobre Tony Sandro' : 'About Tony Sandro';
  const description = profile?.headline ??
    (isPt
      ? 'Engenheiro de Software e SaaS Builder com foco em arquiteturas escaláveis e produtos de alto impacto.'
      : 'Software Engineer and SaaS Builder focused on scalable architectures and high-impact products.');
  const canonical = getLocalizedUrl(locale, '/sobre');

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        'pt-BR': getLocalizedUrl('pt', '/sobre'),
        'en': getLocalizedUrl('en', '/sobre'),
      },
    },
    openGraph: {
      title: `${title} | Tony Sandro`,
      description,
      url: canonical,
    },
  };
}


const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GithubIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const profile = await getProfile(locale);
  const t = await getTranslations('AboutPage');

  if (!profile) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Error loading profile data.</p>
      </main>
    );
  }

  const techStack = [
    {
      category: locale === 'pt' ? 'Linguagens & Core' : 'Languages & Core',
      items: ['TypeScript', 'JavaScript', 'C#']
    },
    {
      category: locale === 'pt' ? 'Frameworks & Ambientes' : 'Frameworks & Runtimes',
      items: ['Node.js', 'NestJS', 'Next.js', 'React', 'React Native']
    },
    {
      category: locale === 'pt' ? 'Bancos de Dados & Storage' : 'Databases & Storage',
      items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase', 'AWS S3']
    },
    {
      category: locale === 'pt' ? 'Nuvem & Infraestrutura (DevOps)' : 'Cloud & Infrastructure (DevOps)',
      items: ['AWS', 'Docker', 'Docker Compose', 'Kubernetes', 'GitHub Actions', 'Azure DevOps']
    },
    {
      category: locale === 'pt' ? 'Qualidade & Arquitetura' : 'Quality & Architecture',
      items: ['Jest', 'CI/CD', 'Clean Architecture', 'Microservices']
    }
  ];

  return (
    <main className="min-h-screen text-white bg-background">

      <Section padding="lg" className="border-b border-border/10 pt-20">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">

            <div className="lg:col-span-2 flex flex-col items-start">
              <span className="text-primary text-xs font-bold tracking-widest uppercase mb-3">
                {profile.primaryRole.toUpperCase()} // {profile.secondaryRole.toUpperCase()}
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-primary/80">
                {profile.name}
              </h1>

              <div className="flex flex-wrap gap-y-2 gap-x-4 text-sm text-muted-foreground mb-8">
                {profile.location && (
                  <div className="flex items-center min-w-0">
                    <MapPin className="w-4 h-4 mr-2 text-primary/70 shrink-0" />
                    <span className="truncate">{profile.location}</span>
                  </div>
                )}
                <div className="flex items-center min-w-0">
                  <Mail className="w-4 h-4 mr-2 text-primary/70 shrink-0" />
                  <span className="truncate text-xs sm:text-sm">{profile.email}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs font-semibold px-4 py-2 bg-card border border-border/20 rounded-lg hover:border-primary/50 hover:text-white transition-all text-muted-foreground"
                >
                  <LinkedinIcon className="w-4 h-4 text-primary" /> LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs font-semibold px-4 py-2 bg-card border border-border/20 rounded-lg hover:border-primary/50 hover:text-white transition-all text-muted-foreground"
                >
                  <GithubIcon className="w-4 h-4 text-primary" /> GitHub <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="flex justify-center lg:justify-end mt-6 lg:mt-0">
              <div className="w-[200px] h-[200px] md:w-[240px] md:h-[240px] lg:w-[280px] lg:h-[280px] rounded-full overflow-hidden border border-primary/20 shadow-2xl relative group hover:border-primary/50 transition-all duration-500">
                <Image
                  src="/avatar.jpg"
                  alt={profile.displayName}
                  width={280}
                  height={280}
                  priority
                  className="w-full h-full object-cover grayscale contrast-[1.10] hover:grayscale-0 transition-all duration-700 ease-in-out scale-105 hover:scale-100"
                />
              </div>
            </div>

          </div>
        </Container>
      </Section>

      <Section padding="lg" className="border-b border-border/10">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div>
              <h2 className="text-xl font-bold uppercase tracking-wider text-primary border-l-2 border-primary pl-4">
                {t('trajectoryTitle')}
              </h2>
            </div>
            <div className="lg:col-span-2">
              <p className="text-muted-foreground text-lg leading-relaxed font-light text-justify">
                {profile.bio}
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section padding="lg" className="border-b border-border/10 bg-card/20">
        <Container>
          <h2 className="text-2xl font-bold text-white mb-10 text-center uppercase tracking-widest text-primary/95">
            {t('specialtiesTitle')}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {profile.specialties.map((specialty, index) => (
              <div
                key={specialty}
                className="bg-card border border-border/20 rounded-xl p-6 shadow-md hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-primary font-bold">0{index + 1}</span>
                  <div className="w-2 h-2 rounded-full bg-primary/80 shadow-[0_0_8px_#00B4D8]" />
                </div>
                <h3 className="text-lg font-bold text-white tracking-tight">
                  {specialty}
                </h3>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section padding="lg" className="border-b border-border/10">
        <Container>
          <h2 className="text-2xl font-bold text-white mb-12 text-center uppercase tracking-widest text-primary/95">
            {t('techStackTitle')}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {techStack.map((category) => (
              <div key={category.category} className="bg-card border border-border/10 rounded-2xl p-6 shadow-lg">
                <h3 className="text-md font-bold text-primary mb-6 tracking-wide uppercase border-b border-border/20 pb-3">
                  {category.category}
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="px-3.5 py-1.5 bg-background border border-border/40 text-xs font-medium rounded-lg text-muted-foreground hover:border-primary/50 hover:text-white transition-all cursor-default"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section padding="lg" className="border-b border-border/10 bg-card/20">
        <Container>
          <h2 className="text-2xl font-bold text-white mb-16 text-center uppercase tracking-widest text-primary/95">
            {t('experienceTitle')}
          </h2>

          <div className="max-w-3xl mx-auto relative border-l border-border/30 pl-8 ml-4 md:ml-auto">
            {profile.experiences.map((exp, idx) => (
              <div key={`${exp.company}-${idx}`} className="mb-14 relative last:mb-0">

                <div className="absolute -left-[41px] top-1.5 w-6 h-6 rounded-full bg-background border border-primary/50 flex items-center justify-center shadow-[0_0_8px_#00B4D8]">
                  <Briefcase className="w-3.5 h-3.5 text-primary" />
                </div>

                <div className="flex flex-col md:flex-row md:items-center justify-between mb-3.5 gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-white tracking-tight">
                      {exp.role}
                    </h3>
                    <span className="text-sm font-semibold text-primary">{exp.company}</span>
                  </div>
                  <div className="inline-flex items-center text-xs font-mono text-muted-foreground bg-card border border-border/30 px-3 py-1 rounded-full w-fit">
                    <Calendar className="w-3.5 h-3.5 mr-1.5 text-primary/70" />
                    {exp.period === '2024 - Presente' && locale !== 'pt' ? '2024 - Present' : exp.period}
                  </div>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-4 text-justify font-light">
                  {exp.description}
                </p>

                {exp.technologies && (
                  <div className="flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <span key={tech} className="text-[10px] uppercase tracking-wider font-mono font-bold px-2.5 py-1 bg-primary/10 border border-primary/20 rounded text-primary">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section padding="lg" className="border-b border-border/10">
        <Container>
          <h2 className="text-2xl font-bold text-white mb-12 text-center uppercase tracking-widest text-primary/95">
            {t('educationTitle')}
          </h2>

          <div className="max-w-2xl mx-auto">
            {profile.education.map((edu, idx) => (
              <div key={`${edu.institution}-${idx}`} className="bg-card border border-border/20 rounded-2xl p-8 relative overflow-hidden group shadow-lg">
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full pointer-events-none group-hover:bg-primary/10 transition-colors" />

                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mr-4">
                    <GraduationCap className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white tracking-tight">{edu.degree} in {edu.fieldOfStudy}</h3>
                    <span className="text-sm text-muted-foreground">{edu.institution}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground border-t border-border/10 pt-4 font-mono">
                  <span>{edu.period}</span>
                  <span className="text-primary font-semibold">{locale === 'pt' ? 'Concluído' : 'Completed'}</span>
                </div>

                {edu.description && (
                  <p className="text-xs text-muted-foreground/80 mt-4 leading-relaxed font-light text-justify">
                    {edu.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section padding="lg" className="bg-card/30">
        <Container className="max-w-4xl">
          <div className="bg-gradient-to-r from-primary/10 via-card to-background border border-primary/20 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">

            <div className="flex-1 text-center md:text-left z-10">
              <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">
                {locale === 'pt' ? 'Vamos trabalhar juntos?' : "Let's work together?"}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-lg">
                {t('ctaText')}
              </p>
            </div>

            <div className="z-10">
              <Button asChild size="lg" className="shadow-lg shadow-primary/20 whitespace-nowrap">
                <Link href="/contato">
                  {t('ctaButton')}
                </Link>
              </Button>
            </div>

          </div>
        </Container>
      </Section>

    </main>
  );
}
