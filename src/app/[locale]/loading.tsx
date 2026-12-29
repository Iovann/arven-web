import { useTranslations } from 'next-intl';
import { ArvenLoader } from '@/components/brand';

export default function Loading() {
  const t = useTranslations('common');

  return (
    <div className="flex min-h-[40vh] items-center justify-center p-8">
      <ArvenLoader size="md" label={t('loading')} />
    </div>
  );
}
