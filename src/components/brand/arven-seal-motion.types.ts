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
 * Props for {@link ArvenLockupMotion}.
 */
export interface ArvenLockupMotionProps {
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
  /** Visual size preset for the loader lockup or inline seal. */
  size?: ArvenLoaderSize;
  /** Optional status text displayed beside or below the animated mark. */
  label?: string;
  /** Renders the compact seal beside the label horizontally when true. */
  inline?: boolean;
  /** Optional container utility classes. */
  className?: string;
}
