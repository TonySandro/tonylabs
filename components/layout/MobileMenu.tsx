"use client";

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '../../i18n/routing';
import { Button } from '../ui/button';
import { LanguageSwitcher } from './LanguageSwitcher';

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const t = useTranslations('Navigation');

  const navItems = [
    { label: t('home'), href: '/' },
    { label: t('about'), href: '/sobre' },
    { label: t('projects'), href: '/projetos' },
    { label: t('saas'), href: '/saas' },
    { label: t('blog'), href: '/blog' },
    { label: t('contact'), href: '/contato' },
  ];

  const closeMenu = () => setIsOpen(false);

  return (
    <div className="md:hidden flex items-center gap-2">
      <LanguageSwitcher />
      
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Menu"
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </Button>

      {isOpen && (
        <div className="absolute top-16 left-0 right-0 z-50 flex flex-col bg-background/95 backdrop-blur border-b p-4 shadow-lg h-[calc(100vh-4rem)]">
          <nav className="flex flex-col space-y-4 text-lg">
            {navItems.map((item) => (
              <Link
                key={item.href}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                href={item.href as any}
                className="font-medium text-muted-foreground hover:text-foreground transition-colors"
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-border mt-4">
              <Button asChild className="w-full" onClick={closeMenu}>
                <Link href="/contato">{t('cta')}</Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
