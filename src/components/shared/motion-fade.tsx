'use client';

import { motion } from 'motion/react';
import { ARVEN_TRANSITION, fadeUpVariants } from '@/lib/motion';

export interface MotionFadeProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Subtle ARVEN fade-up wrapper keeping Server Component pages clean and calm.
 * Respects `<MotionConfig reducedMotion="user">` globally.
 */
export function MotionFade({ children, className, delay = 0 }: MotionFadeProps) {
  return (
    <motion.div
      variants={fadeUpVariants}
      initial="hidden"
      animate="visible"
      transition={{ ...ARVEN_TRANSITION, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
