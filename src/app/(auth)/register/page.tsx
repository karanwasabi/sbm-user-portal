'use client';

import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SbmWordmark } from '@/components/brand/sbm-wordmark';
import { AuthLayout } from '@/components/layout/auth-layout';
import { Button } from '@/components/ui/button';
import { trackPortalEvent } from '@/lib/gtag';
import { trackMetaCustom } from '@/lib/meta-pixel';
import { captureUtmAttributionFromLocation } from '@/lib/utm-attribution';
import { registerTrialPriceCopy, type RegisterTrialPriceCopy } from '@/lib/trial-early-bird';
import { getTrialCheckoutPreview } from '@/utils/client-api';

const optionCardClassName =
  'flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_12px_30px_-18px_rgba(15,23,42,0.35)] sm:p-6';

export default function RegisterPage() {
  const [prices, setPrices] = useState<RegisterTrialPriceCopy>(() =>
    registerTrialPriceCopy(new Date(), { prepaidEarlyBird: true })
  );

  useEffect(() => {
    captureUtmAttributionFromLocation();
    trackPortalEvent('portal_register_options_viewed', {
      page_path: '/register',
    });
    trackMetaCustom('PortalRegisterOptionsViewed', {
      page_path: '/register',
    });
  }, []);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const preview = await getTrialCheckoutPreview('trial_3m');
        if (cancelled) return;
        setPrices(registerTrialPriceCopy(new Date(), { prepaidEarlyBird: preview.early_bird === true }));
      } catch {
        if (!cancelled) {
          setPrices(registerTrialPriceCopy(new Date(), { prepaidEarlyBird: true }));
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleTrialClick = () => {
    trackPortalEvent('portal_register_option_selected', {
      page_path: '/register',
      selected_plan: 'trial_1m',
      destination_path: '/enroll/monthly',
    });
    trackMetaCustom('PortalRegisterOptionSelected', {
      page_path: '/register',
      selected_plan: 'trial_1m',
      destination_path: '/enroll/monthly',
    });
  };

  const handleProgramClick = () => {
    trackPortalEvent('portal_register_option_selected', {
      page_path: '/register',
      selected_plan: 'trial_3m',
      destination_path: '/enroll',
    });
    trackMetaCustom('PortalRegisterOptionSelected', {
      page_path: '/register',
      selected_plan: 'trial_3m',
      destination_path: '/enroll',
    });
  };

  return (
    <AuthLayout variant="register">
      <div className="mb-5 flex flex-col gap-3 border-b border-slate-100 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex justify-center sm:block">
          <SbmWordmark size="lg" showSubtitle={false} />
        </div>
        <p className="text-center text-sm font-medium text-slate-500 sm:text-left">
          Choose how you want to begin <span className="font-bold text-brand">Take Control</span>
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className={optionCardClassName}>
          <div className="flex min-h-6 items-start justify-end">
            <span
              aria-hidden
              className="invisible rounded-full px-3 py-1 text-[10px] font-bold tracking-wide uppercase"
            >
              Early bird
            </span>
          </div>
          <h2 className="mt-2 text-xl font-bold text-slate-900">MONTHLY</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
            <li>Experience the whole SBM package in 4 weeks.</li>
            <li>Continue the membership if it feels like a fit after 1 month.</li>
          </ul>
          <div className="mt-auto pt-6">
            <p className="text-[2rem] leading-none font-bold tracking-tight text-slate-900">
              {prices.monthlyChargedLabel}{' '}
              {prices.monthlyStrikeLabel ? (
                <span className="text-lg font-medium text-slate-400 line-through">{prices.monthlyStrikeLabel}</span>
              ) : null}{' '}
              <span className="text-xl font-medium text-slate-700">+ taxes</span>
            </p>
            {prices.monthlyDiscountLabel ? (
              <p className="mt-2 text-sm font-semibold text-success">{prices.monthlyDiscountLabel}</p>
            ) : null}
            <div className="mt-5" onClick={handleTrialClick}>
              <Button href="/enroll/monthly" variant="primary" size="md" rightIcon={<ArrowRight className="h-4 w-4" />}>
                Register for Monthly
              </Button>
            </div>
          </div>
        </section>

        <section className={optionCardClassName}>
          <div className="flex min-h-6 items-start justify-end gap-2">
            {prices.earlyBird ? (
              <span className="rounded-full bg-brand/10 px-3 py-1 text-[10px] font-bold tracking-wide text-brand uppercase">
                Early bird
              </span>
            ) : null}
            <span className="rounded-full bg-brand px-3 py-1 text-[10px] font-bold tracking-wide text-white uppercase">
              WITH MONEYBACK GUARANTEE
            </span>
          </div>
          <h2 className="mt-2 text-xl font-bold text-slate-900">3-MONTH TAKE CONTROL PROGRAM</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
            <li>12-week, structured flagship program</li>
            <li>
              Our Flagship program is backed by our Refund Policy. Money back if you don&apos;t see the progress in 12
              weeks.
            </li>
          </ul>
          <div className="mt-auto pt-6">
            <p className="text-[2rem] leading-none font-bold tracking-tight text-slate-900">
              {prices.prepaidChargedLabel}{' '}
              {prices.prepaidStrikeLabel ? (
                <span className="text-lg font-medium text-slate-400 line-through">{prices.prepaidStrikeLabel}</span>
              ) : null}{' '}
              <span className="text-xl font-medium text-slate-700">+ taxes</span>
            </p>
            {prices.prepaidDiscountLabel ? (
              <p className="mt-2 text-sm font-semibold text-success">{prices.prepaidDiscountLabel}</p>
            ) : null}
            <div className="mt-5" onClick={handleProgramClick}>
              <Button href="/enroll" variant="primary" size="md" rightIcon={<ArrowRight className="h-4 w-4" />}>
                Register for the 3 Month Program
              </Button>
            </div>
          </div>
        </section>
      </div>
    </AuthLayout>
  );
}
