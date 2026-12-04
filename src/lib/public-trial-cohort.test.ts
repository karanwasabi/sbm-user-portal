import { describe, expect, it } from 'vitest';
import {
  DEFAULT_PUBLIC_TRIAL_STARTS,
  isPublicTrialStartsOn,
  normalizePublicTrialStarts,
  publicTrialCohortLabel,
} from './public-trial-cohort';

describe('public trial cohort starts', () => {
  it('defaults missing, closed, or invalid starts to Jan 11', () => {
    expect(DEFAULT_PUBLIC_TRIAL_STARTS).toBe('2027-01-11');
    expect(normalizePublicTrialStarts(null)).toBe('2027-01-11');
    expect(normalizePublicTrialStarts('')).toBe('2027-01-11');
    expect(normalizePublicTrialStarts('2026-11-02')).toBe('2027-01-11');
    expect(normalizePublicTrialStarts('2026-11-16')).toBe('2027-01-11');
    expect(normalizePublicTrialStarts('2026-12-07')).toBe('2027-01-11');
    expect(normalizePublicTrialStarts('2027-01-10')).toBe('2027-01-11');
  });

  it('keeps the open Jan 11 start', () => {
    expect(isPublicTrialStartsOn('2027-01-11')).toBe(true);
    expect(normalizePublicTrialStarts('2027-01-11')).toBe('2027-01-11');
  });

  it('labels the Jan 11 batch', () => {
    expect(publicTrialCohortLabel('2027-01-11')).toBe('11 Jan 2027');
  });
});
