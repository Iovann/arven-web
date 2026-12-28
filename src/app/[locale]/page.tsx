import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArvenLockup, ArvenPattern } from '@/components/brand';
import { LocaleSwitcher } from '@/components/shared/locale-switcher';
import { MasteryStatusBadge } from '@/components/shared/mastery-status-badge';
import { ThemeToggle } from '@/components/shared/theme-toggle';
import { Separator } from '@/components/ui/separator';
import { ApiStatusBadge } from '@/features/health';
import { routing } from '@/i18n/routing';
import { MASTERY_STATUS_ORDER } from '@/types/domain.types';

const STACK_KEYS = ['framework', 'data', 'ui', 'preferences'] as const;

export default async function HomePage({
  params,
}: Readonly<{
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  const t = await getTranslations('home');
  const tCommon = await getTranslations('common');

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-border-strong bg-background">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
          <ArvenLockup hideWordmarkOnMobile />
          <div className="flex items-center gap-2">
            <ApiStatusBadge />
            <LocaleSwitcher />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col">
        <section className="relative overflow-hidden border-b border-border-strong px-6 py-16 md:py-24">
          <div className="absolute inset-0 text-brand-ink">
            <ArvenPattern opacity={0.09} />
          </div>
          <div className="relative z-10 flex max-w-3xl flex-col gap-5">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              &gt; {t('kicker')}
            </p>
            <h1 className="font-display text-4xl font-normal leading-tight tracking-tight md:text-6xl">
              {t('title')}
            </h1>
            <p className="max-w-2xl text-base text-muted-foreground">
              {t('description')}
            </p>
          </div>
        </section>

        <section className="grid border-b border-border-strong md:grid-cols-2">
          <div className="flex flex-col gap-6 border-b border-border-strong p-6 md:border-r md:border-b-0 md:p-10">
            <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              &gt; {t('stackHeading')}
            </h2>
            <dl className="flex flex-col gap-4">
              {STACK_KEYS.map((key) => (
                <div key={key} className="flex flex-col gap-1">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    {t(`stack.${key}.label`)}
                  </dt>
                  <dd className="text-sm font-medium text-foreground">
                    {t(`stack.${key}.value`)}
                  </dd>
                  <Separator className="mt-3" />
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col justify-between gap-6 bg-secondary p-6 md:p-10">
            <div className="flex flex-col gap-5">
              <h2 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                &gt; {t('statusesHeading')}
              </h2>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {MASTERY_STATUS_ORDER.map((status) => (
                  <MasteryStatusBadge
                    key={status}
                    status={status}
                    className="w-full justify-start py-3"
                  />
                ))}
              </div>
            </div>
            <p className="border-t border-border pt-4 text-sm text-muted-foreground">
              {t('statusesNote')}
            </p>
          </div>
        </section>
      </main>

      <footer className="bg-background px-6 py-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 font-mono text-xs text-muted-foreground">
          <span>{tCommon('appName')}</span>
          <span>{tCommon('tagline')}</span>
        </div>
      </footer>
    </div>
  );
}
