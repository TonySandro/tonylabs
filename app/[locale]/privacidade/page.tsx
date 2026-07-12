import type { Metadata } from 'next';
import { LegalDocument } from '../../../components/legal/LegalDocument';
import { getLocalizedUrl } from '../../../lib/site-url';

const content = {
  pt: {
    title: 'Política de Privacidade',
    description: 'Como o site TONYLABS trata informações e protege sua privacidade.',
    introduction: 'Esta política explica quais informações podem ser tratadas quando você visita este site ou entra em contato.',
    sections: [
      {
        title: 'Formulário de contato',
        body: 'O formulário prepara uma mensagem no aplicativo de e-mail do seu dispositivo. O site não recebe nem armazena os campos preenchidos; o envio só acontece após sua confirmação no aplicativo de e-mail.',
      },
      {
        title: 'Dados técnicos',
        body: 'O provedor de hospedagem pode registrar dados técnicos básicos, como endereço IP, navegador e horário de acesso, para segurança, diagnóstico e operação do serviço.',
      },
      {
        title: 'Links externos',
        body: 'Links para plataformas externas seguem as políticas de privacidade dos respectivos serviços. Consulte essas políticas antes de fornecer informações pessoais.',
      },
      {
        title: 'Contato',
        body: 'Para dúvidas sobre privacidade ou para solicitar informações relacionadas aos seus dados, use os canais disponíveis na página de contato.',
      },
    ],
  },
  en: {
    title: 'Privacy Policy',
    description: 'How the TONYLABS website handles information and protects your privacy.',
    introduction: 'This policy explains what information may be processed when you visit this website or get in touch.',
    sections: [
      {
        title: 'Contact form',
        body: 'The form prepares a message in your device email app. The website does not receive or store the fields you enter; the message is sent only after you confirm it in your email app.',
      },
      {
        title: 'Technical data',
        body: 'The hosting provider may log basic technical data such as IP address, browser, and access time for security, diagnostics, and service operation.',
      },
      {
        title: 'External links',
        body: 'Links to external platforms are governed by the privacy policies of those services. Review those policies before providing personal information.',
      },
      {
        title: 'Contact',
        body: 'For privacy questions or requests concerning your data, use the channels available on the contact page.',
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
  const canonical = getLocalizedUrl(locale, '/privacidade');

  return {
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical,
      languages: {
        'pt-BR': getLocalizedUrl('pt', '/privacidade'),
        en: getLocalizedUrl('en', '/privacidade'),
      },
    },
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const copy = locale === 'pt' ? content.pt : content.en;

  return <LegalDocument {...copy} sections={[...copy.sections]} />;
}
