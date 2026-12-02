export const UTM_ATTRIBUTION_COOKIE = 'sbm_utm_first_touch';
const UTM_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 30;

export type UtmAttribution = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  gclid?: string;
  gbraid?: string;
  wbraid?: string;
  fbclid?: string;
  /** Unix seconds when fbclid was first observed (for Meta fbc synthesis). */
  meta_click_time?: number;
  /** First-touch external document.referrer (not same-site). */
  http_referrer?: string;
  /** First-touch pathname + search at capture time. */
  landing_page?: string;
};

function normalizeAttributionValue(value: string | null): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim();
  return trimmed ? trimmed : undefined;
}

function isInternalHost(host: string): boolean {
  const h = host.toLowerCase();
  return (
    h === 'localhost' ||
    h.endsWith('.localhost') ||
    h.endsWith('.local') ||
    h === 'slowburnmethod.in' ||
    h.endsWith('.slowburnmethod.in')
  );
}

/** External document.referrer only; omit same-site / empty. */
function captureExternalReferrer(): string | undefined {
  if (typeof document === 'undefined') return undefined;
  const raw = normalizeAttributionValue(document.referrer || null);
  if (!raw) return undefined;
  try {
    const ref = new URL(raw);
    if (isInternalHost(ref.hostname)) return undefined;
    return raw;
  } catch {
    return undefined;
  }
}

function captureLandingPage(): string | undefined {
  if (typeof window === 'undefined') return undefined;
  return normalizeAttributionValue(`${window.location.pathname}${window.location.search}`);
}

function parseUtmCookie(value?: string): UtmAttribution | null {
  if (!value?.trim()) return null;
  try {
    const parsed = JSON.parse(value) as UtmAttribution;
    const merged: UtmAttribution = {
      utm_source: normalizeAttributionValue(parsed.utm_source ?? null),
      utm_medium: normalizeAttributionValue(parsed.utm_medium ?? null),
      utm_campaign: normalizeAttributionValue(parsed.utm_campaign ?? null),
      utm_content: normalizeAttributionValue(parsed.utm_content ?? null),
      utm_term: normalizeAttributionValue(parsed.utm_term ?? null),
      gclid: normalizeAttributionValue(parsed.gclid ?? null),
      gbraid: normalizeAttributionValue(parsed.gbraid ?? null),
      wbraid: normalizeAttributionValue(parsed.wbraid ?? null),
      fbclid: normalizeAttributionValue(parsed.fbclid ?? null),
      meta_click_time:
        typeof parsed.meta_click_time === 'number' && parsed.meta_click_time > 0 ? parsed.meta_click_time : undefined,
      http_referrer: normalizeAttributionValue(parsed.http_referrer ?? null),
      landing_page: normalizeAttributionValue(parsed.landing_page ?? null),
    };
    return hasAnyAttribution(merged) ? merged : null;
  } catch {
    return null;
  }
}

function hasAnyAttribution(value: UtmAttribution | null): value is UtmAttribution {
  return Boolean(
    value &&
    (value.utm_source ||
      value.utm_medium ||
      value.utm_campaign ||
      value.utm_content ||
      value.utm_term ||
      value.gclid ||
      value.gbraid ||
      value.wbraid ||
      value.fbclid ||
      value.http_referrer ||
      value.landing_page)
  );
}

function readCookieValue(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const encodedName = `${encodeURIComponent(name)}=`;
  const parts = document.cookie.split(';');
  for (const part of parts) {
    const trimmed = part.trim();
    if (!trimmed.startsWith(encodedName)) continue;
    return decodeURIComponent(trimmed.slice(encodedName.length));
  }
  return null;
}

function writeUtmCookie(value: UtmAttribution): void {
  if (typeof document === 'undefined') return;
  const serialized = encodeURIComponent(JSON.stringify(value));
  const domain = utmCookieDomain();
  const domainAttr = domain ? `; Domain=${domain}` : '';
  document.cookie = `${UTM_ATTRIBUTION_COOKIE}=${serialized}; Max-Age=${UTM_COOKIE_MAX_AGE_SECONDS}; Path=/; SameSite=Lax${domainAttr}`;
}

/** Share first-touch UTMs across *.slowburnmethod.in (portal, forms, marketing). */
function utmCookieDomain(): string | undefined {
  if (typeof window === 'undefined') return undefined;
  const host = window.location.hostname;
  if (host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local')) {
    return undefined;
  }
  if (host === 'slowburnmethod.in' || host.endsWith('.slowburnmethod.in')) {
    return '.slowburnmethod.in';
  }
  return undefined;
}

export function readUtmAttributionFromCookie(): UtmAttribution | null {
  return parseUtmCookie(readCookieValue(UTM_ATTRIBUTION_COOKIE) ?? undefined);
}

export function captureUtmAttributionFromLocation(): UtmAttribution | null {
  if (typeof window === 'undefined') return null;

  const url = new URL(window.location.href);
  const fromUrl: UtmAttribution = {
    utm_source: normalizeAttributionValue(url.searchParams.get('utm_source')),
    utm_medium: normalizeAttributionValue(url.searchParams.get('utm_medium')),
    utm_campaign: normalizeAttributionValue(url.searchParams.get('utm_campaign')),
    utm_content: normalizeAttributionValue(url.searchParams.get('utm_content')),
    utm_term: normalizeAttributionValue(url.searchParams.get('utm_term')),
    gclid: normalizeAttributionValue(url.searchParams.get('gclid')),
    gbraid: normalizeAttributionValue(url.searchParams.get('gbraid')),
    wbraid: normalizeAttributionValue(url.searchParams.get('wbraid')),
    fbclid: normalizeAttributionValue(url.searchParams.get('fbclid')),
  };

  const existing = readUtmAttributionFromCookie();
  const urlFbclid = fromUrl.fbclid;
  const merged: UtmAttribution = {
    utm_source: existing?.utm_source ?? fromUrl.utm_source,
    utm_medium: existing?.utm_medium ?? fromUrl.utm_medium,
    utm_campaign: existing?.utm_campaign ?? fromUrl.utm_campaign,
    utm_content: existing?.utm_content ?? fromUrl.utm_content,
    utm_term: existing?.utm_term ?? fromUrl.utm_term,
    gclid: existing?.gclid ?? fromUrl.gclid,
    gbraid: existing?.gbraid ?? fromUrl.gbraid,
    wbraid: existing?.wbraid ?? fromUrl.wbraid,
    fbclid: existing?.fbclid ?? urlFbclid,
    meta_click_time: existing?.meta_click_time ?? (urlFbclid ? Math.floor(Date.now() / 1000) : undefined),
    http_referrer: existing?.http_referrer ?? captureExternalReferrer(),
    landing_page: existing?.landing_page ?? captureLandingPage(),
  };

  if (!hasAnyAttribution(merged)) {
    return null;
  }
  writeUtmCookie(merged);
  return merged;
}
