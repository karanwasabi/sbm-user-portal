/** Matches backend TrialEarlyBirdCutoffIST (until further notice → 1 Jan 2099 Asia/Kolkata). */
const EARLY_BIRD_CUTOFF_UTC_MS = Date.parse('2098-12-31T18:30:00.000Z');

export function isTrialEarlyBirdActive(now: Date = new Date()): boolean {
  return now.getTime() < EARLY_BIRD_CUTOFF_UTC_MS;
}

export type RegisterTrialPriceCopy = {
  earlyBird: boolean;
  monthlyChargedLabel: string;
  monthlyStrikeLabel: string | null;
  /** e.g. "Early bird · 14% off" when monthly list is marked down. */
  monthlyDiscountLabel: string | null;
  prepaidChargedLabel: string;
  prepaidStrikeLabel: string | null;
  /** e.g. "Early bird · 29% off" when list is marked down. */
  prepaidDiscountLabel: string | null;
  /** Marketing-only “pay monthly × 3” comparison. */
  prepaidCompareMonthlyLabel: string;
};

export function registerTrialPriceCopy(now: Date = new Date()): RegisterTrialPriceCopy {
  const earlyBird = isTrialEarlyBirdActive(now);
  if (earlyBird) {
    return {
      earlyBird: true,
      monthlyChargedLabel: '₹6,000',
      monthlyStrikeLabel: '₹7,000',
      monthlyDiscountLabel: 'Early bird · 14% off',
      prepaidChargedLabel: '₹15,000',
      prepaidStrikeLabel: '₹21,000',
      prepaidDiscountLabel: 'Early bird · 29% off',
      prepaidCompareMonthlyLabel: '₹21,000',
    };
  }
  return {
    earlyBird: false,
    monthlyChargedLabel: '₹7,000',
    monthlyStrikeLabel: null,
    monthlyDiscountLabel: null,
    prepaidChargedLabel: '₹18,000',
    prepaidStrikeLabel: '₹21,000',
    prepaidDiscountLabel: '14% off',
    prepaidCompareMonthlyLabel: '₹21,000',
  };
}
