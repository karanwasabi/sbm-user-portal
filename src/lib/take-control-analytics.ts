export type TakeControlAnalyticsTier = 1 | 2;

export function takeControlPlanName(tier: TakeControlAnalyticsTier): 'coach_guided' | 'coach_led' {
  return tier === 1 ? 'coach_guided' : 'coach_led';
}

export function takeControlAnalyticsParams(tier?: number | null): {
  take_control_tier?: TakeControlAnalyticsTier;
  take_control_plan?: 'coach_guided' | 'coach_led';
} {
  if (tier !== 1 && tier !== 2) return {};
  return {
    take_control_tier: tier,
    take_control_plan: takeControlPlanName(tier),
  };
}

const ATTRIBUTION_QUERY_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'gclid',
  'gbraid',
  'wbraid',
  'fbclid',
] as const;

/** Copy first-touch ad params onto an enroll URL without dropping starts or tier. */
export function appendAttributionSearchParams(href: string, search: string): string {
  const source = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
  const url = new URL(href, 'http://local');
  for (const key of ATTRIBUTION_QUERY_KEYS) {
    const value = source.get(key)?.trim();
    if (value && !url.searchParams.get(key)) {
      url.searchParams.set(key, value);
    }
  }
  return `${url.pathname}${url.search}${url.hash}`;
}

export function takeControlTierFromEnrollHref(href: string): TakeControlAnalyticsTier | null {
  try {
    const url = new URL(href, 'http://local');
    if (url.pathname === '/enroll/guided') return 1;
    if (url.pathname === '/enroll' || url.pathname === '/enroll/monthly') return 2;
    return null;
  } catch {
    return null;
  }
}
