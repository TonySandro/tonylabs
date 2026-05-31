import {useTranslations} from 'next-intl';

export default function ProjectsPage() {
  const t = useTranslations('ProjectsPage');
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-extrabold tracking-tight text-white mb-4">
        {t('title')}
      </h1>
      <p className="text-neutral-400">Under construction</p>
    </main>
  );
}
