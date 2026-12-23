import { useEffect, useRef, useState } from 'react';
import { PLANS, PRICING_COPY, type PlanIntent } from '@/content/site';
import { ContactForm } from './ContactForm';

/**
 * Plans section — background photo, two plan cards and the access form.
 * Plan buttons preselect the matching request type, glide to the form and
 * focus the email field on fine-pointer devices.
 */
export function PricingSection() {
  const [intent, setIntent] = useState<PlanIntent>('free');
  const emailRef = useRef<HTMLInputElement>(null);
  const focusTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (focusTimer.current !== null) window.clearTimeout(focusTimer.current);
    },
    [],
  );

  const handlePlanClick = (nextIntent: PlanIntent) => {
    setIntent(nextIntent);
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
    document
      .getElementById('contact')
      ?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });

    // On touch devices, focusing would pop the keyboard and cover the form; only
    // move focus on fine-pointer devices once the smooth scroll has settled.
    const finePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)')?.matches ?? false;
    if (focusTimer.current !== null) window.clearTimeout(focusTimer.current);
    if (finePointer) {
      focusTimer.current = window.setTimeout(() => emailRef.current?.focus(), 350);
    }
  };

  return (
    <section className="sec sec--pricing" id="pricing" aria-labelledby="pricing-heading">
      <img
        className="sec-bg"
        src={PRICING_COPY.backgroundImage}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        loading="lazy"
        decoding="async"
        onError={(event) => {
          event.currentTarget.style.display = 'none';
        }}
      />
      <div className="sec-scrim" aria-hidden="true" />

      <div className="wrap">
        <p className="kicker">{PRICING_COPY.kicker}</p>
        <h2 className="sec-title" id="pricing-heading">
          {PRICING_COPY.title}
        </h2>
        <p className="sec-sub">{PRICING_COPY.subtitle}</p>

        <div className="plan-grid">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={plan.featured ? 'plan-card plan-card--solid' : 'plan-card'}
              id={plan.id}
            >
              <div className="plan-name">{plan.name}</div>
              <div className="plan-price">
                <span className="plan-amount">{plan.amount}</span>
                <span className="plan-period">{plan.period}</span>
              </div>
              <p className="plan-desc">{plan.description}</p>

              <ul className="plan-list">
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M3.5 8.5 6.5 11.5 12.5 4.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className={`btn ${plan.variant} plan-btn`}
                data-intent={plan.intent}
                onClick={() => handlePlanClick(plan.intent)}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <div className="contact-box" id="contact">
          <div className="contact-copy">
            <h3>{PRICING_COPY.contact.title}</h3>
            <p>{PRICING_COPY.contact.description}</p>
          </div>

          <ContactForm intent={intent} onIntentChange={setIntent} emailRef={emailRef} />
        </div>
      </div>
    </section>
  );
}
