'use client';

import { Fraunces } from 'next/font/google';
import Link from 'next/link';
import { useState } from 'react';
import { SbmWordmark } from '@/components/brand/sbm-wordmark';
import {
  TAKE_CONTROL_GUIDED_ENROLL_PATH,
  TAKE_CONTROL_LANDING_FAQS,
  TAKE_CONTROL_TESTIMONIALS,
  takeControlLedEnrollPath,
} from '@/lib/take-control-landing';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['500', '600'],
  display: 'swap',
});

const GUIDED_INCLUDED = [
  'Your Strategic Nutrition Plan™',
  'Coach Raj’s WhatsApp classroom',
  'Weekly live sessions with Coach Raj and SBM coaches',
  'The SBM app for tracking',
  'Strength training videos, 3 times a week',
  '7-Day Reset Protocol™',
];

export function TakeControlLandingView() {
  const [ledMonthly, setLedMonthly] = useState(false);
  const [openFaq, setOpenFaq] = useState<string | null>(TAKE_CONTROL_LANDING_FAQS[0]?.question ?? null);

  return (
    <div className="bg-[#F2F3FB] pb-36 text-[#1C1630]">
      <div className="flex flex-wrap items-center justify-center gap-2 bg-[#2B1E66] px-4 py-2.5 text-center text-sm font-medium text-white">
        <span>Registrations open now for January batch!</span>
        <span className="rounded-full bg-[#F19F4D] px-3 py-0.5 text-[12.5px] font-bold text-[#1C1630]">
          Special pricing
        </span>
      </div>

      <header className="border-b border-slate-200/70 bg-[#F2F3FB] px-4 py-3">
        <div className="mx-auto flex max-w-6xl items-center">
          <a href="https://slowburnmethod.in/" aria-label="Slow Burn Method homepage">
            <SbmWordmark size="md" showSubtitle={false} />
          </a>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-2 lg:items-center lg:py-16">
        <div>
          <p className="text-sm font-semibold tracking-[0.12em] text-[#5838D0] uppercase">
            Take control · 3-month online program
          </p>
          <h1 className={`${fraunces.className} mt-3 text-4xl leading-tight font-semibold sm:text-5xl`}>
            Take the weight off.
            <span className="mt-1 block text-[#5838D0]">And this time, it stays off.</span>
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4A4560]">
            You’ve lost weight before. Then life got busy. This time, build habits that keep it off for life.
          </p>
          <p className="mt-5 text-sm font-semibold text-[#5838D0]">Batch starts Mon, 11 Jan</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#register-now"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#5838D0] px-6 text-sm font-semibold text-white"
            >
              Register for the January batch
            </a>
            <p className="text-sm text-[#4A4560]">
              Special pricing · From <span className="line-through">₹15,000</span>{' '}
              <span className="font-semibold text-[#1C1630]">₹13,500</span> for 12 weeks + taxes
            </p>
          </div>
        </div>
        <div className="overflow-hidden rounded-3xl bg-white shadow-[0_18px_44px_rgba(88,56,208,0.12)]">
          <picture>
            <source media="(max-width: 767px)" srcSet="/take-control/6863c660e3f1.jpg" />
            <img
              src="/take-control/8d5fac0ca8bc.jpg"
              alt="Raj Ganpath, Slow Burn Method coach"
              className="h-auto w-full object-cover object-center"
            />
          </picture>
        </div>
      </section>

      <section className="bg-white px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <h2 className={`${fraunces.className} text-3xl font-semibold`}>
            Five things that do the heavy lifting for you.
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              ['Strategic Nutrition Plan™', 'Know exactly what to eat. No counting calories, no banned foods.'],
              ['A coach who reaches out', 'Your SBM coach guides you and keeps you on track through the week.'],
              ['The SBM app', 'Your plan and daily check-ins, so your coach can see how your week is really going.'],
              [
                'Weekly live sessions',
                'Learn from experts like Raj Ganpath on the whats, whys and hows of weight loss.',
              ],
              ['Effort Score™', 'One number from your daily check-ins that shows how much of the work you’re doing.'],
              ['7-Day Reset Protocol™', 'If you fall off, your coach eases you back in from where you left off.'],
            ].map(([title, body]) => (
              <article key={title} className="rounded-2xl bg-[#F0E8F8] p-5">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A4560]">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <h2 className={`${fraunces.className} text-3xl font-semibold`}>Early proof first, then habits that last.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              [
                'Month 1',
                'Visible early results',
                'The scale starts to move, and you feel it in your sleep and energy.',
              ],
              [
                'Months 2 and 3',
                'Efforts turn into habits',
                'The effort behind those first results becomes part of your day.',
              ],
              [
                'After three months',
                'Habits turn into long-term results',
                'The habits you’ve built keep paying off. And your journey with SBM doesn’t have to end here.',
              ],
            ].map(([kicker, title, body]) => (
              <article key={title} className="rounded-2xl bg-white p-5 shadow-sm">
                <p className="text-xs font-semibold tracking-wide text-[#5838D0] uppercase">{kicker}</p>
                <h3 className={`${fraunces.className} mt-2 text-xl font-semibold`}>{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A4560]">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <h2 className={`${fraunces.className} text-3xl font-semibold`}>What students say</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {TAKE_CONTROL_TESTIMONIALS.map((item) => (
              <blockquote key={item.name} className="rounded-2xl bg-[#F7F2FC] p-5">
                <p className="text-sm leading-relaxed">“{item.quote}”</p>
                <footer className="mt-3 text-sm font-semibold text-[#5838D0]">{item.name}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section id="register-now" className="bg-[#F0E8F8] px-4 py-16">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-sm font-semibold tracking-[0.12em] text-[#5838D0] uppercase">
            Find the plan that fits you
          </p>
          <h2 className={`${fraunces.className} mt-3 text-3xl font-semibold sm:text-4xl`}>
            Choose the level of guidance and support that suits you best.
          </h2>
          <p className="mt-4 inline-flex rounded-full bg-[#5838D0] px-4 py-1.5 text-sm font-semibold text-white">
            January batch starts Monday, 11 January
          </p>
        </div>

        <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-2">
          <article className="flex flex-col overflow-hidden rounded-3xl border border-[#E2DAF0] bg-white text-left">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/take-control/guided_card.jpg"
              alt="An SBM coach reviewing a student's week"
              className="aspect-[4/3] w-full object-cover object-top"
            />
            <div className="flex flex-1 flex-col gap-4 p-6">
              <div>
                <h3 className={`${fraunces.className} text-2xl font-semibold`}>Take Control – Coach Guided</h3>
                <p className={`${fraunces.className} mt-1 text-[#7A6BB8] italic`}>“Show me how to do it.”</p>
                <p className="mt-1 text-sm font-medium text-[#5838D0]">3-month online program</p>
              </div>
              <div className="rounded-2xl border border-[#E2DAF0] bg-[#F6F2FF] p-4">
                <p className="text-xs font-semibold tracking-wide text-[#5838D0] uppercase">Coach support</p>
                <p className="mt-1 font-medium">
                  Your SBM coach guides you, with <b>weekly</b> touch points.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#5838D0] uppercase">Also included</p>
                <ul className="mt-2 space-y-1.5 text-sm">
                  {GUIDED_INCLUDED.map((item) => (
                    <li key={item}>✓ {item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#5838D0] uppercase">For you if</p>
                <p className="mt-1 text-sm text-[#4A4560]">
                  You want a structured plan with weekly guidance from your coach.
                </p>
              </div>
              <div className="mt-auto border-t border-[#EEE8F7] pt-4">
                <span className="inline-flex rounded-full bg-[#F19F4D] px-2.5 py-0.5 text-xs font-bold">10% OFF</span>
                <p className={`${fraunces.className} mt-2 text-4xl font-semibold`}>
                  <span className="mr-2 font-sans text-lg font-normal text-[#8A84A0] line-through">₹15,000</span>
                  ₹13,500
                </p>
                <p className="mt-1 text-sm text-[#4A4560]">+ taxes · 12 weeks</p>
                <p className="mt-2 inline-flex rounded-lg bg-[#F0E8F8] px-2.5 py-1 text-sm font-semibold text-[#5838D0]">
                  ₹4,500 a month
                </p>
                <p className="mt-2 text-sm font-semibold text-[#2E7D4F]">You save ₹1,500</p>
                <Link
                  href={TAKE_CONTROL_GUIDED_ENROLL_PATH}
                  className="mt-4 inline-flex min-h-12 w-full scroll-mb-28 items-center justify-center rounded-full border border-[#5838D0] text-sm font-semibold text-[#5838D0]"
                >
                  Join The January Batch
                </Link>
              </div>
            </div>
          </article>

          <article className="flex flex-col overflow-hidden rounded-3xl border-[1.5px] border-[#5838D0] bg-white text-left shadow-[0_18px_44px_rgba(88,56,208,0.16)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/take-control/led_card.jpg"
              alt="An SBM coach at work with a student"
              className="aspect-[4/3] w-full object-cover object-top"
            />
            <div className="flex flex-1 flex-col gap-4 p-6">
              <div>
                <h3 className={`${fraunces.className} text-2xl font-semibold`}>Take Control – Coach Led</h3>
                <p className={`${fraunces.className} mt-1 text-[#7A6BB8] italic`}>“Make me do it.”</p>
                <p className="mt-1 text-sm font-medium text-[#5838D0]">3-month online program</p>
              </div>
              <div className="rounded-2xl bg-[#5838D0] p-4 text-white">
                <p className="text-xs font-semibold tracking-wide text-[#F5C26B] uppercase">Coach support</p>
                <p className="mt-1 font-medium">
                  Your SBM coach is in touch <b>every day</b>, guiding and supporting you.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#5838D0] uppercase">Also included</p>
                <ul className="mt-2 space-y-1.5 text-sm">
                  {GUIDED_INCLUDED.map((item) => (
                    <li key={item}>✓ {item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#5838D0] uppercase">For you if</p>
                <p className="mt-1 text-sm text-[#4A4560]">
                  You want more personalised coaching and daily accountability.
                </p>
              </div>
              <div className="mt-auto border-t border-[#EEE8F7] pt-4">
                <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="How you'd like to pay">
                  <button
                    type="button"
                    aria-pressed={!ledMonthly}
                    onClick={() => setLedMonthly(false)}
                    className={`rounded-xl border px-3 py-2 text-left text-sm ${
                      !ledMonthly ? 'border-[#5838D0] bg-[#F6F2FF] shadow-[0_0_0_1px_#5838D0]' : 'border-[#D9CCF3]'
                    }`}
                  >
                    <span className="block text-xs font-semibold tracking-wide text-[#5838D0] uppercase">Pay once</span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={ledMonthly}
                    onClick={() => setLedMonthly(true)}
                    className={`rounded-xl border px-3 py-2 text-left text-sm ${
                      ledMonthly ? 'border-[#5838D0] bg-[#F6F2FF] shadow-[0_0_0_1px_#5838D0]' : 'border-[#D9CCF3]'
                    }`}
                  >
                    <span className="block text-xs font-semibold tracking-wide text-[#5838D0] uppercase">
                      Pay monthly
                    </span>
                  </button>
                </div>
                {ledMonthly ? (
                  <div className="mt-4">
                    <p className={`${fraunces.className} text-4xl font-semibold`}>
                      <span className="mr-2 font-sans text-lg font-normal text-[#8A84A0] line-through">₹7,000</span>
                      ₹6,000
                    </p>
                    <p className="mt-1 text-sm text-[#4A4560]">a month + taxes</p>
                  </div>
                ) : (
                  <div className="mt-4">
                    <span className="inline-flex rounded-full bg-[#F19F4D] px-2.5 py-0.5 text-xs font-bold">
                      20% OFF
                    </span>
                    <p className={`${fraunces.className} mt-2 text-4xl font-semibold`}>
                      <span className="mr-2 font-sans text-lg font-normal text-[#8A84A0] line-through">₹21,000</span>
                      ₹16,800
                    </p>
                    <p className="mt-1 text-sm text-[#4A4560]">+ taxes · 12 weeks</p>
                    <p className="mt-2 inline-flex rounded-lg bg-[#F0E8F8] px-2.5 py-1 text-sm font-semibold text-[#5838D0]">
                      ₹5,600 a month
                    </p>
                    <p className="mt-2 text-sm font-semibold text-[#2E7D4F]">You save ₹4,200</p>
                  </div>
                )}
                <Link
                  href={takeControlLedEnrollPath(ledMonthly)}
                  className="mt-4 inline-flex min-h-12 w-full scroll-mb-28 items-center justify-center rounded-full bg-[#5838D0] text-sm font-semibold text-white"
                >
                  Join The January Batch
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="bg-white px-4 py-14">
        <div className="mx-auto max-w-3xl">
          <h2 className={`${fraunces.className} text-3xl font-semibold`}>Questions</h2>
          <div className="mt-6 divide-y divide-slate-200 rounded-2xl border border-slate-200">
            {TAKE_CONTROL_LANDING_FAQS.map((item) => {
              const open = openFaq === item.question;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left text-sm font-semibold"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : item.question)}
                  >
                    {item.question}
                    <span aria-hidden>{open ? '−' : '+'}</span>
                  </button>
                  {open ? <p className="px-4 pb-4 text-sm leading-relaxed text-[#4A4560]">{item.answer}</p> : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white px-4 py-3 shadow-[0_-6px_24px_rgba(28,22,48,0.12)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <p className="text-sm">
            Join the January batch · <span className="font-semibold text-[#E0862F]">Special pricing</span>
          </p>
          <a
            href="#register-now"
            className="inline-flex min-h-11 items-center rounded-full bg-[#5838D0] px-5 text-sm font-semibold text-white"
          >
            Register now
          </a>
        </div>
      </div>
    </div>
  );
}
