import { ArrowUpRight, Mail } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '../../i18n/routing';
import { Container } from '../ui/container';
import { GithubIcon, LinkedinIcon } from '../ui/social-icons';

export function Footer() {
  const tNav = useTranslations('Navigation');
  const tFooter = useTranslations('Footer');
  const navItems = [
    { label: tNav('about'), href: '/sobre' },
    { label: tNav('projects'), href: '/projetos' },
    { label: tNav('saas'), href: '/saas' },
    { label: tNav('contact'), href: '/contato' },
  ] as const;

  return (
    <footer className="border-t border-white/[0.06] bg-[#05080c] py-14 md:py-16">
      <Container>
        <div className="grid gap-12 border-b border-border/55 pb-12 md:grid-cols-[1.25fr_0.75fr_1fr]">
          <div className="max-w-sm">
            <Link href="/" className="mb-5 inline-flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl border border-primary/25 bg-primary/[0.08] font-mono text-xs font-bold text-primary">TL</span>
              <span className="text-sm font-extrabold tracking-[0.16em]">TONYLABS</span>
            </Link>
            <p className="text-pretty text-sm leading-6 text-muted-foreground">{tFooter('description')}</p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-400/[0.06] px-3 py-1.5 text-xs text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_10px_#6ee7b7]" />
              {tFooter('availability')}
            </div>
          </div>

          <div>
            <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-white">{tFooter('links')}</h2>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    href={item.href as any}
                    className="inline-flex transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-5 text-xs font-bold uppercase tracking-[0.16em] text-white">{tFooter('connect')}</h2>
            <div className="space-y-3">
              <a href="mailto:tonysduarte101@gmail.com" className="group flex items-center justify-between rounded-xl border border-border/55 bg-white/[0.02] px-4 py-3 text-sm text-muted-foreground transition-colors hover:border-primary/30 hover:text-white">
                <span className="flex items-center gap-3"><Mail className="h-4 w-4 text-primary" /> E-mail</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <div className="grid grid-cols-2 gap-3">
                <a href="https://github.com/TonySandro" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-xl border border-border/55 bg-white/[0.02] px-4 py-3 text-sm text-muted-foreground transition-colors hover:border-primary/30 hover:text-white"><GithubIcon className="h-4 w-4" /> GitHub</a>
                <a href="https://www.linkedin.com/in/tony-duarte" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-xl border border-border/55 bg-white/[0.02] px-4 py-3 text-sm text-muted-foreground transition-colors hover:border-primary/30 hover:text-white"><LinkedinIcon className="h-4 w-4" /> LinkedIn</a>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-7 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} TonyLabs. {tFooter('rights')}</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em]">{tFooter('builtWith')}</p>
        </div>
      </Container>
    </footer>
  );
}
