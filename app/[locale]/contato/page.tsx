import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { getProfile } from '../../../lib/content';
import { Container } from '../../../components/ui/container';
import { Section } from '../../../components/ui/section';
import { ContactForm } from '../../../components/contact/ContactForm';
import { Mail, MapPin, ExternalLink } from 'lucide-react';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://tonylabs.dev';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isPt = locale === 'pt';

  const title = isPt ? 'Entrar em Contato' : 'Contact Me';
  const description = isPt
    ? 'Vamos construir algo incrível juntos. Preencha o formulário ou utilize os canais diretos de conexão com Tony Sandro.'
    : "Let's build something amazing together. Fill out the form or connect directly with Tony Sandro.";

  return {
    title,
    description,
    alternates: {
      canonical: `${BASE_URL}/${locale}/contato`,
      languages: {
        'pt-BR': `${BASE_URL}/pt/contato`,
        'en': `${BASE_URL}/en/contato`,
      },
    },
    openGraph: {
      title: `${title} | Tony Sandro`,
      description,
      url: `${BASE_URL}/${locale}/contato`,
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


export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const profile = await getProfile(locale);
  const t = await getTranslations('ContactPage');

  return (
    <main className="min-h-screen text-white">
      <Section padding="lg" className="relative overflow-hidden border-b border-white/[0.06]">
        <div className="grid-surface absolute inset-0 opacity-60" aria-hidden="true" />
        <Container className="relative max-w-4xl text-center">
          <span className="eyebrow mb-5">
            {locale === 'pt' ? 'CONTATO' : 'CONTACT'}
          </span>
          <h1 className="text-balance text-4xl font-extrabold tracking-[-0.045em] text-white md:text-6xl">
            {t('title')}
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-pretty text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
            {t('subtitle')}
          </p>
        </Container>
      </Section>

      <Section padding="lg">
        <Container>
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">

            <div className="flex flex-col gap-8">
              <div>
                <h2 className="mb-4 text-3xl font-bold tracking-[-0.035em] text-white">
                  {t('infoTitle')}
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6 font-light">
                  {t('infoDescription')}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {profile?.email && (
                  <a
                    href={`mailto:${profile.email}`}
                    className="group p-5 bg-card/40 border border-border/20 rounded-2xl hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 shadow-lg relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">E-mail</p>
                        <p className="text-sm font-semibold text-white truncate">{profile.email}</p>
                      </div>
                    </div>
                  </a>
                )}

                {profile?.linkedinUrl && (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-5 bg-card/40 border border-border/20 rounded-2xl hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 shadow-lg relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                        <LinkedinIcon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">LinkedIn</p>
                        <p className="text-sm font-semibold text-white truncate flex items-center gap-1">
                          Tony Duarte <ExternalLink className="w-3.5 h-3.5 text-muted-foreground opacity-50 group-hover:opacity-100 transition-opacity" />
                        </p>
                      </div>
                    </div>
                  </a>
                )}

                {profile?.githubUrl && (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-5 bg-card/40 border border-border/20 rounded-2xl hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 shadow-lg relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                        <GithubIcon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">GitHub</p>
                        <p className="text-sm font-semibold text-white truncate flex items-center gap-1">
                          TonySandro <ExternalLink className="w-3.5 h-3.5 text-muted-foreground opacity-50 group-hover:opacity-100 transition-opacity" />
                        </p>
                      </div>
                    </div>
                  </a>
                )}

                {profile?.location && (
                  <div className="p-5 bg-card/40 border border-border/20 rounded-2xl cursor-default shadow-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                          {locale === 'pt' ? 'Localização' : 'Location'}
                        </p>
                        <p className="text-sm font-semibold text-white truncate">{profile.location}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div>
              <ContactForm />
            </div>

          </div>
        </Container>
      </Section>
    </main>
  );
}
