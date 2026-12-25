import { describe, expect, it } from 'vitest';
import { isTrialEarlyBirdActive, registerTrialPriceCopy } from './trial-early-bird';

describe('trial special offer pricing', () => {
  it('reports historical clock cutoff for legacy checks', () => {
    expect(isTrialEarlyBirdActive(new Date('2026-12-04T20:29:59.000Z'))).toBe(true);
    expect(isTrialEarlyBirdActive(new Date('2026-12-04T20:30:00.000Z'))).toBe(false);
  });

  it('shows ₹6,000 monthly and ₹16,800 special offer prepaid', () => {
    const copy = registerTrialPriceCopy(new Date(), { prepaidEarlyBird: false });
    expect(copy.earlyBird).toBe(false);
    expect(copy.monthlyChargedLabel).toBe('₹6,000');
    expect(copy.monthlyStrikeLabel).toBe('₹7,000');
    expect(copy.monthlyDiscountLabel).toBe('Special Offer · 14% off');
    expect(copy.prepaidChargedLabel).toBe('₹16,800');
    expect(copy.prepaidStrikeLabel).toBe('₹21,000');
    expect(copy.prepaidDiscountLabel).toBe('Special Offer · 20% off');
  });

  it('ignores retired first-50 early bird flag', () => {
    const copy = registerTrialPriceCopy(new Date(), { prepaidEarlyBird: true });
    expect(copy.earlyBird).toBe(false);
    expect(copy.prepaidChargedLabel).toBe('₹16,800');
    expect(copy.prepaidDiscountLabel).toBe('Special Offer · 20% off');
  });
});
