import type { Metadata } from 'next';
import { LegalDocument } from '../../../components/legal/LegalDocument';
import { getLocalizedUrl } from '../../../lib/site-url';

const content = {
  pt: {
    title: 'Termos de Uso',
    description: 'Condições de uso do site TONYLABS.',
    introduction: 'Ao acessar este site, você concorda em utilizá-lo de forma lícita e de acordo com estes termos.',
    sections: [
      {
        title: 'Conteúdo do site',
        body: 'O conteúdo apresenta informações profissionais, projetos e produtos. Ele pode ser atualizado ou removido sem aviso prévio e não constitui aconselhamento profissional específico.',
      },
      {
        title: 'Propriedade intelectual',
        body: 'Textos, identidade visual e materiais próprios são protegidos pela legislação aplicável. Tecnologias, marcas e conteúdos de terceiros pertencem aos seus respectivos titulares.',
      },
      {
        title: 'Links e serviços externos',
        body: 'O site pode direcionar para serviços externos. A disponibilidade, o conteúdo e as práticas desses serviços são de responsabilidade dos respectivos operadores.',
      },
      {
        title: 'Limitação de responsabilidade',
        body: 'Embora haja esforço para manter as informações corretas e o site disponível, não há garantia de ausência de erros, interrupções ou incompatibilidades.',
      },
    ],
  },
  en: {
    title: 'Terms of Use',
    description: 'Terms governing use of the TONYLABS website.',
    introduction: 'By accessing this website, you agree to use it lawfully and in accordance with these terms.',
    sections: [
      {
        title: 'Website content',
        body: 'The content presents professional information, projects, and products. It may be updated or removed without notice and does not constitute specific professional advice.',
      },
      {
        title: 'Intellectual property',
        body: 'Original text, visual identity, and materials are protected by applicable law. Third-party technologies, trademarks, and content belong to their respective owners.',
      },
      {
        title: 'External links and services',
        body: 'The website may link to external services. Their availability, content, and practices are the responsibility of their respective operators.',
      },
      {
        title: 'Limitation of liability',
        body: 'While reasonable efforts are made to keep information accurate and the website available, there is no guarantee that it will be free of errors, interruptions, or incompatibilities.',
      },
    ],
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const copy = locale === 'pt' ? content.pt : content.en;
  const canonical = getLocalizedUrl(locale, '/termos');

  return {
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical,
      languages: {
        'pt-BR': getLocalizedUrl('pt', '/termos'),
        en: getLocalizedUrl('en', '/termos'),
      },
    },
  };
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const copy = locale === 'pt' ? content.pt : content.en;

  return <LegalDocument {...copy} sections={[...copy.sections]} />;
}
