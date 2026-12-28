import type { SVGProps } from 'react';

export type ArvenSealProps = Omit<SVGProps<SVGSVGElement>, 'viewBox' | 'fill'>;

/**
 * Canonical `K4 · Noyau de Preuve` seal (sharp 45° corners, strict monochrome).
 */
export function ArvenSeal({ className, ...props }: ArvenSealProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <polygon points="8,50 50,8 70,28 50,28 28,50" />
      <polygon points="92,50 50,92 30,72 50,72 72,50" />
      <polygon points="50,39 61,50 50,61 39,50" />
    </svg>
  );
}
