/**
 * SM-2 Spaced Repetition Algorithm
 * Based on SuperMemo SM-2 algorithm
 */

export type ReviewGrade = 0 | 1 | 2 | 3; // 0: Again, 1: Hard, 2: Good, 3: Easy

export interface SRSData {
  interval: number; // days until next review
  easeFactor: number; // difficulty factor (2.5 default)
  repetitions: number; // successful review count
  nextReviewDate: string; // ISO date string
  lastReviewDate: string; // ISO date string
}

export const DEFAULT_SRS_DATA: SRSData = {
  interval: 0,
  easeFactor: 2.5,
  repetitions: 0,
  nextReviewDate: new Date().toISOString(),
  lastReviewDate: new Date().toISOString(),
};

/**
 * Calculate next review based on SM-2 algorithm
 * @param grade User's self-assessment (0-3)
 * @param current Current SRS data
 * @returns Updated SRS data
 */
export function calculateNextReview(
  grade: ReviewGrade,
  current: SRSData
): SRSData {
  let { interval, easeFactor, repetitions } = current;

  // Grade mapping: 0=Again, 1=Hard, 2=Good, 3=Easy
  // SM-2 uses 0-5 scale, we map our 0-3 to appropriate values
  const sm2Grade = grade === 0 ? 0 : grade === 1 ? 2 : grade === 2 ? 4 : 5;

  if (sm2Grade < 3) {
    // Failed review - reset
    repetitions = 0;
    interval = 1;
  } else {
    // Successful review
    if (repetitions === 0) {
      interval = 1;
    } else if (repetitions === 1) {
      interval = 3;
    } else {
      interval = Math.round(interval * easeFactor);
    }
    repetitions += 1;
  }

  // Update ease factor
  // EF' = EF + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02))
  const efChange = 0.1 - (5 - sm2Grade) * (0.08 + (5 - sm2Grade) * 0.02);
  easeFactor = Math.max(1.3, easeFactor + efChange);

  // Calculate next review date
  const nextDate = new Date();
  nextDate.setDate(nextDate.getDate() + interval);

  return {
    interval,
    easeFactor,
    repetitions,
    nextReviewDate: nextDate.toISOString(),
    lastReviewDate: new Date().toISOString(),
  };
}

/**
 * Check if a card is due for review
 */
export function isDue(srsData: SRSData): boolean {
  const now = new Date();
  const nextReview = new Date(srsData.nextReviewDate);
  return now >= nextReview;
}

/**
 * Get review interval as human-readable string
 */
export function getIntervalText(interval: number): string {
  if (interval === 0) return '오늘';
  if (interval === 1) return '1일';
  if (interval < 7) return `${interval}일`;
  if (interval < 30) return `${Math.round(interval / 7)}주`;
  if (interval < 365) return `${Math.round(interval / 30)}개월`;
  return `${Math.round(interval / 365)}년`;
}

/**
 * Grade labels for UI
 */
export const GRADE_LABELS: Record<ReviewGrade, { label: string; color: string }> = {
  0: { label: '다시', color: '#EF4444' }, // red
  1: { label: '어려움', color: '#F59E0B' }, // amber
  2: { label: '보통', color: '#22C55E' }, // green
  3: { label: '쉬움', color: '#3B82F6' }, // blue
};

/**
 * Get projected intervals for each grade option
 */
export function getProjectedIntervals(current: SRSData): Record<ReviewGrade, number> {
  return {
    0: 1, // Again always resets to 1 day
    1: Math.max(1, Math.round(current.interval * 0.5)), // Hard reduces interval
    2: calculateNextReview(2, current).interval, // Good
    3: calculateNextReview(3, current).interval, // Easy
  };
}
