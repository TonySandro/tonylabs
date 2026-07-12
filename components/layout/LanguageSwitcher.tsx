"use client";

import { useLocale } from 'next-intl';
import { useParams } from 'next/navigation';
import { Globe } from 'lucide-react';
import { usePathname, useRouter } from '../../i18n/routing';
import { Button } from '../ui/button';

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const label = locale === 'en' ? 'Mudar para Português' : 'Switch to English';

  const toggleLocale = () => {
    const nextLocale = locale === 'en' ? 'pt' : 'en';
    // @ts-expect-error -- next-intl requires an explicit override for dynamic route params
    router.replace({ pathname, params }, { locale: nextLocale });
  };

  return (
    <Button variant="ghost" onClick={toggleLocale} className="h-10 gap-2 px-3 font-mono text-[11px] uppercase tracking-widest" aria-label={label} title={label}>
      <Globe className="h-4 w-4" />
      <span>{locale === 'en' ? 'EN' : 'PT'}</span>
    </Button>
  );
}
