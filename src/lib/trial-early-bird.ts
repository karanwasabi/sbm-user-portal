/** Historical clock cutoff (unused for live first-50 inventory early bird). */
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
  /** e.g. "Early bird · 30% off" when list is marked down. */
  prepaidDiscountLabel: string | null;
  /** Marketing-only “pay monthly × 3” comparison. */
  prepaidCompareMonthlyLabel: string;
};

export type RegisterTrialPriceCopyOptions = {
  /** First-50 Jan prepaid inventory early bird from checkout-preview. */
  prepaidEarlyBird?: boolean;
};

/** Live enroll/register prices: ₹7,000 / month; prepaid ₹14,700 early bird or ₹18,000. */
export function registerTrialPriceCopy(
  _now: Date = new Date(),
  options: RegisterTrialPriceCopyOptions = {}
): RegisterTrialPriceCopy {
  const prepaidEarlyBird = options.prepaidEarlyBird === true;
  return {
    earlyBird: prepaidEarlyBird,
    monthlyChargedLabel: '₹7,000',
    monthlyStrikeLabel: null,
    monthlyDiscountLabel: null,
    prepaidChargedLabel: prepaidEarlyBird ? '₹14,700' : '₹18,000',
    prepaidStrikeLabel: '₹21,000',
    prepaidDiscountLabel: prepaidEarlyBird ? 'Early bird · 30% off' : '14% off',
    prepaidCompareMonthlyLabel: '₹21,000',
  };
}
