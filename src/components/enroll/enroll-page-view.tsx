'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { CalendarDays, Loader2 } from 'lucide-react';
import { EnrollConsentCheckbox } from '@/components/enroll/enroll-consent-checkbox';
import { EnrollPricingSummary, enrollProgramLabel } from '@/components/enroll/enroll-pricing-summary';
import { SbmWordmark } from '@/components/brand/sbm-wordmark';
import { AuthLayout } from '@/components/layout/auth-layout';
import { CountryCombobox } from '@/components/profile/country-combobox';
import { PhoneInput } from '@/components/profile/phone-input';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { SearchableSelect } from '@/components/ui/searchable-select';
import { TextInput } from '@/components/ui/text-input';
import { getCountryDialCode } from '@/lib/country-dial-codes';
import { clearEnrollDraft, readEnrollDraft, saveEnrollDraft } from '@/lib/enroll-draft';
import { trackCheckoutPurchaseOnce } from '@/lib/checkout-analytics';
import {
  trackPortalBeginCheckout,
  trackPortalCheckoutAbandoned,
  trackPortalEvent,
  trackPortalSignUp,
} from '@/lib/gtag';
import { trackMetaBeginCheckout, trackMetaCustom, trackMetaViewContent } from '@/lib/meta-pixel';
import { takeControlAnalyticsParams } from '@/lib/take-control-analytics';
import { combineWhatsapp, formatPhoneE164, parseWhatsapp } from '@/lib/phone-number';
import { normalizePromoCode, normalizePromoCodeInput, promoCodeInputProps } from '@/lib/promo-code';
import {
  DEFAULT_PUBLIC_TRIAL_STARTS,
  normalizePublicTrialStarts,
  publicTrialCohortLabel,
} from '@/lib/public-trial-cohort';
import { openRazorpayOrderCheckout } from '@/lib/razorpay-checkout';
import { toTitleCase } from '@/lib/title-case';
import { captureUtmAttributionFromLocation } from '@/lib/utm-attribution';
import { readAttributionPayloadForApi } from '@/lib/attribution-payload';
import { validateWhatsappNumber } from '@/lib/whatsapp-validation';
import { LATE_NOV16_COHORT_LABEL, LATE_NOV16_STARTS } from '@/lib/late-nov16-enroll';
import {
  getLateNov16TrialCheckoutPreview,
  getTrialCheckoutPreview,
  getTrialEnrollableCohorts,
  postLateNov16TrialCheckoutQuote,
  postTrialCheckoutQuote,
  startLateNov16TrialCheckout,
  startTrialCheckout,
} from '@/utils/client-api';
import type { Country } from '@/types/reference';
import type { PublicTrialEnrollableCohort, TrialCheckoutPreview, TrialProduct, TrialQuote } from '@/types/trial';

type EnrollPageViewProps = {
  product: TrialProduct;
  welcomeProductParam: string;
  countries: Country[];
  suggestedCountryIso?: string;
  /** Secret-gated late join into locked Nov 16 at old prices. */
  lateNov16?: boolean;
  /** 1 Coach Guided, 2 Coach Led. Defaults to Led. */
  takeControlTier?: 1 | 2;
};

export function EnrollPageView({
  product,
  welcomeProductParam,
  countries,
  suggestedCountryIso,
  lateNov16 = false,
  takeControlTier = 2,
}: EnrollPageViewProps) {
  const planName = takeControlTier === 1 ? 'Coach Guided' : 'Coach Led';
  const discountCodeEnabled = product === 'trial_3m' && takeControlTier !== 1;
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const access = (searchParams.get('access') ?? '').trim();
  const startsFromUrl = lateNov16 ? LATE_NOV16_STARTS : normalizePublicTrialStarts(searchParams.get('starts'));
  const [startsOn, setStartsOn] = useState(startsFromUrl);
  const [cohortOptions, setCohortOptions] = useState<PublicTrialEnrollableCohort[]>(
    lateNov16 ? [{ starts_on: LATE_NOV16_STARTS, name: LATE_NOV16_COHORT_LABEL }] : []
  );
  const [preview, setPreview] = useState<TrialCheckoutPreview | null>(null);
  const [loadingPreview, setLoadingPreview] = useState(true);
  const [previewError, setPreviewError] = useState(false);
  const [accessDenied, setAccessDenied] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [countryIso, setCountryIso] = useState(suggestedCountryIso ?? 'IN');
  const [countryManuallySet, setCountryManuallySet] = useState(false);
  const [dpdpConsent, setDpdpConsent] = useState(false);
  const [consentError, setConsentError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState('');
  const [promoError, setPromoError] = useState<string | null>(null);
  const [quotePending, setQuotePending] = useState(false);
  const [quotedQuote, setQuotedQuote] = useState<TrialQuote | null>(null);
  const [whatsappDialIso, setWhatsappDialIso] = useState(suggestedCountryIso ?? 'IN');
  const whatsappDialIsoRef = useRef(suggestedCountryIso);
  const lastCheckoutRef = useRef<{
    sessionId: string;
    valuePaise: number;
    cohortName: string;
    pricingRegion: string;
  } | null>(null);

  const replaceStartsInUrl = useCallback(
    (nextStarts: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set('starts', nextStarts);
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams]
  );

  useEffect(() => {
    if (lateNov16) {
      setStartsOn(LATE_NOV16_STARTS);
      return;
    }
    if (startsFromUrl !== startsOn) {
      setStartsOn(startsFromUrl);
    }
    if (searchParams.get('starts') !== startsFromUrl) {
      replaceStartsInUrl(startsFromUrl);
    }
    // Only sync when the URL-derived starts value changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- intentional URL → state sync
  }, [startsFromUrl, lateNov16]);

  useEffect(() => {
    const draft = readEnrollDraft(product);
    if (!draft) return;
    setFirstName(draft.firstName);
    setLastName(draft.lastName);
    setEmail(draft.email);
    setWhatsapp(draft.whatsapp);
    setCountryIso(draft.countryIso);
    setCountryManuallySet(draft.countryManuallySet);
    setWhatsappDialIso(draft.whatsappDialIso);
    whatsappDialIsoRef.current = draft.whatsappDialIso;
  }, [product]);

  useEffect(() => {
    captureUtmAttributionFromLocation();
    const params = {
      page_path: pathname,
      trial_product: product,
      ...takeControlAnalyticsParams(takeControlTier),
    };
    trackPortalEvent('portal_enroll_viewed', params);
    trackMetaViewContent({
      contentName: takeControlTier === 1 ? 'coach_guided' : 'coach_led',
      takeControlTier,
    });
    trackMetaCustom('PortalEnrollViewed', params);
  }, [pathname, product, takeControlTier]);

  useEffect(() => {
    if (lateNov16) {
      setCohortOptions([{ starts_on: LATE_NOV16_STARTS, name: LATE_NOV16_COHORT_LABEL }]);
      return;
    }
    let cancelled = false;
    void (async () => {
      try {
        const data = await getTrialEnrollableCohorts();
        if (cancelled) return;
        setCohortOptions(data.cohorts);
      } catch {
        if (!cancelled) {
          setCohortOptions([{ starts_on: DEFAULT_PUBLIC_TRIAL_STARTS, name: 'Jan 2027' }]);
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [lateNov16]);

  const loadPreview = useCallback(async () => {
    setLoadingPreview(true);
    setPreviewError(false);
    setAccessDenied(false);
    try {
      if (lateNov16) {
        if (!access) {
          setPreview(null);
          setAccessDenied(true);
          return;
        }
        const data = await getLateNov16TrialCheckoutPreview(product, access);
        setPreview(data);
        return;
      }
      const data = await getTrialCheckoutPreview(product, startsOn, takeControlTier);
      setPreview(data);
    } catch {
      setPreview(null);
      if (lateNov16) {
        setAccessDenied(true);
      } else {
        setPreviewError(true);
      }
    } finally {
      setLoadingPreview(false);
    }
  }, [product, startsOn, lateNov16, access, takeControlTier]);

  useEffect(() => {
    void loadPreview();
  }, [loadPreview]);

  const cohortSelectOptions = useMemo(
    () =>
      (cohortOptions.length > 0 ? cohortOptions : [{ starts_on: DEFAULT_PUBLIC_TRIAL_STARTS, name: 'Jan 2027' }]).map(
        (cohort) => ({
          value: cohort.starts_on,
          label: lateNov16 ? LATE_NOV16_COHORT_LABEL : publicTrialCohortLabel(cohort.starts_on),
        })
      ),
    [cohortOptions, lateNov16]
  );

  const handleStartsChange = (next: string) => {
    const normalized = normalizePublicTrialStarts(next);
    setStartsOn(normalized);
    replaceStartsInUrl(normalized);
  };

  const baseQuote = useMemo(() => {
    if (!preview) return null;
    return countryIso === 'IN' ? preview.domestic : preview.international;
  }, [preview, countryIso]);

  const displayQuote = discountCodeEnabled ? (quotedQuote ?? baseQuote) : baseQuote;

  useEffect(() => {
    setAppliedPromo('');
    setPromoCode('');
    setQuotedQuote(null);
    setPromoError(null);
  }, [countryIso]);

  const handleApplyPromo = async () => {
    const normalized = normalizePromoCode(promoCode);
    if (!normalized) {
      setPromoError('Enter a discount code.');
      return;
    }

    setPromoCode(normalized);
    setPromoError(null);
    setQuotePending(true);
    try {
      const quote = lateNov16
        ? await postLateNov16TrialCheckoutQuote({
            product,
            country_code: countryIso,
            access,
            promo_code: normalized,
          })
        : await postTrialCheckoutQuote({
            product,
            country_code: countryIso,
            promo_code: normalized,
            starts: startsOn,
            take_control_tier: takeControlTier,
          });
      setAppliedPromo(normalized);
      setQuotedQuote(quote);
    } catch (err) {
      setPromoError(err instanceof Error ? err.message : 'Failed to apply discount code.');
      setAppliedPromo('');
      setQuotedQuote(null);
    } finally {
      setQuotePending(false);
    }
  };

  const handleClearPromo = () => {
    setAppliedPromo('');
    setPromoCode('');
    setPromoError(null);
    setQuotedQuote(null);
  };

  const handleDialIsoChange = (iso: string) => {
    whatsappDialIsoRef.current = iso;
    setWhatsappDialIso(iso);
    if (!countryManuallySet && iso) {
      setCountryIso(iso);
    }
  };

  const handleSubmit = async () => {
    setFormError(null);
    if (!dpdpConsent) {
      setConsentError(true);
      return;
    }
    setConsentError(false);

    if (!firstName.trim() || !email.trim() || !whatsapp.trim()) {
      setFormError('Please fill in all required fields.');
      return;
    }

    const dialIso = whatsappDialIso || countryIso;
    const parsed = parseWhatsapp(whatsapp, dialIso);
    const whatsappError = validateWhatsappNumber(whatsapp, dialIso);
    if (whatsappError) {
      setFormError(whatsappError);
      return;
    }

    const whatsappE164 = formatPhoneE164(
      combineWhatsapp(parsed.dialCode, parsed.nationalNumber, parsed.dialIso || dialIso),
      dialIso
    );

    saveEnrollDraft({
      product,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim().toLowerCase(),
      whatsapp,
      countryIso,
      whatsappDialIso: dialIso,
      countryManuallySet,
    });

    setSubmitting(true);
    try {
      const startBody = {
        product,
        first_name: toTitleCase(firstName.trim()),
        last_name: toTitleCase(lastName.trim()),
        email: email.trim().toLowerCase(),
        whatsapp: whatsappE164,
        country_code: countryIso,
        dpdp_consent: true,
        starts: startsOn,
        take_control_tier: takeControlTier,
        ...(readAttributionPayloadForApi() ?? {}),
        ...(discountCodeEnabled && appliedPromo ? { promo_code: appliedPromo } : {}),
      };
      const start = lateNov16
        ? await startLateNov16TrialCheckout({ ...startBody, access })
        : await startTrialCheckout(startBody);

      const welcomeUrl = `/welcome/take-control?product=${encodeURIComponent(welcomeProductParam)}&session=${encodeURIComponent(start.checkout_session_id)}&tier=${takeControlTier}`;
      const pricingRegion = countryIso === 'IN' ? 'domestic' : 'international';
      const checkoutValuePaise = displayQuote?.total_paise ?? start.amount_paise;
      const checkoutAnalytics = {
        valuePaise: checkoutValuePaise,
        cohortName: start.cohort_name,
        pricingRegion,
        trialProduct: product,
        takeControlTier,
      };

      trackPortalSignUp('trial_enroll', takeControlTier);
      trackPortalBeginCheckout(checkoutAnalytics);
      trackMetaBeginCheckout({
        valuePaise: checkoutValuePaise,
        trialProduct: product,
        takeControlTier,
      });

      lastCheckoutRef.current = {
        sessionId: start.checkout_session_id,
        valuePaise: start.amount_paise,
        cohortName: start.cohort_name,
        pricingRegion,
      };

      if (start.mock || !start.razorpay_key_id || !start.razorpay_order_id) {
        trackCheckoutPurchaseOnce({
          transactionId: start.checkout_session_id,
          valuePaise: start.amount_paise,
          cohortName: start.cohort_name,
          pricingRegion,
          trialProduct: product,
          takeControlTier,
        });
        clearEnrollDraft();
        window.location.href = welcomeUrl;
        return;
      }

      await openRazorpayOrderCheckout({
        key: start.razorpay_key_id,
        orderId: start.razorpay_order_id,
        customerId: start.razorpay_customer_id,
        checkoutSessionId: start.checkout_session_id,
        description: `Take Control · ${planName} · ${start.cohort_name}`,
        pricingRegion: countryIso === 'IN' ? 'domestic' : 'international',
        returnDestination: welcomeUrl,
        pendingCheckout: {
          valuePaise: start.amount_paise,
          cohortName: start.cohort_name,
          pricingRegion,
          trialProduct: product,
          takeControlTier,
        },
        prefill: {
          name: `${firstName.trim()} ${lastName.trim()}`.trim(),
          email: email.trim(),
          contact: whatsappE164,
          contactCountryIso: dialIso,
        },
        onSuccess: () => {
          const checkout = lastCheckoutRef.current;
          if (checkout) {
            trackCheckoutPurchaseOnce({
              transactionId: checkout.sessionId,
              valuePaise: checkout.valuePaise,
              cohortName: checkout.cohortName,
              pricingRegion: checkout.pricingRegion,
              trialProduct: product,
              takeControlTier,
            });
          }
          clearEnrollDraft();
          window.location.href = welcomeUrl;
        },
        onDismiss: () => {
          setSubmitting(false);
          if (preview) {
            trackPortalCheckoutAbandoned({
              valuePaise: start.amount_paise,
              cohortName: start.cohort_name,
              pricingRegion,
              trialProduct: product,
              takeControlTier,
            });
          }
        },
      });
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout variant="account">
      <div className="mx-auto flex w-full max-w-[420px] flex-col gap-5">
        <div className="text-center">
          <div className="mb-5 flex justify-center overflow-x-auto">
            <SbmWordmark size="lg" showSubtitle={false} />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">
            Take Control – {planName}
            <span className="mt-1 block text-brand">{enrollProgramLabel(product)}</span>
          </h1>
        </div>

        {loadingPreview ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-6 w-6 animate-spin text-brand" />
          </div>
        ) : accessDenied ? (
          <div className="flex flex-col items-center gap-4 py-8 text-center">
            <p className="text-sm text-slate-600">This signup link is invalid or expired.</p>
          </div>
        ) : previewError || !preview || !displayQuote ? (
          <div className="flex flex-col items-center gap-4 py-8 text-center">
            <p className="text-sm text-slate-600">Could not load pricing. Please try again or refresh the page.</p>
            <Button type="button" variant="light" size="md" onClick={() => void loadPreview()}>
              Try again
            </Button>
          </div>
        ) : (
          <>
            <div className="space-y-3.5">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Field label="First name">
                  <TextInput value={firstName} onChange={setFirstName} autoComplete="given-name" />
                </Field>
                <Field label="Last name">
                  <TextInput value={lastName} onChange={setLastName} autoComplete="family-name" />
                </Field>
              </div>
              <Field label="Email">
                <TextInput type="email" value={email} onChange={setEmail} autoComplete="email" />
              </Field>
              <Field label="WhatsApp">
                <PhoneInput
                  value={whatsapp}
                  onChange={setWhatsapp}
                  countries={countries}
                  suggestedCountryIso={suggestedCountryIso}
                  preferredDialIso={whatsappDialIso}
                  onDialIsoChange={handleDialIsoChange}
                  className="flex-col sm:flex-row sm:items-start"
                  dialCodeClassName="w-full sm:w-35 sm:shrink-0"
                  mobileClassName="w-full sm:flex-1"
                />
              </Field>
              <Field label="Country">
                <CountryCombobox
                  value={countryIso}
                  onChange={(value) => {
                    setCountryManuallySet(true);
                    setCountryIso(value);
                    const dial = getCountryDialCode(value);
                    if (dial && !whatsapp.trim()) {
                      whatsappDialIsoRef.current = value;
                    }
                  }}
                  countries={countries}
                />
              </Field>

              {cohortSelectOptions.length > 1 ? (
                <Field label="Program start">
                  <SearchableSelect
                    value={startsOn}
                    onChange={handleStartsChange}
                    options={cohortSelectOptions}
                    placeholder="Select start date"
                    leftIcon={<CalendarDays size={16} />}
                    searchable={false}
                    disabled={submitting}
                  />
                </Field>
              ) : null}

              <EnrollConsentCheckbox
                checked={dpdpConsent}
                onChange={(checked) => {
                  setDpdpConsent(checked);
                  if (checked) setConsentError(false);
                }}
                error={consentError}
              />

              {formError ? (
                <p className="text-[12.5px] font-semibold text-danger-press" role="alert">
                  {formError}
                </p>
              ) : null}

              {discountCodeEnabled ? (
                <Field label="Discount code">
                  <div className="flex gap-2">
                    <TextInput
                      value={promoCode}
                      onChange={(value) => setPromoCode(normalizePromoCodeInput(value))}
                      placeholder="Enter code"
                      className={promoCodeInputProps.className}
                      autoCapitalize={promoCodeInputProps.autoCapitalize}
                      autoCorrect={promoCodeInputProps.autoCorrect}
                      spellCheck={promoCodeInputProps.spellCheck}
                    />
                    <Button
                      type="button"
                      variant="light"
                      size="md"
                      onClick={() => void handleApplyPromo()}
                      disabled={quotePending || submitting}
                    >
                      Apply
                    </Button>
                    {appliedPromo ? (
                      <Button
                        type="button"
                        variant="light"
                        size="md"
                        onClick={handleClearPromo}
                        disabled={quotePending || submitting}
                      >
                        Clear
                      </Button>
                    ) : null}
                  </div>
                  {promoError ? (
                    <p className="mt-1.5 text-[12.5px] font-semibold text-danger-press" role="alert">
                      {promoError}
                    </p>
                  ) : null}
                </Field>
              ) : null}
            </div>

            <EnrollPricingSummary product={product} quote={displayQuote} startsOn={preview.starts_on} />

            <Button
              type="button"
              variant="primary"
              size="lg"
              className="w-full"
              disabled={submitting}
              onClick={() => void handleSubmit()}
              rightIcon={submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : undefined}
            >
              {submitting ? 'Initiating payment…' : 'Enroll'}
            </Button>
          </>
        )}
      </div>
    </AuthLayout>
  );
}
