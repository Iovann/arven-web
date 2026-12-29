'use client';

import type { Easing } from 'motion/react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ARVEN_CORE_LOCK_ANGLE,
  ARVEN_EASE,
  ARVEN_FOLD_OFFSET,
  ARVEN_LOADER_PAUSE_DURATION,
  ARVEN_LOADER_ROTATION_DURATION,
  ARVEN_SEAL_TRANSITION,
  ARVEN_TRANSITION,
} from '@/lib/motion';
import type { ArvenSealMotionProps } from './arven-seal-motion.types';

const UPPER_FOLD_POINTS = '8,50 50,8 70,28 50,28 28,50';
const LOWER_FOLD_POINTS = '92,50 50,92 30,72 50,72 72,50';
const CORE_POINTS = '50,39 61,50 50,61 39,50';

const SEAL_CENTER_ORIGIN = {
  transformOrigin: '50px 50px',
  transformBox: 'view-box' as const,
};

const LOADER_STEP_DURATION = ARVEN_LOADER_ROTATION_DURATION + ARVEN_LOADER_PAUSE_DURATION;
const LOADER_CYCLE_DURATION = LOADER_STEP_DURATION * 2;
const LOADER_EASES: Easing[] = [ARVEN_EASE, 'linear', ARVEN_EASE, 'linear'];

const UPPER_INTERACTIVE_VARIANTS = {
  rest: { x: 0, y: 0 },
  hover: { x: -2.5, y: 2.5 },
};

const LOWER_INTERACTIVE_VARIANTS = {
  rest: { x: 0, y: 0 },
  hover: { x: 2.5, y: -2.5 },
};

const CORE_INTERACTIVE_VARIANTS = {
  rest: { rotate: 0 },
  hover: { rotate: 45 },
};

/**
 * Animated canonical `K4 · Noyau de Preuve` seal with reduced-motion fallback.
 *
 * @param props Component properties.
 * @returns An SVG seal element using the active `variant` animation.
 */
export function ArvenSealMotion({
  variant = 'reveal',
  className,
  label,
}: ArvenSealMotionProps) {
  const shouldReduceMotion = useReducedMotion();
  const a11yProps = label
    ? ({ role: 'img', 'aria-label': label } as const)
    : ({ 'aria-hidden': true } as const);

  if (shouldReduceMotion) {
    return (
      <svg viewBox="0 0 100 100" fill="currentColor" className={className} {...a11yProps}>
        <polygon points={UPPER_FOLD_POINTS} />
        <polygon points={LOWER_FOLD_POINTS} />
        <polygon points={CORE_POINTS} />
      </svg>
    );
  }

  if (variant === 'loading') {
    return (
      <svg viewBox="0 0 100 100" fill="currentColor" className={className} {...a11yProps}>
        <motion.g
          style={SEAL_CENTER_ORIGIN}
          animate={{ rotate: [0, 180, 180, 360, 360] }}
          transition={{
            duration: LOADER_CYCLE_DURATION,
            times: [0, 0.28, 0.5, 0.78, 1],
            ease: LOADER_EASES,
            repeat: Infinity,
          }}
        >
          <polygon points={UPPER_FOLD_POINTS} />
          <polygon points={LOWER_FOLD_POINTS} />
          <polygon points={CORE_POINTS} />
        </motion.g>
      </svg>
    );
  }

  if (variant === 'interactive') {
    return (
      <motion.svg
        viewBox="0 0 100 100"
        fill="currentColor"
        className={className}
        initial="rest"
        animate="rest"
        whileHover="hover"
        {...a11yProps}
      >
        <motion.polygon
          points={UPPER_FOLD_POINTS}
          variants={UPPER_INTERACTIVE_VARIANTS}
          transition={ARVEN_TRANSITION}
        />
        <motion.polygon
          points={LOWER_FOLD_POINTS}
          variants={LOWER_INTERACTIVE_VARIANTS}
          transition={ARVEN_TRANSITION}
        />
        <motion.polygon
          points={CORE_POINTS}
          style={SEAL_CENTER_ORIGIN}
          variants={CORE_INTERACTIVE_VARIANTS}
          transition={ARVEN_TRANSITION}
        />
      </motion.svg>
    );
  }

  return (
    <svg viewBox="0 0 100 100" fill="currentColor" className={className} {...a11yProps}>
      <motion.polygon
        points={UPPER_FOLD_POINTS}
        initial={{ x: -ARVEN_FOLD_OFFSET, y: ARVEN_FOLD_OFFSET, opacity: 0 }}
        animate={{ x: 0, y: 0, opacity: 1 }}
        transition={ARVEN_SEAL_TRANSITION}
      />
      <motion.polygon
        points={LOWER_FOLD_POINTS}
        initial={{ x: ARVEN_FOLD_OFFSET, y: -ARVEN_FOLD_OFFSET, opacity: 0 }}
        animate={{ x: 0, y: 0, opacity: 1 }}
        transition={{ ...ARVEN_SEAL_TRANSITION, delay: 0.08 }}
      />
      <motion.polygon
        points={CORE_POINTS}
        style={SEAL_CENTER_ORIGIN}
        initial={{ scale: 0.7, rotate: ARVEN_CORE_LOCK_ANGLE, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        transition={{ duration: 0.45, delay: 0.32, ease: ARVEN_EASE }}
      />
    </svg>
  );
}
