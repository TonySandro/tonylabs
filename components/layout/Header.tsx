"use client";

import { useTranslations } from 'next-intl';
import { ArrowUpRight } from 'lucide-react';
import { Link, usePathname } from '../../i18n/routing';
import { Button } from '../ui/button';
import { Container } from '../ui/container';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MobileMenu } from './MobileMenu';

export function Header() {
  const t = useTranslations('Navigation');
  const pathname = usePathname();
  const navItems = [
    { label: t('home'), href: '/' },
    { label: t('about'), href: '/sobre' },
    { label: t('projects'), href: '/projetos' },
    { label: t('saas'), href: '/saas' },
    { label: t('contact'), href: '/contato' },
  ] as const;
  const isActive = (href: string) => href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <a href="#main-content" className="fixed left-4 top-3 z-[100] -translate-y-20 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-primary-foreground transition-transform focus:translate-y-0">
        {t('skipToContent')}
      </a>
      <header className="sticky top-0 z-50 w-full border-b border-white/[0.06] bg-background/78 backdrop-blur-xl">
        <Container>
          <div className="flex h-[4.5rem] items-center justify-between gap-6">
            <Link href="/" className="group flex shrink-0 items-center gap-3" aria-label="TonyLabs — Home">
              <span className="grid h-9 w-9 place-items-center rounded-xl border border-primary/25 bg-primary/[0.08] font-mono text-sm font-bold text-primary transition-colors group-hover:bg-primary/[0.14]">TL</span>
              <span className="text-sm font-extrabold tracking-[0.16em] text-white">TONYLABS</span>
            </Link>

            <nav className="hidden items-center gap-1 lg:flex" aria-label={t('primaryNavigation')}>
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  href={item.href as any}
                  className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${isActive(item.href) ? 'bg-white/[0.055] text-white' : 'text-muted-foreground hover:bg-white/[0.035] hover:text-white'}`}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                >
                  {item.label}
                  {isActive(item.href) && <span className="absolute inset-x-3 -bottom-[1.15rem] h-px bg-primary" />}
                </Link>
              ))}
            </nav>

            <div className="hidden items-center gap-2 lg:flex">
              <LanguageSwitcher />
              <Button asChild>
                <Link href="/contato">{t('cta')} <ArrowUpRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
            <MobileMenu />
          </div>
        </Container>
      </header>
    </>
  );
}
