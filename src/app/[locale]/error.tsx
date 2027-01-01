'use client';

import { useTranslations } from 'next-intl';

export interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  const t = useTranslations('errors');
  const tCommon = useTranslations('common');

  return (
    <main className="mx-auto flex min-h-[60vh] w-full max-w-xl flex-col justify-center gap-6 px-6 py-16">
      <div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-8">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          {error.digest ? `REF ${error.digest}` : 'ARVEN'}
        </p>
        <h1 className="font-display text-3xl font-normal tracking-tight">
          {t('title')}
        </h1>
        <p className="text-sm text-muted-foreground">{t('description')}</p>
        <div className="pt-2">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {tCommon('retry')}
          </button>
        </div>
      </div>
    </main>
  );
}
