import React from 'react';
import type { Metadata } from 'next';
import { Container } from '../ui/container';
import { Section } from '../ui/section';
import { Button } from '../ui/button';
import { Link } from '../../i18n/routing';
import { getBreadcrumbSchema } from '../../lib/json-ld';
import { getLocalizedUrl } from '../../lib/site-url';
import { FileText, Mail, ArrowUpRight, Award, ShieldCheck } from 'lucide-react';

export interface RecruitmentPageProps {
  locale: string;
  slug: string;
  roleTitle: string;
  seoTitle?: string;
  seoDescription?: string;
  headline: string;
  summary: string;
  highlights: string[];
  techCategories: { category: string; items: string[] }[];
}

export function generateRecruitmentMetadata({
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
    title: `${seoTitle} | Tony Sandro | TONYLABS`,
    description: seoDescription,
    alternates: {
      canonical,
      languages: {
        'pt-BR': getLocalizedUrl('pt', slug as Parameters<typeof getLocalizedUrl>[1]),
        'en': getLocalizedUrl('en', slug as Parameters<typeof getLocalizedUrl>[1]),
      },
    },
    openGraph: {
      title: `${seoTitle} | Tony Sandro | TONYLABS`,
      description: seoDescription,
      url: canonical,
    },
  };
}

export function RecruitmentTemplate({
  locale,
  slug,
  roleTitle,
  headline,
  summary,
  highlights,
  techCategories,
}: RecruitmentPageProps) {
  const isPt = locale === 'pt';
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', url: `/${locale}` },
    { name: roleTitle, url: `/${locale}/${slug}` },
  ]);

  return (
    <main className="min-h-screen text-white bg-background pt-24 pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Section padding="lg" className="border-b border-border/10 bg-card/10">
        <Container className="max-w-5xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-6">
            <ShieldCheck className="w-4 h-4" />
            <span>{isPt ? 'Disponível para Oportunidades' : 'Available for Opportunities'}</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-white leading-tight">
            {roleTitle}
          </h1>
          <p className="text-xl text-emerald-400 font-semibold mb-4">{headline}</p>
          <p className="text-neutral-300 text-base md:text-lg leading-relaxed max-w-3xl font-light mb-8">
            {summary}
          </p>

          <div className="flex flex-wrap gap-4">
            <Button asChild size="lg" className="shadow-lg shadow-emerald-500/20">
              <Link href="/contato">
                <Mail className="w-4 h-4 mr-2" />
                {isPt ? 'Entrar em Contato' : 'Contact Tony'}
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/curriculo">
                <FileText className="w-4 h-4 mr-2" />
                {isPt ? 'Ver Currículo Completo' : 'View Full Resume'}
              </Link>
            </Button>
          </div>
        </Container>
      </Section>

      {/* Key Highlights */}
      <Section padding="lg" className="border-b border-border/10">
        <Container className="max-w-5xl">
          <h2 className="text-2xl font-bold text-white mb-8 tracking-wide border-l-4 border-emerald-400 pl-4">
            {isPt ? 'Destaques Profissionais & Diferenciais' : 'Professional Highlights & Core Values'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {highlights.map((h, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-neutral-900/60 border border-neutral-800 flex items-start gap-3">
                <Award className="w-5 h-5 text-emerald-400 shrink-0 mt-1" />
                <span className="text-neutral-200 text-sm leading-relaxed">{h}</span>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Technologies & Expertise */}
      <Section padding="lg" className="border-b border-border/10 bg-card/20">
        <Container className="max-w-5xl">
          <h2 className="text-2xl font-bold text-white mb-8 tracking-wide border-l-4 border-cyan-400 pl-4">
            {isPt ? 'Stack Tecnológica Dominada' : 'Mastered Tech Stack'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {techCategories.map((cat, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800">
                <h3 className="text-sm font-bold text-cyan-400 uppercase tracking-wider mb-4">
                  {cat.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 bg-neutral-800 border border-neutral-700 text-xs rounded-md text-neutral-300 font-mono"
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

      {/* Featured Projects & Case Studies */}
      <Section padding="lg" className="border-b border-border/10">
        <Container className="max-w-5xl">
          <h2 className="text-2xl font-bold text-white mb-8 tracking-wide border-l-4 border-indigo-400 pl-4">
            {isPt ? 'Projetos de Impacto & Estudos de Caso' : 'High Impact Projects & Case Studies'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800">
              <h3 className="text-lg font-bold text-white mb-2">
                {isPt ? 'Microsserviços de Backoffice Financeiro' : 'Financial Backoffice Microservices'}
              </h3>
              <p className="text-xs text-neutral-400 mb-4 leading-relaxed font-light">
                {isPt
                  ? 'Arquitetura de microsserviços em Node.js com RabbitMQ, Redis e AWS Fargate, reduzindo latência em 65%.'
                  : 'Node.js microservices with RabbitMQ, Redis, and AWS Fargate, reducing API latency by 65%.'}
              </p>
              <Link
                href={`/projetos/microservices-backoffice` as Parameters<typeof Link>[0]['href']}
                className="text-xs font-bold text-indigo-400 hover:underline inline-flex items-center gap-1"
              >
                {isPt ? 'Ver Detalhes do Projeto' : 'View Project Details'} <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800">
              <h3 className="text-lg font-bold text-white mb-2">
                {isPt ? 'NPP Avalia — Plataforma SaaS' : 'NPP Avalia — SaaS Platform'}
              </h3>
              <p className="text-xs text-neutral-400 mb-4 leading-relaxed font-light">
                {isPt
                  ? 'Solução SaaS multitenant para avaliação psicopedagógica com inteligência analítica.'
                  : 'Multitenant SaaS application built with Next.js, Node.js, and automated pipelines.'}
              </p>
              <Link
                href={`/saas/npp-avalia` as Parameters<typeof Link>[0]['href']}
                className="text-xs font-bold text-indigo-400 hover:underline inline-flex items-center gap-1"
              >
                {isPt ? 'Conhecer SaaS' : 'View SaaS Details'} <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      {/* Recruiter Contact Callout */}
      <Section padding="lg">
        <Container className="max-w-4xl text-center">
          <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-r from-emerald-950/40 via-neutral-900 to-cyan-950/40 border border-neutral-800 shadow-2xl">
            <h3 className="text-3xl font-extrabold text-white mb-4">
              {isPt ? 'Interessado em Contratar Tony Sandro?' : 'Interested in Hiring Tony Sandro?'}
            </h3>
            <p className="text-neutral-300 text-sm max-w-xl mx-auto mb-8 font-light">
              {isPt
                ? 'Disponível para posições Senior Backend Engineer, Tech Lead ou Consultoria de Arquitetura.'
                : 'Available for Senior Backend Engineer, Tech Lead, or Architecture Consulting roles.'}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild size="lg" className="shadow-xl shadow-emerald-500/20">
                <Link href="/contato">
                  {isPt ? 'Enviar Mensagem' : 'Send Message'}
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/sobre">
                  {isPt ? 'Conhecer Trajetória' : 'Learn Full Trajectory'}
                </Link>
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
