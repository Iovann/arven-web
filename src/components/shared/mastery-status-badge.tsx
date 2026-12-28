'use client';

import { useTranslations } from 'next-intl';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import type { MasteryStatus } from '@/types/domain.types';
import { getMasteryTone } from '@/utils/mastery.utils';

export interface MasteryStatusBadgeProps {
  status: MasteryStatus;
  className?: string;
}

const TONE_CLASS_NAMES: Record<ReturnType<typeof getMasteryTone>, string> = {
  certified: 'border-primary bg-primary text-primary-foreground',
  warm: 'border-border-strong bg-secondary text-foreground',
  consolidate: 'border-border-strong bg-card text-muted-foreground',
  none: 'border-border bg-background text-muted-foreground',
};

const INDICATOR_CLASS_NAMES: Record<ReturnType<typeof getMasteryTone>, string> = {
  certified: 'bg-primary-foreground border-primary-foreground',
  warm: 'border-brand-ink bg-brand-ink/40',
  consolidate: 'border-muted-foreground',
  none: 'border-dashed border-muted-foreground',
};

/**
 * Displays one of the 4 official ARVEN mastery statuses using semantic Ink Blue tokens.
 */
export function MasteryStatusBadge({ status, className }: MasteryStatusBadgeProps) {
  const t = useTranslations('mastery');
  const tone = getMasteryTone(status);

  return (
    <Badge
      variant="outline"
      className={cn(
        'h-auto gap-2 px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider',
        TONE_CLASS_NAMES[tone],
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn('size-2 shrink-0 rotate-45 border', INDICATOR_CLASS_NAMES[tone])}
      />
      <span>{t(status)}</span>
    </Badge>
  );
}
