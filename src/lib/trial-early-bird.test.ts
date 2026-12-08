import { describe, expect, it } from 'vitest';
import { isTrialEarlyBirdActive, registerTrialPriceCopy } from './trial-early-bird';

describe('trial early bird', () => {
  it('reports historical clock cutoff for legacy checks', () => {
    expect(isTrialEarlyBirdActive(new Date('2026-12-04T20:29:59.000Z'))).toBe(true);
    expect(isTrialEarlyBirdActive(new Date('2026-12-04T20:30:00.000Z'))).toBe(false);
  });

  it('shows ₹7,000 monthly and ₹18,000 prepaid without first-50 early bird', () => {
    const copy = registerTrialPriceCopy(new Date(), { prepaidEarlyBird: false });
    expect(copy.earlyBird).toBe(false);
    expect(copy.monthlyChargedLabel).toBe('₹7,000');
    expect(copy.monthlyStrikeLabel).toBeNull();
    expect(copy.monthlyDiscountLabel).toBeNull();
    expect(copy.prepaidChargedLabel).toBe('₹18,000');
    expect(copy.prepaidStrikeLabel).toBe('₹21,000');
    expect(copy.prepaidDiscountLabel).toBe('14% off');
  });

  it('shows ₹14,700 prepaid early bird when inventory remains', () => {
    const copy = registerTrialPriceCopy(new Date(), { prepaidEarlyBird: true });
    expect(copy.earlyBird).toBe(true);
    expect(copy.monthlyChargedLabel).toBe('₹7,000');
    expect(copy.prepaidChargedLabel).toBe('₹14,700');
    expect(copy.prepaidStrikeLabel).toBe('₹21,000');
    expect(copy.prepaidDiscountLabel).toBe('Early bird · 30% off');
  });
});
