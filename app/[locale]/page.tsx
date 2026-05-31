import { useTranslations } from 'next-intl';
import Link from 'next/link';
import * as Dialog from '@radix-ui/react-dialog';
import { Sparkles, Globe, X } from 'lucide-react';

export default function HomePage() {
  const t = useTranslations('HomePage');

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24 relative overflow-hidden select-none">
      {/* Background glow effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-purple-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-[120px] pointer-events-none" />

      {/* Header / Navbar */}
      <header className="fixed top-0 left-0 right-0 h-16 border-b border-white/5 bg-black/20 backdrop-blur-md z-50 flex items-center justify-between px-8">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-purple-400 animate-pulse" />
          <span className="font-semibold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-white via-neutral-200 to-neutral-400">
            TONYLABS
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm text-neutral-400 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
            <Globe className="w-4 h-4 text-purple-400" />
            <Link href="/en" className="hover:text-white transition-colors">
              EN
            </Link>
            <span className="text-neutral-600">|</span>
            <Link href="/pt" className="hover:text-white transition-colors">
              PT
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center flex-1 max-w-3xl text-center z-10 pt-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/5 text-purple-300 text-xs font-medium mb-8">
          <Sparkles className="w-3.5 h-3.5" />
          Next.js Foundation Ready
        </div>

        <h1 className="text-6xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white via-neutral-100 to-neutral-500 mb-6">
          {t('title')}
        </h1>

        <p className="text-lg text-neutral-400 max-w-xl mx-auto mb-8 font-light leading-relaxed">
          {t('description')}
        </p>

        <div className="text-xs text-neutral-500 border border-neutral-800 bg-neutral-900/50 px-4 py-2 rounded-lg font-mono">
          {t('subtitle')}
        </div>

        {/* Radix Dialog Demo Button */}
        <div className="mt-12">
          <Dialog.Root>
            <Dialog.Trigger asChild>
              <button className="px-6 py-3 rounded-xl bg-white text-black font-semibold hover:bg-neutral-200 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_25px_rgba(255,255,255,0.25)] transform hover:-translate-y-0.5">
                Explore Core Stack
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" />
              <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md p-6 rounded-2xl bg-neutral-900 border border-white/10 shadow-2xl z-50 focus:outline-none">
                <div className="flex justify-between items-start mb-4">
                  <Dialog.Title className="text-xl font-bold text-white flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-purple-400" />
                    Stack Architecture
                  </Dialog.Title>
                  <Dialog.Close asChild>
                    <button className="text-neutral-400 hover:text-white rounded-lg p-1 transition-colors">
                      <X className="w-5 h-5" />
                    </button>
                  </Dialog.Close>
                </div>

                <Dialog.Description className="text-neutral-400 text-sm mb-6 font-light">
                  This base boilerplate utilizes premium styling and structure for modern,
                  high-performance web experiences.
                </Dialog.Description>

                <div className="space-y-3 font-mono text-xs">
                  <div className="flex justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                    <span className="text-neutral-400">Framework</span>
                    <span className="text-purple-300 font-semibold">Next.js 15 (App Router)</span>
                  </div>
                  <div className="flex justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                    <span className="text-neutral-400">Type System</span>
                    <span className="text-blue-300 font-semibold">TypeScript</span>
                  </div>
                  <div className="flex justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                    <span className="text-neutral-400">Styling Engine</span>
                    <span className="text-teal-300 font-semibold">Tailwind CSS</span>
                  </div>
                  <div className="flex justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                    <span className="text-neutral-400">UI Primitives</span>
                    <span className="text-orange-300 font-semibold">Radix UI</span>
                  </div>
                  <div className="flex justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                    <span className="text-neutral-400">Localization</span>
                    <span className="text-pink-300 font-semibold">next-intl (i18n)</span>
                  </div>
                </div>

                <div className="mt-6 flex justify-end">
                  <Dialog.Close asChild>
                    <button className="px-4 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-white text-sm font-medium transition-colors">
                      Close
                    </button>
                  </Dialog.Close>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>

      {/* Footer */}
      <footer className="w-full text-center text-xs text-neutral-600 border-t border-white/5 pt-8 z-10">
        &copy; {new Date().getFullYear()} TonyLabs. Created with passion.
      </footer>
    </main>
  );
}
