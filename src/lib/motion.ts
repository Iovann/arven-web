import type { Transition, Variants } from 'motion/react';

/**
 * Official ARVEN brand easing curve: `cubic-bezier(0.2, 0.6, 0.2, 1)`.
 * Calm deceleration with zero overshoot or bounce.
 */
export const ARVEN_EASE = [0.2, 0.6, 0.2, 1] as const;

/**
 * Default micro-interaction transition for UI controls, disclosures, and tabs.
 */
export const ARVEN_TRANSITION: Transition = {
  duration: 0.22,
  ease: ARVEN_EASE,
};

/**
 * Official transition for the `K4 · Noyau de Preuve` seal convergence animation.
 */
export const ARVEN_SEAL_TRANSITION: Transition = {
  duration: 0.6,
  ease: ARVEN_EASE,
};

/**
 * Canonical diagonal slide offset (in SVG units) for the K4 seal fold convergence.
 */
export const ARVEN_FOLD_OFFSET = 12;

/**
 * Initial angle (in degrees) of the central K4 core before locking onto the 0-degree diamond.
 */
export const ARVEN_CORE_LOCK_ANGLE = -45;

/**
 * Duration (in seconds) of one stepped 180-degree rotation in the K4 loader.
 */
export const ARVEN_LOADER_ROTATION_DURATION = 0.6;

/**
 * Calm hold duration (in seconds) between stepped 180-degree turns in the K4 loader.
 */
export const ARVEN_LOADER_PAUSE_DURATION = 0.45;

/**
 * Restrained vertical reveal variants for content blocks and cards.
 */
export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 6 },
  visible: { opacity: 1, y: 0 },
};
