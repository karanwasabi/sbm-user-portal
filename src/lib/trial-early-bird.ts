/** Historical cutoff kept for tests; live register copy no longer branches on it. */
const EARLY_BIRD_CUTOFF_UTC_MS = Date.parse('2026-12-04T20:30:00.000Z');

export function isTrialEarlyBirdActive(now: Date = new Date()): boolean {
  return now.getTime() < EARLY_BIRD_CUTOFF_UTC_MS;
}

export type RegisterTrialPriceCopy = {
  earlyBird: boolean;
  monthlyChargedLabel: string;
  monthlyStrikeLabel: string | null;
  /** e.g. "14% off" when monthly list is marked down. */
  monthlyDiscountLabel: string | null;
  prepaidChargedLabel: string;
  prepaidStrikeLabel: string | null;
  /** e.g. "14% off" when list is marked down. */
  prepaidDiscountLabel: string | null;
  /** Marketing-only “pay monthly × 3” comparison. */
  prepaidCompareMonthlyLabel: string;
};

/** Live enroll/register prices: ₹6,000 / month and ₹18,000 prepaid. */
export function registerTrialPriceCopy(_now: Date = new Date()): RegisterTrialPriceCopy {
  return {
    earlyBird: false,
    monthlyChargedLabel: '₹6,000',
    monthlyStrikeLabel: '₹7,000',
    monthlyDiscountLabel: '14% off',
    prepaidChargedLabel: '₹18,000',
    prepaidStrikeLabel: '₹21,000',
    prepaidDiscountLabel: '14% off',
    prepaidCompareMonthlyLabel: '₹21,000',
  };
}
