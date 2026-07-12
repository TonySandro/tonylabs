"use client";

import * as Dialog from '@radix-ui/react-dialog';
import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '../../i18n/routing';
import { Button } from '../ui/button';
import { LanguageSwitcher } from './LanguageSwitcher';

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const t = useTranslations('Navigation');
  const navItems = [
    { label: t('home'), href: '/', number: '01' },
    { label: t('about'), href: '/sobre', number: '02' },
    { label: t('projects'), href: '/projetos', number: '03' },
    { label: t('saas'), href: '/saas', number: '04' },
    { label: t('contact'), href: '/contato', number: '05' },
  ] as const;
  const isActive = (href: string) => href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <div className="flex items-center gap-1 lg:hidden">
      <LanguageSwitcher />
      <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
        <Dialog.Trigger asChild>
          <Button variant="ghost" size="icon" aria-label={t('openMenu')}><Menu className="h-5 w-5" /></Button>
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm" />
          <Dialog.Content className="fixed inset-x-3 top-3 z-[70] flex max-h-[calc(100dvh-1.5rem)] flex-col overflow-y-auto rounded-[1.5rem] border border-border bg-[#0a1018] p-5 shadow-2xl focus:outline-none sm:left-auto sm:right-4 sm:w-[25rem]">
            <div className="mb-8 flex items-center justify-between">
              <Dialog.Title className="flex items-center gap-3 text-sm font-extrabold tracking-[0.16em] text-white">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary/[0.1] font-mono text-xs text-primary">TL</span> TONYLABS
              </Dialog.Title>
              <Dialog.Close asChild>
                <Button variant="ghost" size="icon" aria-label={t('closeMenu')}><X className="h-5 w-5" /></Button>
              </Dialog.Close>
            </div>
            <Dialog.Description className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">{t('primaryNavigation')}</Dialog.Description>
            <nav className="flex flex-col" aria-label={t('primaryNavigation')}>
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  href={item.href as any}
                  className={`group flex items-center justify-between border-t border-border/55 py-4 text-xl font-semibold transition-colors last:border-b ${isActive(item.href) ? 'text-primary' : 'text-white hover:text-primary'}`}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  onClick={() => setIsOpen(false)}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[10px] tracking-widest text-muted-foreground group-hover:text-primary">{item.number}</span>
                </Link>
              ))}
            </nav>
            <Button asChild size="lg" className="mt-8 w-full">
              <Link href="/contato" onClick={() => setIsOpen(false)}>{t('cta')} <ArrowUpRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
