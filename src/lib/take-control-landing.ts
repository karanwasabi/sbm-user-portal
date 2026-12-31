import { DEFAULT_PUBLIC_TRIAL_STARTS } from '@/lib/public-trial-cohort';
import { takeControlSpecialPricingEnded } from '@/lib/take-control-fomo';

export const TAKE_CONTROL_LANDING_PATH = '/take-control';

export const TAKE_CONTROL_GUIDED_ENROLL_PATH = `/enroll/guided?starts=${DEFAULT_PUBLIC_TRIAL_STARTS}`;
export const TAKE_CONTROL_LED_ONCE_ENROLL_PATH = `/enroll?starts=${DEFAULT_PUBLIC_TRIAL_STARTS}`;
export const TAKE_CONTROL_LED_MONTHLY_ENROLL_PATH = `/enroll/monthly?starts=${DEFAULT_PUBLIC_TRIAL_STARTS}`;

export function takeControlLedEnrollPath(payMonthly: boolean): string {
  return payMonthly ? TAKE_CONTROL_LED_MONTHLY_ENROLL_PATH : TAKE_CONTROL_LED_ONCE_ENROLL_PATH;
}

export const TAKE_CONTROL_LANDING_FAQS: { question: string; answer: string }[] = [
  {
    question: 'Is this one-on-one coaching?',
    answer:
      'It’s a group program, so you’ll be part of a batch. But your coach talks to you directly, one to one, and reaches out to you every single day. If something needs a deeper look, you can get on a call.',
  },
  {
    question: 'What is the SBM Effort Score™?',
    answer:
      'One number, from your daily check-ins, that shows how much of the work you’re doing across steps, exercise, food and recovery. You still earn stars for hitting your daily targets. The score shows how far you’ve come, and where the next few points are.',
  },
  {
    question: 'How fast will I lose weight?',
    answer:
      'Slower than a crash diet, on purpose. Fast is usually why people end up starting over. Your first month is built so you can see change: on the scale, which you’ll check two or three times a week, and in your sleep and energy. We don’t promise a number of kilos, because that depends on where you start and the effort you put in.',
  },
  {
    question: 'I’ve failed before. Why is this different?',
    answer:
      'Most plans ask you to change everything at once, then break after one bad week. Take Control changes one thing at a time, and your coach adjusts the plan when life gets messy.',
  },
  {
    question: 'What if I miss days, or have a bad week?',
    answer:
      'We plan for it. If you miss logging, your coach will notice and reach out. Weddings, trips, sick weeks: your goals for the next week reset around how this one actually went, and your coach checks in. If you fall off completely, the 7-Day Reset Protocol™ eases you back in. You pick up from where you are, never from the start.',
  },
  {
    question: 'Do I have to give up foods I love?',
    answer:
      'No. No calorie counting, no weighing meals, no banned list. You learn how much of what you love fits your week, festivals and family dinners included.',
  },
  {
    question: 'How much time does it take?',
    answer:
      'Small daily check-ins, one weekly plan and a live session each week. It’s built around your calendar, work travel and late dinners included.',
  },
  {
    question: 'How is this different from other programs?',
    answer:
      'Lots of programs give you a coach and check-ins, so we won’t pretend that’s new. What you get here is all of it working together: a plan with no calorie counting, one score that shows your effort every day, a coach who reaches out every single day to help you raise it, goals that change with your week, and a reset for when things slip. Your part is to log every day.',
  },
  {
    question: 'What does it cost?',
    answer:
      'Take Control is a 3-month program. Take Control – Coach Guided is ₹13,500 for all 12 weeks till 31 December (10% off ₹15,000), paid once. Take Control – Coach Led is ₹16,800 for all 12 weeks till 31 December (20% off ₹21,000), or ₹6,000 a month. All prices exclusive of taxes.',
  },
  {
    question: 'What happens after three months?',
    answer:
      'Three months is just the start. Your journey with SBM carries on after that: you keep the app and your score, and we keep working with you to hold your weight and go again when you’re ready.',
  },
  {
    question: 'I have thyroid, diabetes or PCOD. Will this work for me?',
    answer:
      'Yes. The plan cuts back sugar and starch and adds protein and fibre, which suits all three, with simple tweaks for your condition. It’s a group program, customised by age, weight and gender rather than built around a medical plan, so keep taking any medication you’re on and talk to your coach once you enrol.',
  },
];

const TAKE_CONTROL_JAN_2027_COST_FAQ =
  'Take Control is a 3-month program. Take Control – Coach Guided is ₹15,000 for all 12 weeks, paid once. Take Control – Coach Led is ₹17,500 for all 12 weeks, or ₹7,000 a month. All prices exclusive of taxes.';

export function takeControlLandingFaqs(now = Date.now()): { question: string; answer: string }[] {
  if (!takeControlSpecialPricingEnded(now)) return TAKE_CONTROL_LANDING_FAQS;
  return TAKE_CONTROL_LANDING_FAQS.map((item) =>
    item.question === 'What does it cost?' ? { ...item, answer: TAKE_CONTROL_JAN_2027_COST_FAQ } : item
  );
}

export const TAKE_CONTROL_TESTIMONIALS: { quote: string; name: string }[] = [
  {
    quote: 'I do have off days and don’t feel very guilty about it as I am confident I will get back on track.',
    name: 'SP, Jan 2026',
  },
  {
    quote:
      'I had periods of travel, wedding, hospital care duties during these 5 months, and I didn’t fall off track. This is my biggest win.',
    name: 'AN, Jan 2026',
  },
  {
    quote:
      'My weight is down, for the first time in years, and consistently. The small bits have compounded and filled me with pride that I can do this.',
    name: 'AB, Jan 2025',
  },
  {
    quote:
      'Normally when I break a routine I take months to get back. But with SBM there’s a reminder every day that helps me get back on track in just a few days.',
    name: 'DS, Jan 2026',
  },
  {
    quote:
      'After years of seeing the scale only ever move up, I can finally see it moving down, considerably. I feel empowered with all we have learnt.',
    name: 'JS, Jan 2025',
  },
];
