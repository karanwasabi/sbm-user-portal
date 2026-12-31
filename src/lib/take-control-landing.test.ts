import { describe, expect, it } from 'vitest';
import { TAKE_CONTROL_SPECIAL_PRICING_ENDS_AT } from '@/lib/take-control-fomo';
import {
  TAKE_CONTROL_GUIDED_ENROLL_PATH,
  TAKE_CONTROL_LANDING_FAQS,
  TAKE_CONTROL_LED_MONTHLY_ENROLL_PATH,
  TAKE_CONTROL_LED_ONCE_ENROLL_PATH,
  takeControlLandingFaqs,
  takeControlLedEnrollPath,
} from '@/lib/take-control-landing';

describe('take control landing enroll links', () => {
  it('sends Guided to the guided enroll path', () => {
    expect(TAKE_CONTROL_GUIDED_ENROLL_PATH).toBe('/enroll/guided?starts=2027-01-11');
  });

  it('switches Coach Led pay once and monthly links', () => {
    expect(takeControlLedEnrollPath(false)).toBe(TAKE_CONTROL_LED_ONCE_ENROLL_PATH);
    expect(takeControlLedEnrollPath(true)).toBe(TAKE_CONTROL_LED_MONTHLY_ENROLL_PATH);
    expect(TAKE_CONTROL_LED_ONCE_ENROLL_PATH).toBe('/enroll?starts=2027-01-11');
    expect(TAKE_CONTROL_LED_MONTHLY_ENROLL_PATH).toBe('/enroll/monthly?starts=2027-01-11');
  });

  it('keeps the approved mockup FAQ answers', () => {
    const coaching = TAKE_CONTROL_LANDING_FAQS.find((item) => item.question === 'Is this one-on-one coaching?');
    const difference = TAKE_CONTROL_LANDING_FAQS.find(
      (item) => item.question === 'How is this different from other programs?'
    );
    expect(coaching?.answer).toContain('reaches out to you every single day');
    expect(difference?.answer).toContain('reaches out every single day');
  });

  it('updates the cost FAQ from 1 Jan 2027 IST', () => {
    const before = takeControlLandingFaqs(TAKE_CONTROL_SPECIAL_PRICING_ENDS_AT - 1).find(
      (item) => item.question === 'What does it cost?'
    );
    const after = takeControlLandingFaqs(TAKE_CONTROL_SPECIAL_PRICING_ENDS_AT).find(
      (item) => item.question === 'What does it cost?'
    );
    expect(before?.answer).toContain('₹16,800');
    expect(after?.answer).toContain('₹17,500');
    expect(after?.answer).toContain('₹7,000 a month');
    expect(after?.answer).not.toContain('31 December');
  });
});
