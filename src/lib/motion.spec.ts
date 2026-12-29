import { describe, expect, it } from 'vitest';
import {
  ARVEN_CORE_LOCK_ANGLE,
  ARVEN_CORE_PULSE_DURATION,
  ARVEN_EASE,
  ARVEN_FOLD_OFFSET,
  ARVEN_LOCKUP_FOLD_OFFSET,
  ARVEN_RAIL_DURATION,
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

  it('defines canonical K4 fold offsets, core lock angle, and quiet loader cadence', () => {
    expect(ARVEN_FOLD_OFFSET).toBe(12);
    expect(ARVEN_LOCKUP_FOLD_OFFSET).toBe(18);
    expect(ARVEN_CORE_LOCK_ANGLE).toBe(-45);
    expect(ARVEN_RAIL_DURATION).toBe(1.65);
    expect(ARVEN_CORE_PULSE_DURATION).toBe(2.0);
  });

  it('exposes restrained fade-up variants', () => {
    expect(fadeUpVariants.hidden).toEqual({ opacity: 0, y: 6 });
    expect(fadeUpVariants.visible).toEqual({ opacity: 1, y: 0 });
  });
});
