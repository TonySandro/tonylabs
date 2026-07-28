import { useTranslations } from 'next-intl';
import { Link } from '../../i18n/routing';
import { Button } from '../ui/button';
import { Container } from '../ui/container';
import { LanguageSwitcher } from './LanguageSwitcher';
import { MobileMenu } from './MobileMenu';

export function Header() {
  const t = useTranslations('Navigation');

  const navItems = [
    { label: t('home'), href: '/' },
    { label: t('about'), href: '/sobre' },
    { label: t('projects'), href: '/projetos' },
    { label: t('saas'), href: '/saas' },
    { label: t('blog'), href: '/blog' },
    { label: t('contact'), href: '/contato' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-primary font-bold text-xl">&gt;_</span>
            <span className="font-bold text-xl tracking-tight">TONYLABS</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                href={item.href as any}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <LanguageSwitcher />
            <Button asChild variant="outline">
              <Link href="/contato">{t('cta')}</Link>
            </Button>
          </div>

          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
