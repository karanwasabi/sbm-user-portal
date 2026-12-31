import { takeControlSpecialPricingEnded } from '@/lib/take-control-fomo';

/** Historical clock cutoff (unused for live special offer). */
const EARLY_BIRD_CUTOFF_UTC_MS = Date.parse('2026-12-04T20:30:00.000Z');

export function isTrialEarlyBirdActive(now: Date = new Date()): boolean {
  return now.getTime() < EARLY_BIRD_CUTOFF_UTC_MS;
}

export type RegisterTrialPriceCopy = {
  earlyBird: boolean;
  monthlyChargedLabel: string;
  monthlyStrikeLabel: string | null;
  /** e.g. "Special Offer · 14% off" when monthly list is marked down. */
  monthlyDiscountLabel: string | null;
  prepaidChargedLabel: string;
  prepaidStrikeLabel: string | null;
  /** e.g. "Special Offer · 20% off" when list is marked down. */
  prepaidDiscountLabel: string | null;
  /** Marketing-only “pay monthly × 3” comparison. */
  prepaidCompareMonthlyLabel: string;
};

export type RegisterTrialPriceCopyOptions = {
  /** @deprecated First-50 early bird retired; ignored. */
  prepaidEarlyBird?: boolean;
};

/** Live enroll/register prices. December specials last through 31 Dec 2026 IST. */
export function registerTrialPriceCopy(
  now: Date = new Date(),
  _options: RegisterTrialPriceCopyOptions = {}
): RegisterTrialPriceCopy {
  if (takeControlSpecialPricingEnded(now.getTime())) {
    return {
      earlyBird: false,
      monthlyChargedLabel: '₹7,000',
      monthlyStrikeLabel: null,
      monthlyDiscountLabel: null,
      prepaidChargedLabel: '₹17,500',
      prepaidStrikeLabel: '₹21,000',
      prepaidDiscountLabel: 'You save ₹3,500',
      prepaidCompareMonthlyLabel: '₹21,000',
    };
  }
  return {
    earlyBird: false,
    monthlyChargedLabel: '₹6,000',
    monthlyStrikeLabel: '₹7,000',
    monthlyDiscountLabel: 'Special Offer · 14% off',
    prepaidChargedLabel: '₹16,800',
    prepaidStrikeLabel: '₹21,000',
    prepaidDiscountLabel: 'Special Offer · 20% off',
    prepaidCompareMonthlyLabel: '₹21,000',
  };
}
