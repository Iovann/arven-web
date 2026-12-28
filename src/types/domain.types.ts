/**
 * JWT role claims issued by the NestJS platform API.
 */
export type UserRole = 'learner' | 'trainer' | 'admin';

/**
 * Canonical 4-level ARVEN mastery lifecycle.
 *
 * Only `arven_certified` (delayed cold transfer at D+7) constitutes certified mastery.
 */
export type MasteryStatus =
  | 'not_mastered'
  | 'to_consolidate'
  | 'warm_understood'
  | 'arven_certified';

export const MASTERY_STATUS_ORDER: readonly MasteryStatus[] = [
  'not_mastered',
  'to_consolidate',
  'warm_understood',
  'arven_certified',
] as const;
