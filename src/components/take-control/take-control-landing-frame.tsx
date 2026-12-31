'use client';

import { useEffect, useRef } from 'react';
import { trackPortalEvent } from '@/lib/gtag';
import { trackMetaCustom, trackMetaViewContent } from '@/lib/meta-pixel';
import {
  appendAttributionSearchParams,
  takeControlAnalyticsParams,
  takeControlTierFromEnrollHref,
} from '@/lib/take-control-analytics';
import { captureUtmAttributionFromLocation } from '@/lib/utm-attribution';

function rewriteEnrollLinks(doc: Document, search: string) {
  doc.querySelectorAll<HTMLAnchorElement>('a[href^="/enroll"]').forEach((anchor) => {
    const href = anchor.getAttribute('href');
    if (!href) return;
    const next = appendAttributionSearchParams(href, search);
    if (next !== href) {
      anchor.setAttribute('href', next);
    }
  });
}

export function TakeControlLandingFrame() {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    captureUtmAttributionFromLocation();
    const params = {
      page_path: '/take-control',
      content_name: 'take-control-two-plans',
    };
    trackPortalEvent('portal_take_control_landing_viewed', params);
    trackMetaViewContent({ contentName: 'take-control-two-plans' });
    trackMetaCustom('PortalTakeControlLandingViewed', params);
  }, []);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    let observer: MutationObserver | null = null;
    let abort: AbortController | null = null;

    const bind = () => {
      const doc = iframe.contentDocument;
      if (!doc) return;

      abort?.abort();
      observer?.disconnect();
      abort = new AbortController();
      const { signal } = abort;

      rewriteEnrollLinks(doc, window.location.search);

      const rewrite = () => rewriteEnrollLinks(doc, window.location.search);
      // Bubble after the mock pay-toggle script rewrites the join href.
      doc.addEventListener('change', rewrite, { signal });
      doc.addEventListener(
        'click',
        (event) => {
          rewrite();
          const target = event.target as { closest?: (selector: string) => Element | null } | null;
          const anchor = target?.closest?.('a') ?? null;
          if (!anchor) return;
          const href = anchor.getAttribute('href') ?? '';
          if (!href.startsWith('/enroll')) return;

          const next = appendAttributionSearchParams(href, window.location.search);
          if (next !== href) {
            anchor.setAttribute('href', next);
          }

          const tier = takeControlTierFromEnrollHref(next);
          if (!tier) return;
          const params = {
            page_path: '/take-control',
            destination_path: next,
            ...takeControlAnalyticsParams(tier),
          };
          trackPortalEvent('portal_take_control_plan_selected', params);
          trackMetaCustom('PortalTakeControlPlanSelected', params);
        },
        { capture: true, signal }
      );

      observer = new MutationObserver(rewrite);
      observer.observe(doc.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
    };

    iframe.addEventListener('load', bind);
    if (iframe.contentDocument?.readyState === 'complete') {
      bind();
    }

    return () => {
      iframe.removeEventListener('load', bind);
      abort?.abort();
      observer?.disconnect();
    };
  }, []);

  return (
    <iframe
      ref={iframeRef}
      title="Take Control, Two Plans"
      src="/take-control/mock/index.html"
      className="h-dvh w-full border-0"
    />
  );
}
