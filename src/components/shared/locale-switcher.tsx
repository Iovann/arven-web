'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { usePathname, useRouter } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';

/**
 * Switches between `/en` (default) and `/fr` using next-intl URL routing.
 */
export function LocaleSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const activeLocale = useLocale() as Locale;
  const t = useTranslations('locale');
  const [isPending, startTransition] = useTransition();

  const nextLocale: Locale = activeLocale === 'fr' ? 'en' : 'fr';

  const handleSwitch = () => {
    startTransition(() => {
      router.replace(pathname, { locale: nextLocale });
    });
  };

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      disabled={isPending}
      onClick={handleSwitch}
      aria-label={t('ariaLabel')}
      className="border-strong font-mono text-xs uppercase tracking-wider"
    >
      {t(activeLocale)}
    </Button>
  );
}
