import { Inter } from 'next/font/google';
import '../globals.css';
import type { Metadata } from 'next';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Header } from '../../components/layout/Header';
import { Footer } from '../../components/layout/Footer';
import { Analytics } from '../../components/seo/Analytics';
import { routing } from '../../i18n/routing';
import { getPersonSchema, getWebSiteSchema } from '../../lib/json-ld';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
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
      default: 'Tony Sandro | Software Engineer | TONYLABS',
      template: '%s | TONYLABS',
    },
    description: isPt
      ? 'Software Engineer especializado em Node.js, TypeScript, Microsserviços, AWS, DevOps e desenvolvimento de plataformas SaaS.'
      : 'Software Engineer specializing in Node.js, TypeScript, Microservices, AWS, DevOps, and SaaS platform development.',
    keywords: [
      'Software Engineer',
      'Node.js',
      'TypeScript',
      'Microsserviços',
      'Microservices',
      'AWS',
      'DevOps',
      'SaaS',
      'Tony Sandro',
      'TONYLABS',
    ],
    authors: [{ name: 'Tony Sandro', url: BASE_URL }],
    creator: 'Tony Sandro',
    openGraph: {
      type: 'website',
      locale: isPt ? 'pt_BR' : 'en_US',
      alternateLocale: isPt ? 'en_US' : 'pt_BR',
      url: `${BASE_URL}/${locale}`,
      siteName: 'TONYLABS',
      title: 'Tony Sandro | Software Engineer | TONYLABS',
      description: isPt
        ? 'Software Engineer especializado em Node.js, TypeScript, Microsserviços, AWS, DevOps e desenvolvimento de plataformas SaaS.'
        : 'Software Engineer specializing in Node.js, TypeScript, Microservices, AWS, DevOps, and SaaS platform development.',
      images: [
        {
          url: `${BASE_URL}/avatar.jpg`,
          width: 800,
          height: 800,
          alt: 'Tony Sandro | TONYLABS',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Tony Sandro | Software Engineer | TONYLABS',
      description: isPt
        ? 'Software Engineer especializado em Node.js, TypeScript, Microsserviços, AWS e SaaS.'
        : 'Software Engineer specializing in Node.js, TypeScript, Microservices, AWS and SaaS.',
      images: [`${BASE_URL}/avatar.jpg`],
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
  const personSchema = getPersonSchema();
  const websiteSchema = getWebSiteSchema();

  return (
    <html lang={locale}>
      <head>
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
      </head>
      <body className={`${inter.variable} font-sans flex flex-col min-h-screen bg-neutral-950 text-neutral-100`}>
        <NextIntlClientProvider messages={messages}>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
