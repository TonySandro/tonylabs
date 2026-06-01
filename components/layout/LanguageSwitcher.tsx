"use client";

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '../../i18n/routing';
import { useParams } from 'next/navigation';
import { Globe } from 'lucide-react';
import { Button } from '../ui/button';

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();

  const toggleLocale = () => {
    const nextLocale = locale === 'en' ? 'pt' : 'en';
    // @ts-expect-error -- next-intl require ts-expect-error when passing dynamic params generic
    router.replace({ pathname, params }, { locale: nextLocale });
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleLocale}
      aria-label="Toggle language"
      title={locale === 'en' ? 'Mudar para Português' : 'Switch to English'}
    >
      <Globe className="h-5 w-5" />
      <span className="sr-only">Toggle language</span>
    </Button>
  );
}
