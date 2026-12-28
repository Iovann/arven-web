import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';

export default async function NotFound() {
  const t = await getTranslations('notFound');
  const tCommon = await getTranslations('common');

  return (
    <main className="mx-auto flex min-h-[70vh] w-full max-w-xl flex-col justify-center gap-6 px-6 py-16">
      <div className="flex flex-col gap-3 border border-border-strong bg-card p-8 shadow-neo-blue">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          &gt; {t('kicker')}
        </p>
        <h1 className="font-display text-4xl font-normal tracking-tight">
          {t('title')}
        </h1>
        <p className="text-sm text-muted-foreground">{t('description')}</p>
        <div className="pt-2">
          <Link
            href="/"
            className="active-neo inline-flex items-center border border-border-strong bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-neo"
          >
            {tCommon('goHome')}
          </Link>
        </div>
      </div>
    </main>
  );
}
