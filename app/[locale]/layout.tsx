import { Inter } from 'next/font/google';
import '../globals.css';
import type { Metadata } from 'next';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { routing } from '../../i18n/routing';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://tonylabs.dev';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isPt = locale === 'pt';

  return {
    metadataBase: new URL(BASE_URL),
    title: {
      default: isPt
        ? 'Tony Sandro | Engenheiro de Software & Criador de SaaS'
        : 'Tony Sandro | Software Engineer & SaaS Builder',
      template: '%s | Tony Sandro',
    },
    description: isPt
      ? 'Engenheiro de Software especializado em arquiteturas escaláveis, microsserviços, DevOps e produtos SaaS de alto impacto. Construindo o futuro digital.'
      : 'Software Engineer specializing in scalable architectures, microservices, DevOps and high-impact SaaS products. Building the digital future.',
    keywords: isPt
      ? ['Software Engineer', 'SaaS Builder', 'Backend', 'Node.js', 'TypeScript', 'Next.js', 'DevOps', 'AWS', 'Microservices', 'Tony Sandro']
      : ['Software Engineer', 'SaaS Builder', 'Backend', 'Node.js', 'TypeScript', 'Next.js', 'DevOps', 'AWS', 'Microservices', 'Tony Sandro'],
    authors: [{ name: 'Tony Sandro', url: BASE_URL }],
    creator: 'Tony Sandro',
    openGraph: {
      type: 'website',
      locale: isPt ? 'pt_BR' : 'en_US',
      alternateLocale: isPt ? 'en_US' : 'pt_BR',
      url: `${BASE_URL}/${locale}`,
      siteName: 'Tony Sandro',
      title: isPt
        ? 'Tony Sandro | Engenheiro de Software & Criador de SaaS'
        : 'Tony Sandro | Software Engineer & SaaS Builder',
      description: isPt
        ? 'Engenheiro de Software especializado em arquiteturas escaláveis, microsserviços, DevOps e produtos SaaS de alto impacto.'
        : 'Software Engineer specializing in scalable architectures, microservices, DevOps and high-impact SaaS products.',
      images: [
        {
          url: `${BASE_URL}/avatar.jpg`,
          width: 800,
          height: 800,
          alt: 'Tony Sandro',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: isPt
        ? 'Tony Sandro | Engenheiro de Software & Criador de SaaS'
        : 'Tony Sandro | Software Engineer & SaaS Builder',
      description: isPt
        ? 'Engenheiro de Software especializado em arquiteturas escaláveis, microsserviços e SaaS.'
        : 'Software Engineer specializing in scalable architectures, microservices and SaaS.',
      images: [`${BASE_URL}/avatar.jpg`],
      creator: '@tonysandro',
    },
    alternates: {
      canonical: `${BASE_URL}/${locale}`,
      languages: {
        'pt-BR': `${BASE_URL}/pt`,
        'en': `${BASE_URL}/en`,
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}


export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Tony Sandro',
              url: BASE_URL,
              image: `${BASE_URL}/avatar.jpg`,
              sameAs: [
                'https://github.com/TonySandro',
                'https://linkedin.com/in/tonysandro',
                'https://twitter.com/tonysandro',
              ],
              jobTitle: 'Software Engineer',
              worksFor: {
                '@type': 'Organization',
                name: 'TonyLabs'
              }
            })
          }}
        />
      </head>
      <body className={`${inter.variable} font-sans flex flex-col min-h-screen`}>
        <NextIntlClientProvider messages={messages}>
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
