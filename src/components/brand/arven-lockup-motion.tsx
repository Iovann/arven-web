'use client';

import { motion, useReducedMotion } from 'motion/react';
import {
  ARVEN_CORE_LOCK_ANGLE,
  ARVEN_EASE,
  ARVEN_LOCKUP_FOLD_OFFSET,
} from '@/lib/motion';
import type { ArvenLockupMotionProps } from './arven-seal-motion.types';

const UPPER_FOLD_POINTS = '8,50 50,8 70,28 50,28 28,50';
const LOWER_FOLD_POINTS = '92,50 50,92 30,72 50,72 72,50';
const CORE_POINTS = '50,39 61,50 50,61 39,50';

const WORDMARK_STROKES = [
  { id: 'a-frame', letter: 0, d: 'M 8 54 L 30 14 L 52 54' },
  { id: 'a-bar', letter: 0, d: 'M 25 41 L 45 41' },
  {
    id: 'r-stem',
    letter: 1,
    d: 'M 88 54 L 88 13.4 L 111 13.4 C 122 13.4 127 18.5 127 25.2 C 127 31.8 122 36.8 111 36.8 L 88 36.8',
  },
  { id: 'r-leg', letter: 1, d: 'M 110 36.8 L 128 54' },
  { id: 'v', letter: 2, d: 'M 160 10 L 182 50 L 204 10' },
  { id: 'e-frame', letter: 3, d: 'M 274 13.4 L 240 13.4 L 240 50.6 L 274 50.6' },
  { id: 'e-bar', letter: 3, d: 'M 240 32 L 268 32' },
  { id: 'n', letter: 4, d: 'M 312 54 L 312 15 L 350 49 L 350 10' },
] as const;

const CORE_CENTER_ORIGIN = {
  transformBox: 'fill-box' as const,
  transformOrigin: '50% 50%',
};

const SEAL_START_OFFSET_X = 214.8;

/**
 * One-shot animated canonical horizontal lockup (`K4` + `W3` vector wordmark):
 * diagonal 45-degree guide, converging folds, `-45deg -> 0deg` magnetic core lock,
 * glide left, and letter-by-letter draw-on. Holds dead still once landed.
 *
 * @param props Optional sizing classes and accessible label.
 * @returns An accessible SVG lockup honoring `prefers-reduced-motion`.
 */
export function ArvenLockupMotion({
  className,
  label,
}: ArvenLockupMotionProps) {
  const shouldReduceMotion = useReducedMotion();

  const a11yProps = label
    ? ({ role: 'img', 'aria-label': label } as const)
    : ({ 'aria-hidden': true } as const);

  if (shouldReduceMotion) {
    return (
      <svg viewBox="120 80 1360 320" className={className} {...a11yProps}>
        <g fill="currentColor" transform="translate(164.4 120) scale(2.4)">
          <polygon points={UPPER_FOLD_POINTS} />
          <polygon points={LOWER_FOLD_POINTS} />
          <polygon points={CORE_POINTS} />
        </g>
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="6.8"
          strokeLinejoin="miter"
          strokeMiterlimit="6"
          transform="translate(444.55 152) scale(2.75)"
        >
          {WORDMARK_STROKES.map((stroke) => (
            <path key={stroke.id} d={stroke.d} />
          ))}
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="120 80 1360 320" className={className} {...a11yProps}>
      <motion.path
        d="M 680 360 L 920 120"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: [0, 1, 1], opacity: [0, 0.22, 0] }}
        transition={{
          duration: 1.15,
          times: [0, 0.3, 1],
          ease: ARVEN_EASE,
        }}
      />

      <g fill="currentColor" transform="translate(164.4 120) scale(2.4)">
        <motion.g
          initial={{ x: SEAL_START_OFFSET_X }}
          animate={{ x: 0 }}
          transition={{ duration: 0.58, delay: 1.7, ease: ARVEN_EASE }}
        >
          <motion.polygon
            points={UPPER_FOLD_POINTS}
            initial={{ x: -ARVEN_LOCKUP_FOLD_OFFSET, y: ARVEN_LOCKUP_FOLD_OFFSET, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: ARVEN_EASE }}
          />
          <motion.polygon
            points={LOWER_FOLD_POINTS}
            initial={{ x: ARVEN_LOCKUP_FOLD_OFFSET, y: -ARVEN_LOCKUP_FOLD_OFFSET, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.38, ease: ARVEN_EASE }}
          />
          <motion.polygon
            points={CORE_POINTS}
            style={CORE_CENTER_ORIGIN}
            initial={{ scale: 0.72, rotate: ARVEN_CORE_LOCK_ANGLE, opacity: 0 }}
            animate={{
              scale: [0.72, 1, 1],
              opacity: [0, 1, 1],
              rotate: [ARVEN_CORE_LOCK_ANGLE, ARVEN_CORE_LOCK_ANGLE, 0],
            }}
            transition={{
              duration: 0.58,
              delay: 1.02,
              times: [0, 0.28, 1],
              ease: ARVEN_EASE,
            }}
          />
        </motion.g>
      </g>

      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="6.8"
        strokeLinejoin="miter"
        strokeMiterlimit="6"
        transform="translate(444.55 152) scale(2.75)"
      >
        {WORDMARK_STROKES.map((stroke) => (
          <motion.path
            key={stroke.id}
            d={stroke.d}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              duration: 0.36,
              delay: 2.15 + stroke.letter * 0.055,
              ease: ARVEN_EASE,
            }}
          />
        ))}
      </g>
    </svg>
  );
}
