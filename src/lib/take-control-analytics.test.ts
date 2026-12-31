import { describe, expect, it } from 'vitest';
import {
  appendAttributionSearchParams,
  takeControlAnalyticsParams,
  takeControlTierFromEnrollHref,
} from '@/lib/take-control-analytics';

describe('take control analytics helpers', () => {
  it('labels guided and led plans', () => {
    expect(takeControlAnalyticsParams(1)).toEqual({
      take_control_tier: 1,
      take_control_plan: 'coach_guided',
    });
    expect(takeControlAnalyticsParams(2)).toEqual({
      take_control_tier: 2,
      take_control_plan: 'coach_led',
    });
    expect(takeControlAnalyticsParams(null)).toEqual({});
  });

  it('forwards ad params onto enroll links', () => {
    expect(
      appendAttributionSearchParams('/enroll/guided?starts=2027-01-11', '?utm_source=fb&fbclid=abc&starts=ignore')
    ).toBe('/enroll/guided?starts=2027-01-11&utm_source=fb&fbclid=abc');
  });

  it('maps enroll paths to tiers', () => {
    expect(takeControlTierFromEnrollHref('/enroll/guided?starts=2027-01-11')).toBe(1);
    expect(takeControlTierFromEnrollHref('/enroll?starts=2027-01-11')).toBe(2);
    expect(takeControlTierFromEnrollHref('/enroll/monthly?starts=2027-01-11')).toBe(2);
    expect(takeControlTierFromEnrollHref('#register-now')).toBeNull();
  });
});
