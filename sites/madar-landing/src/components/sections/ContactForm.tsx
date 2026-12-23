import { useState, type FormEvent, type RefObject } from 'react';
import {
  FORM_COPY,
  FORM_INTENTS,
  FORM_MESSAGES,
  type PlanIntent,
} from '@/content/site';

interface ContactFormProps {
  intent: PlanIntent;
  onIntentChange: (intent: PlanIntent) => void;
  /** Owned by PricingSection so plan-card buttons can focus the email field after scrolling */
  emailRef: RefObject<HTMLInputElement | null>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Access form: request type (free plan / pro plan) + email.
 * Client-side only — validates the email, shows an inline status message,
 * and clears the field on success (no network request is made).
 */
export function ContactForm({ intent, onIntentChange, emailRef }: ContactFormProps) {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = email.trim();
    const valid = EMAIL_PATTERN.test(value);

    if (!valid) {
      setIsError(true);
      setMessage(FORM_MESSAGES.invalidEmail);
      emailRef.current?.focus();
      return;
    }

    setIsError(false);
    setMessage(intent === 'pro' ? FORM_MESSAGES.pro(value) : FORM_MESSAGES.free(value));
    setEmail('');
  };

  return (
    <form className="access-form" id="access-form" noValidate onSubmit={handleSubmit}>
      <label className="sr" htmlFor="access-intent">
        {FORM_COPY.intentLabel}
      </label>
      <select
        className="field field--select"
        id="access-intent"
        name="intent"
        value={intent}
        onChange={(event) => onIntentChange(event.target.value as PlanIntent)}
      >
        {FORM_INTENTS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <label className="sr" htmlFor="access-email">
        {FORM_COPY.emailLabel}
      </label>
      <input
        ref={emailRef}
        className="field field--email"
        id="access-email"
        name="email"
        type="email"
        dir="ltr"
        inputMode="email"
        placeholder={FORM_COPY.emailPlaceholder}
        autoComplete="email"
        autoCapitalize="none"
        spellCheck={false}
        required
        aria-invalid={isError || undefined}
        aria-describedby="form-msg"
        value={email}
        onChange={(event) => {
          setEmail(event.target.value);
          // Clear a previous error as soon as the visitor starts fixing the address.
          if (isError) {
            setIsError(false);
            setMessage('');
          }
        }}
      />

      <button className="btn solid" type="submit">
        {FORM_COPY.submitLabel}
      </button>

      <p
        className={isError ? 'form-msg form-msg--err' : 'form-msg'}
        id="form-msg"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {message}
      </p>
    </form>
  );
}
