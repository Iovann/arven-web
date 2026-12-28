import type { MasteryStatus } from '@/types/domain.types';

/**
 * Returns true only when delayed cold transfer (D+7) has been certified.
 */
export function isCertifiedStatus(status: MasteryStatus): boolean {
  return status === 'arven_certified';
}

/**
 * Returns whether the mastery status represents provisional warm understanding (D0).
 */
export function isWarmStatus(status: MasteryStatus): boolean {
  return status === 'warm_understood';
}

/**
 * Maps a `MasteryStatus` value to its visual tone category for shared UI components.
 */
export function getMasteryTone(
  status: MasteryStatus,
): 'certified' | 'warm' | 'consolidate' | 'none' {
  switch (status) {
    case 'arven_certified':
      return 'certified';
    case 'warm_understood':
      return 'warm';
    case 'to_consolidate':
      return 'consolidate';
    case 'not_mastered':
      return 'none';
  }
}
