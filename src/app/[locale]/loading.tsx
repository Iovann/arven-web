import { useTranslations } from 'next-intl';

export default function Loading() {
  const t = useTranslations('common');

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[40vh] flex-col items-center justify-center gap-3 p-8"
    >
      <span className="size-3 rotate-45 border border-border-strong bg-primary" />
      <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
        {t('loading')}
      </p>
    </div>
  );
}
