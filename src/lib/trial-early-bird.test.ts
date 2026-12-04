import { describe, expect, it } from 'vitest';
import { isTrialEarlyBirdActive, registerTrialPriceCopy } from './trial-early-bird';

describe('trial early bird', () => {
  it('reports cutoff boundary for historical checks', () => {
    expect(isTrialEarlyBirdActive(new Date('2026-12-04T20:29:59.000Z'))).toBe(true);
    expect(isTrialEarlyBirdActive(new Date('2026-12-04T20:30:00.000Z'))).toBe(false);
  });

  it('always shows ₹6,000 / ₹18,000 register copy', () => {
    for (const when of [new Date('2026-12-03T12:00:00.000Z'), new Date('2026-12-04T20:30:00.000Z'), new Date()]) {
      const copy = registerTrialPriceCopy(when);
      expect(copy.earlyBird).toBe(false);
      expect(copy.monthlyChargedLabel).toBe('₹6,000');
      expect(copy.monthlyStrikeLabel).toBe('₹7,000');
      expect(copy.monthlyDiscountLabel).toBe('14% off');
      expect(copy.prepaidChargedLabel).toBe('₹18,000');
      expect(copy.prepaidStrikeLabel).toBe('₹21,000');
      expect(copy.prepaidDiscountLabel).toBe('14% off');
    }
  });
});
