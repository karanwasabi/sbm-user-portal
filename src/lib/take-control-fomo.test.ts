import { describe, expect, it } from 'vitest';
import {
  TAKE_CONTROL_SPECIAL_PRICING_ENDS_AT,
  applyTakeControlFomoCopy,
  takeControlSpecialPricingEnded,
} from '@/lib/take-control-fomo';

describe('take control special pricing FOMO copy', () => {
  it('keeps till 31 December copy through 31 Dec 2026 IST', () => {
    const lastMoment = TAKE_CONTROL_SPECIAL_PRICING_ENDS_AT - 1;
    expect(takeControlSpecialPricingEnded(lastMoment)).toBe(false);
    expect(applyTakeControlFomoCopy('Special pricing till 31 December', lastMoment)).toBe(
      'Special pricing till 31 December'
    );
  });

  it('switches to 9 January registration copy at midnight IST on 1 Jan 2027', () => {
    expect(takeControlSpecialPricingEnded(TAKE_CONTROL_SPECIAL_PRICING_ENDS_AT)).toBe(true);
    expect(applyTakeControlFomoCopy('Special pricing till 31 December', TAKE_CONTROL_SPECIAL_PRICING_ENDS_AT)).toBe(
      'Registrations close 9 January'
    );
    expect(applyTakeControlFomoCopy('Special pricing till 31 Dec', TAKE_CONTROL_SPECIAL_PRICING_ENDS_AT)).toBe(
      'Registrations close 9 Jan'
    );
    expect(
      applyTakeControlFomoCopy(
        'From ₹13,500 till 31 December · Batch starts 11 January',
        TAKE_CONTROL_SPECIAL_PRICING_ENDS_AT
      )
    ).toBe('Registrations close 9 January · Batch starts 11 January');
    expect(applyTakeControlFomoCopy('You save ₹1,500 · till 31 Dec', TAKE_CONTROL_SPECIAL_PRICING_ENDS_AT)).toBe(
      'You save ₹1,500'
    );
  });
});
