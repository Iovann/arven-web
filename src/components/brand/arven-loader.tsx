'use client';

import { motion, useReducedMotion } from 'motion/react';
import { ARVEN_EASE, ARVEN_RAIL_DURATION } from '@/lib/motion';
import { cn } from '@/lib/utils';
import { ArvenLockupMotion } from './arven-lockup-motion';
import { ArvenSealMotion } from './arven-seal-motion';
import type { ArvenLoaderProps, ArvenLoaderSize } from './arven-seal-motion.types';

const LOCKUP_SIZE_CLASS_MAP: Record<ArvenLoaderSize, string> = {
  sm: 'w-40',
  md: 'w-56',
  lg: 'w-72 sm:w-80',
};

const SEAL_SIZE_CLASS_MAP: Record<ArvenLoaderSize, string> = {
  sm: 'size-5',
  md: 'size-8',
  lg: 'size-12',
};

/**
 * Quiet Design brand loader. Block mode plays the horizontal K4 + W3 reveal once
 * and holds it steady above a hairline `1px` Linear-style progress rail. Inline
 * mode uses the compact K4 seal with a calm breathing proof core.
 *
 * @param props Loader sizing, layout mode, and accessible label.
 * @returns An accessible live region containing the animated mark and optional status text.
 */
export function ArvenLoader({
  size = 'md',
  label,
  inline = false,
  className,
}: ArvenLoaderProps) {
  const shouldReduceMotion = useReducedMotion();

  if (inline) {
    return (
      <div
        role="status"
        aria-live="polite"
        data-loader-indicator="inline-core"
        className={cn('inline-flex items-center gap-2', className)}
      >
        <ArvenSealMotion
          variant="loading"
          className={cn('text-brand-ink shrink-0', SEAL_SIZE_CLASS_MAP[size])}
        />
        {label ? (
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground/80">
            {label}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <div
      role="status"
      aria-live="polite"
      data-loader-indicator="rail"
      className={cn('flex flex-col items-center justify-center gap-5', className)}
    >
      <ArvenLockupMotion
        className={cn('text-brand-ink h-auto', LOCKUP_SIZE_CLASS_MAP[size])}
      />

      <motion.div
        initial={{ opacity: shouldReduceMotion ? 1 : 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, delay: shouldReduceMotion ? 0 : 1.95, ease: ARVEN_EASE }}
        className="relative h-px w-36 overflow-hidden bg-brand-ink/15"
      >
        {shouldReduceMotion ? (
          <div className="mx-auto h-full w-12 bg-brand-ink" />
        ) : (
          <motion.div
            className="h-full w-12 bg-brand-ink"
            animate={{ x: ['-100%', '300%'] }}
            transition={{
              duration: ARVEN_RAIL_DURATION,
              ease: [0.4, 0, 0.2, 1],
              repeat: Infinity,
            }}
          />
        )}
      </motion.div>

      {label ? (
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground/80">
          {label}
        </span>
      ) : null}
    </div>
  );
}
