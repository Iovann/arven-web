import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'fr'],
  defaultLocale: 'en',
  // Always prefix locale in URL: `/en` (default fallback) and `/fr`.
  localePrefix: 'always',
  // Automatically negotiates locale from Accept-Language + cookie override.
  localeDetection: true,
});

export type Locale = (typeof routing.locales)[number];
