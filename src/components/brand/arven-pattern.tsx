import { useId } from 'react';

export interface ArvenPatternProps {
  className?: string;
  /** Brand opacity constrained between `0.08` and `0.18` (default `0.10`). */
  opacity?: number;
}

/**
 * Canonical `P3 · Constellation de Noyaux` seamless `64x64` background pattern.
 */
export function ArvenPattern({ className, opacity = 0.1 }: ArvenPatternProps) {
  const patternId = useId();
  const clampedOpacity = Math.min(0.18, Math.max(0.08, opacity));

  return (
    <svg
      aria-hidden="true"
      className={['pointer-events-none size-full', className].filter(Boolean).join(' ')}
    >
      <defs>
        <pattern id={patternId} width="64" height="64" patternUnits="userSpaceOnUse">
          <g fill="currentColor" opacity={clampedOpacity}>
            <polygon points="16,11 21,16 16,21 11,16" />
            <polygon points="48,45.5 50.5,48 48,50.5 45.5,48" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}
