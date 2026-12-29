'use client';

import { cn } from '@/lib/utils';
import { ArvenSealMotion } from './arven-seal-motion';
import type { ArvenLoaderProps, ArvenLoaderSize } from './arven-seal-motion.types';

const SIZE_CLASS_MAP: Record<ArvenLoaderSize, string> = {
  sm: 'size-5',
  md: 'size-8',
  lg: 'size-12',
};

/**
 * Calm brand loader powered by the stepped 180-degree K4 seal rotation.
 *
 * @param props Loader sizing, layout, and accessible status text.
 * @returns An accessible live region containing the animated seal and optional label.
 */
export function ArvenLoader({
  size = 'md',
  label,
  inline = false,
  className,
}: ArvenLoaderProps) {
  const layoutClass = inline
    ? 'inline-flex items-center gap-2'
    : 'flex flex-col items-center justify-center gap-3';

  return (
    <div role="status" aria-live="polite" className={cn(layoutClass, className)}>
      <ArvenSealMotion
        variant="loading"
        className={cn('text-brand-ink shrink-0', SIZE_CLASS_MAP[size])}
      />
      {label ? (
        <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          {label}
        </span>
      ) : null}
    </div>
  );
}
