import { describe, expect, it } from 'vitest';
import { isTrialEarlyBirdActive, registerTrialPriceCopy } from './trial-early-bird';

describe('trial early bird', () => {
  it('stays active until further notice', () => {
    expect(isTrialEarlyBirdActive(new Date('2026-12-03T12:00:00.000Z'))).toBe(true);
    expect(isTrialEarlyBirdActive(new Date('2098-12-31T18:29:59.000Z'))).toBe(true);
    expect(isTrialEarlyBirdActive(new Date('2098-12-31T18:30:00.000Z'))).toBe(false);
  });

  it('shows early-bird register copy while active', () => {
    const copy = registerTrialPriceCopy(new Date('2026-12-03T12:00:00.000Z'));
    expect(copy.earlyBird).toBe(true);
    expect(copy.monthlyChargedLabel).toBe('₹6,000');
    expect(copy.monthlyStrikeLabel).toBe('₹7,000');
    expect(copy.monthlyDiscountLabel).toBe('Early bird · 14% off');
    expect(copy.prepaidChargedLabel).toBe('₹15,000');
    expect(copy.prepaidStrikeLabel).toBe('₹21,000');
    expect(copy.prepaidDiscountLabel).toBe('Early bird · 29% off');
  });

  it('shows regular register copy after cutoff', () => {
    const copy = registerTrialPriceCopy(new Date('2098-12-31T18:30:00.000Z'));
    expect(copy.earlyBird).toBe(false);
    expect(copy.monthlyChargedLabel).toBe('₹7,000');
    expect(copy.monthlyStrikeLabel).toBeNull();
    expect(copy.monthlyDiscountLabel).toBeNull();
    expect(copy.prepaidChargedLabel).toBe('₹18,000');
    expect(copy.prepaidStrikeLabel).toBe('₹21,000');
    expect(copy.prepaidDiscountLabel).toBe('14% off');
  });
});
