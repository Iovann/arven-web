/**
 * Supported animation modes for the canonical K4 seal.
 */
export type ArvenSealMotionVariant = 'reveal' | 'loading' | 'interactive';

/**
 * Props for {@link ArvenSealMotion}.
 */
export interface ArvenSealMotionProps {
  /** Animation behavior to run on the K4 seal. */
  variant?: ArvenSealMotionVariant;
  /** Optional sizing and color utility classes. */
  className?: string;
  /** Accessible label. When omitted, the SVG is marked decorative (`aria-hidden`). */
  label?: string;
}

/**
 * Preset dimensions for {@link ArvenLoader}.
 */
export type ArvenLoaderSize = 'sm' | 'md' | 'lg';

/**
 * Props for {@link ArvenLoader}.
 */
export interface ArvenLoaderProps {
  /** Visual size preset for the stepped 180-degree K4 seal. */
  size?: ArvenLoaderSize;
  /** Optional status text displayed beside or below the seal. */
  label?: string;
  /** Renders seal and label horizontally when true. */
  inline?: boolean;
  /** Optional container utility classes. */
  className?: string;
}
