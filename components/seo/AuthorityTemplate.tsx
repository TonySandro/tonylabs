import React from 'react';
import type { Metadata } from 'next';
import { Container } from '../ui/container';
import { Section } from '../ui/section';
import { Button } from '../ui/button';
import { Link } from '../../i18n/routing';
import { getFAQSchema, getBreadcrumbSchema } from '../../lib/json-ld';
import { getLocalizedUrl } from '../../lib/site-url';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';

export interface FAQItem {
  question: string;
  answer: string;
}

export interface AuthorityPageProps {
  locale: string;
  slug: string;
  title: string;
  seoTitle?: string;
  seoDescription?: string;
  badge: string;
  intro: string;
  coreSkills: string[];
  cases: { title: string; description: string; link: string }[];
  faqs: FAQItem[];
}

export function generateAuthorityMetadata({
  locale,
  slug,
  seoTitle,
  seoDescription,
}: {
  locale: string;
  slug: string;
  seoTitle: string;
  seoDescription: string;
}): Metadata {
  const canonical = getLocalizedUrl(locale, slug as Parameters<typeof getLocalizedUrl>[1]);

  return {
    title: `${seoTitle} | TONYLABS`,
    description: seoDescription,
    alternates: {
      canonical,
      languages: {
        'pt-BR': getLocalizedUrl('pt', slug as Parameters<typeof getLocalizedUrl>[1]),
        'en': getLocalizedUrl('en', slug as Parameters<typeof getLocalizedUrl>[1]),
      },
    },
    openGraph: {
      title: `${seoTitle} | TONYLABS`,
      description: seoDescription,
      url: canonical,
    },
  };
}

export function AuthorityTemplate({
  locale,
  slug,
  title,
  badge,
  intro,
  coreSkills,
  cases,
  faqs,
}: AuthorityPageProps) {
  const isPt = locale === 'pt';
  const faqSchema = getFAQSchema(faqs);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: `/${locale}` },
    { name: title, url: `/${locale}/${slug}` },
  ]);

  return (
    <main className="min-h-screen text-white bg-background pt-24 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Section padding="lg" className="border-b border-border/10 bg-card/10">
        <Container className="max-w-5xl">
          <span className="text-cyan-400 text-xs font-mono font-bold tracking-widest uppercase mb-4 block">
            {badge}
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-white leading-tight">
            {title}
          </h1>
          <p className="text-neutral-300 text-lg md:text-xl leading-relaxed max-w-3xl font-light">
            {intro}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button asChild size="lg" className="shadow-lg shadow-cyan-500/20">
              <Link href="/contato">
                {isPt ? 'Falar com Especialista' : 'Get in Touch'} &rarr;
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/projetos">
                {isPt ? 'Ver Projetos Técnicos' : 'View Technical Projects'}
              </Link>
            </Button>
          </div>
        </Container>
      </Section>

      {/* Core Skills & Expertise */}
      <Section padding="lg" className="border-b border-border/10">
        <Container className="max-w-5xl">
          <h2 className="text-2xl font-bold text-white mb-8 tracking-wide border-l-4 border-cyan-400 pl-4">
            {isPt ? 'Competências Técnicas & Arquitetura' : 'Technical Skills & Architecture'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {coreSkills.map((skill, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-neutral-900/60 border border-neutral-800 flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <span className="text-neutral-200 text-sm font-medium">{skill}</span>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Real Cases & Projects */}
      <Section padding="lg" className="border-b border-border/10 bg-card/20">
        <Container className="max-w-5xl">
          <h2 className="text-2xl font-bold text-white mb-8 tracking-wide border-l-4 border-indigo-400 pl-4">
            {isPt ? 'Estudos de Caso & Aplicações Reais' : 'Case Studies & Real Applications'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cases.map((c, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-indigo-500/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">{c.title}</h3>
                  <p className="text-neutral-400 text-xs leading-relaxed font-light mb-4">
                    {c.description}
                  </p>
                </div>
                <Link
                  href={c.link as Parameters<typeof Link>[0]['href']}
                  className="text-xs font-bold text-indigo-400 hover:underline inline-flex items-center gap-1"
                >
                  {isPt ? 'Ver Estudo Completo' : 'Read Full Case'} <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* FAQ Section with FAQPage Schema */}
      <Section padding="lg" className="border-b border-border/10">
        <Container className="max-w-5xl">
          <h2 className="text-2xl font-bold text-white mb-8 tracking-wide border-l-4 border-emerald-400 pl-4">
            {isPt ? 'Perguntas Frequentes (FAQ)' : 'Frequently Asked Questions (FAQ)'}
          </h2>
          <div className="space-y-6">
            {faqs.map((faq, idx) => (
              <div key={idx} className="p-6 rounded-xl bg-neutral-900/40 border border-neutral-800">
                <h3 className="text-base font-semibold text-white mb-2">{faq.question}</h3>
                <p className="text-neutral-300 text-sm leading-relaxed font-light">{faq.answer}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Final Contact CTA */}
      <Section padding="lg">
        <Container className="max-w-4xl text-center">
          <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-r from-cyan-950/40 via-neutral-900 to-indigo-950/40 border border-neutral-800 shadow-2xl">
            <h3 className="text-3xl font-extrabold text-white mb-4">
              {isPt ? 'Precisa de um Especialista para seu Projeto?' : 'Need an Expert for Your Project?'}
            </h3>
            <p className="text-neutral-300 text-sm max-w-xl mx-auto mb-8 font-light">
              {isPt
                ? 'Entre em contato para discutir arquitetura de software, consultoria técnica ou contratação de engenharia backend.'
                : 'Get in touch to discuss software architecture, technical consulting, or backend engineering contracts.'}
            </p>
            <Button asChild size="lg" className="shadow-xl shadow-cyan-500/20">
              <Link href="/contato">
                {isPt ? 'Iniciar Conversa' : 'Start Conversation'}
              </Link>
            </Button>
          </div>
        </Container>
      </Section>
    </main>
  );
}
