/** Special pricing FOMO copy switches at midnight IST on 1 Jan 2027. */
export const TAKE_CONTROL_SPECIAL_PRICING_ENDS_AT = Date.parse('2027-01-01T00:00:00+05:30');

export const TAKE_CONTROL_FOMO_REPLACEMENTS: ReadonlyArray<readonly [string, string]> = [
  ['Special pricing till 31 December', 'Special pricing ending soon'],
  ['Special pricing till 31 Dec', 'Special pricing ending soon'],
  ['From ₹13,500 till 31 December', 'From ₹13,500 · Special pricing ending soon'],
  ['till 31 December', 'ending soon'],
  ['till 31 Dec', 'ending soon'],
];

export function takeControlSpecialPricingEnded(now = Date.now()): boolean {
  return now >= TAKE_CONTROL_SPECIAL_PRICING_ENDS_AT;
}

export function applyTakeControlFomoCopy(text: string, now = Date.now()): string {
  if (!takeControlSpecialPricingEnded(now)) return text;
  return TAKE_CONTROL_FOMO_REPLACEMENTS.reduce((next, [from, to]) => next.split(from).join(to), text);
}
