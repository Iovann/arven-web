import { describe, expect, it } from 'vitest';
import {
  ARVEN_CORE_LOCK_ANGLE,
  ARVEN_EASE,
  ARVEN_FOLD_OFFSET,
  ARVEN_LOADER_PAUSE_DURATION,
  ARVEN_LOADER_ROTATION_DURATION,
  ARVEN_SEAL_TRANSITION,
  ARVEN_TRANSITION,
  fadeUpVariants,
} from './motion';

describe('ARVEN motion tokens', () => {
  it('uses the official calm easing curve without overshoot', () => {
    expect(ARVEN_EASE).toEqual([0.2, 0.6, 0.2, 1]);
  });

  it('defines crisp UI and seal durations', () => {
    expect(ARVEN_TRANSITION.duration).toBe(0.22);
    expect(ARVEN_SEAL_TRANSITION.duration).toBe(0.6);
  });

  it('defines canonical K4 fold offset, core lock angle, and loader cadence', () => {
    expect(ARVEN_FOLD_OFFSET).toBe(12);
    expect(ARVEN_CORE_LOCK_ANGLE).toBe(-45);
    expect(ARVEN_LOADER_ROTATION_DURATION).toBe(0.6);
    expect(ARVEN_LOADER_PAUSE_DURATION).toBe(0.45);
  });

  it('exposes restrained fade-up variants', () => {
    expect(fadeUpVariants.hidden).toEqual({ opacity: 0, y: 6 });
    expect(fadeUpVariants.visible).toEqual({ opacity: 1, y: 0 });
  });
});
