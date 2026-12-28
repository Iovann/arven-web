import type { SVGProps } from 'react';

export type ArvenWordmarkProps = Omit<SVGProps<SVGSVGElement>, 'viewBox' | 'fill'>;

/**
 * Canonical `W3` geometric vector wordmark (detached `A` crossbar echoing K4).
 */
export function ArvenWordmark({ className, ...props }: ArvenWordmarkProps) {
  return (
    <svg
      viewBox="0 0 364 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="6.8"
      strokeLinejoin="miter"
      strokeMiterlimit="6"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M 8 54 L 30 14 L 52 54" />
      <line x1="25" y1="41" x2="45" y2="41" />
      <path d="M 88 54 L 88 13.4 L 111 13.4 C 122 13.4 127 18.5 127 25.2 C 127 31.8 122 36.8 111 36.8 L 88 36.8" />
      <line x1="110" y1="36.8" x2="128" y2="54" />
      <path d="M 160 10 L 182 50 L 204 10" />
      <path d="M 274 13.4 L 240 13.4 L 240 50.6 L 274 50.6" />
      <line x1="240" y1="32" x2="268" y2="32" />
      <path d="M 312 54 L 312 15 L 350 49 L 350 10" />
    </svg>
  );
}
