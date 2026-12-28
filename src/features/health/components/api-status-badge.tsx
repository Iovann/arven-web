'use client';

import { useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useHealth } from '../api/use-health';

/**
 * Displays live connection state against the NestJS `GET /api/v1/health` endpoint.
 */
export function ApiStatusBadge() {
  const t = useTranslations('health');
  const { isPending, isSuccess } = useHealth();

  if (isPending) {
    return <Skeleton className="h-6 w-28" aria-label={t('checking')} />;
  }

  return (
    <Badge
      variant={isSuccess ? 'default' : 'outline'}
      className="gap-2 font-mono text-[10px] uppercase tracking-wider"
    >
      <span
        aria-hidden="true"
        className={
          isSuccess
            ? 'size-1.5 rotate-45 bg-primary-foreground'
            : 'size-1.5 rotate-45 border border-muted-foreground'
        }
      />
      <span>{isSuccess ? t('online') : t('offline')}</span>
    </Badge>
  );
}
