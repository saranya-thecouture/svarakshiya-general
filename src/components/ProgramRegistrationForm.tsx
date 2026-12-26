import { useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, Mail, MessageCircle } from 'lucide-react';
import { COUNTRY_CODES } from '../data/blouseMasterclass';
import { API_BASE_URL, BRAND } from '../config/platform';
import { useWorkshopPrice } from '../hooks/useWorkshopPrice';

export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced';
export type MasterclassProgramSlug = '2-day-blouse-masterclass' | '3-hour-kurti-masterclass';

interface ProgramRegistrationFormProps {
  program: MasterclassProgramSlug;
  programTitle: string;
  amountInr: number;
  priceDisplay: string;
  idPrefix?: string;
  onNavigate: (path: string, sectionId?: string) => void;
  nameInputRef?: React.RefObject<HTMLInputElement | null>;
}

interface ConfirmedEnrollment {
  fullName: string;
  email: string;
  whatsapp: string;
  passId: string;
  programTitle: string;
  whatsappGroupUrl: string | null;
}

interface RazorpayHandlerResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill: { name: string; email: string; contact: string };
  theme: { color: string };
  handler: (response: RazorpayHandlerResponse) => void;
  modal?: { ondismiss?: () => void };
}

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => {
      open: () => void;
      on: (event: string, cb: (res: { error?: { description?: string } }) => void) => void;
    };
  }
}

const SKILL_LEVELS: readonly SkillLevel[] = ['Beginner', 'Intermediate', 'Advanced'];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface FormErrors {
  fullName?: string;
  email?: string;
  whatsapp?: string;
  skillLevel?: string;
}

function loadRazorpayScript(): Promise<boolean> {
  if (typeof window !== 'undefined' && window.Razorpay) {
    return Promise.resolve(true);
  }
  return new Promise((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]',
    );
    if (existing) {
      existing.addEventListener('load', () => resolve(true), { once: true });
      existing.addEventListener('error', () => resolve(false), { once: true });
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function ProgramRegistrationForm({
  program,
  programTitle,
  amountInr,
  priceDisplay,
  idPrefix = 'reg',
  onNavigate,
  nameInputRef,
}: ProgramRegistrationFormProps) {
  const { priceDisplay: livePriceDisplay } = useWorkshopPrice(program, amountInr, priceDisplay);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [whatsappDigits, setWhatsappDigits] = useState('');
  const [skillLevel, setSkillLevel] = useState<SkillLevel | ''>('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<ConfirmedEnrollment | null>(null);

  const selectedCountry = COUNTRY_CODES.find((c) => c.code === countryCode) ?? COUNTRY_CODES[0];

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const digitsOnly = whatsappDigits.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid Email ID.';
    }
    if (!digitsOnly) {
      nextErrors.whatsapp = 'Please enter your WhatsApp number.';
    } else if (
      digitsOnly.length < selectedCountry.minDigits ||
      digitsOnly.length > selectedCountry.maxDigits
    ) {
      const lengthHint =
        selectedCountry.minDigits === selectedCountry.maxDigits
          ? `${selectedCountry.minDigits} digits`
          : `${selectedCountry.minDigits}–${selectedCountry.maxDigits} digits`;
      nextErrors.whatsapp = `Please enter a valid ${lengthHint} WhatsApp number for ${selectedCountry.label}.`;
    } else if (countryCode === '+91' && !/^[6-9]/.test(digitsOnly)) {
      nextErrors.whatsapp = 'Indian mobile numbers must start with 6, 7, 8, or 9.';
    }
    if (!skillLevel) {
      nextErrors.skillLevel = 'Please select your current skill level.';
    }
    return nextErrors;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPaymentError(null);
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0 || !skillLevel) {
      return;
    }

    const digitsOnly = whatsappDigits.replace(/\D/g, '');
    const whatsappE164 = `${countryCode}${digitsOnly}`;
    setSubmitting(true);

    try {
      const loaded = await loadRazorpayScript();
      if (!loaded || !window.Razorpay) {
        throw new Error(
          'Razorpay checkout could not load. Please disable ad-blockers and try again.',
        );
      }

      const orderRes = await fetch(`${API_BASE_URL}/api/v1/public/workshops/create-order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          program,
          fullName: fullName.trim(),
          email: email.trim(),
          whatsapp: whatsappE164,
          skillLevel,
        }),
      });

      const orderData = (await orderRes.json()) as {
        registrationId?: string;
        orderId?: string;
        amountInPaise?: number;
        currency?: string;
        keyId?: string;
        programTitle?: string;
        error?: { message?: string };
      };

      if (!orderRes.ok || !orderData.orderId || !orderData.keyId || !orderData.registrationId) {
        throw new Error(
          orderData.error?.message || 'Unable to initialize Razorpay order. Please try again.',
        );
      }

      const registrationId = orderData.registrationId;

      const rzp = new window.Razorpay({
        key: orderData.keyId,
        amount: orderData.amountInPaise ?? 0,
        currency: orderData.currency ?? 'INR',
        name: BRAND.name,
        description: orderData.programTitle ?? programTitle,
        order_id: orderData.orderId,
        prefill: {
          name: fullName.trim(),
          email: email.trim(),
          contact: whatsappE164,
        },
        theme: { color: '#4D112A' },
        handler: async (response) => {
          try {
            const verifyRes = await fetch(`${API_BASE_URL}/api/v1/public/workshops/verify`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                registrationId,
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature,
              }),
            });
            const verifyData = (await verifyRes.json()) as {
              verified?: boolean;
              passId?: string;
              programTitle?: string;
              email?: string;
              whatsapp?: string;
              whatsappGroupUrl?: string | null;
              error?: { message?: string };
            };
            if (!verifyRes.ok || !verifyData.verified || !verifyData.passId) {
              throw new Error(verifyData.error?.message || 'Payment verification failed.');
            }
            setConfirmed({
              fullName: fullName.trim(),
              email: verifyData.email ?? email.trim(),
              whatsapp: verifyData.whatsapp ?? whatsappE164,
              passId: verifyData.passId,
              programTitle: verifyData.programTitle ?? programTitle,
              whatsappGroupUrl: verifyData.whatsappGroupUrl ?? null,
            });
          } catch (err) {
            setPaymentError(
              err instanceof Error ? err.message : 'Unable to verify payment. Contact support.',
            );
          } finally {
            setSubmitting(false);
          }
        },
        modal: {
          ondismiss: () => {
            setSubmitting(false);
            setPaymentError('Payment was cancelled. Click below to retry.');
            void fetch(`${API_BASE_URL}/api/v1/public/workshops/mark-failed`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ registrationId, reason: 'Checkout dismissed by user' }),
            }).catch(() => {});
          },
        },
      });

      rzp.on('payment.failed', (res) => {
        setSubmitting(false);
        const reason = res.error?.description || 'Payment failed';
        setPaymentError(`${reason}. Please try again.`);
        void fetch(`${API_BASE_URL}/api/v1/public/workshops/mark-failed`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ registrationId, reason }),
        }).catch(() => {});
      });

      rzp.open();
    } catch (err) {
      setSubmitting(false);
      setPaymentError(err instanceof Error ? err.message : 'Failed to start payment checkout.');
    }
  };

  if (confirmed) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="stage-fade flex h-full flex-col justify-center rounded-2xl border border-gold/60 bg-cream p-6 text-ink sm:p-7"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-burgundy text-gold">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-4 font-heading text-xl font-bold text-burgundy">Enrollment Confirmed!</h3>
        <p className="mt-2 font-body text-sm leading-relaxed text-ink">
          Thank you, <strong className="font-semibold">{confirmed.fullName}</strong>. Your seat for{' '}
          <strong>{confirmed.programTitle}</strong> is officially confirmed.
        </p>

        <dl className="mt-4 space-y-2 rounded-xl border border-gold/45 bg-white p-4 font-body text-xs">
          <div className="flex flex-wrap justify-between gap-2">
            <dt className="font-semibold text-ink-muted">Pass ID</dt>
            <dd className="font-heading font-bold text-burgundy">{confirmed.passId}</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <dt className="font-semibold text-ink-muted">Email ID</dt>
            <dd className="font-medium text-burgundy break-all">{confirmed.email}</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <dt className="font-semibold text-ink-muted">WhatsApp</dt>
            <dd className="font-medium text-burgundy">{confirmed.whatsapp}</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2 border-t border-gold/30 pt-2">
            <dt className="font-semibold text-ink-muted">Course Fee</dt>
            <dd className="font-noto font-bold text-burgundy">{livePriceDisplay}</dd>
          </div>
        </dl>

        {confirmed.whatsappGroupUrl && (
          <a
            href={confirmed.whatsappGroupUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-emerald-700 px-5 py-2.5 font-heading text-sm font-bold text-white shadow-sm transition-colors hover:bg-emerald-800"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Join Official Student WhatsApp Community
          </a>
        )}

        <p className="mt-4 font-body text-xs leading-relaxed text-ink-muted">
          We have sent your confirmation and session details to{' '}
          <strong className="text-ink">{confirmed.email}</strong>. Need help? Contact{' '}
          <a
            href={`mailto:${BRAND.supportEmail}`}
            className="font-semibold text-burgundy underline decoration-gold/80 underline-offset-2"
          >
            {BRAND.supportEmail}
          </a>
          .
        </p>
      </div>
    );
  }

  const nameId = `${idPrefix}-full-name`;
  const nameErrorId = `${idPrefix}-name-error`;
  const emailId = `${idPrefix}-email`;
  const emailHintId = `${idPrefix}-email-hint`;
  const emailErrorId = `${idPrefix}-email-error`;
  const waId = `${idPrefix}-whatsapp`;
  const waHintId = `${idPrefix}-wa-hint`;
  const waErrorId = `${idPrefix}-wa-error`;
  const skillErrorId = `${idPrefix}-skill-error`;

  return (
    <form onSubmit={(e) => void handleSubmit(e)} noValidate className="space-y-4">
      {paymentError && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-burgundy/40 bg-burgundy/8 p-3 font-body text-xs text-burgundy"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{paymentError}</span>
        </div>
      )}

      <div>
        <label
          htmlFor={nameId}
          className="block font-heading text-xs font-bold tracking-[0.04em] text-burgundy uppercase"
        >
          Full Name <span aria-hidden="true">*</span>
        </label>
        <input
          ref={nameInputRef}
          id={nameId}
          name="fullName"
          type="text"
          autoComplete="name"
          required
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value);
            if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
          }}
          aria-invalid={Boolean(errors.fullName)}
          aria-describedby={errors.fullName ? nameErrorId : undefined}
          placeholder="Enter your full name"
          className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-white px-3.5 py-2.5 font-body text-sm text-ink placeholder:text-ink-muted/65 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-burgundy ${
            errors.fullName ? 'border-burgundy' : 'border-gold/65 hover:border-burgundy/60'
          }`}
        />
        {errors.fullName && (
          <p id={nameErrorId} role="alert" className="mt-1 font-body text-xs text-burgundy">
            {errors.fullName}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor={emailId}
          className="block font-heading text-xs font-bold tracking-[0.04em] text-burgundy uppercase"
        >
          Email ID <span aria-hidden="true">*</span>
        </label>
        <input
          id={emailId}
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
          }}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? `${emailHintId} ${emailErrorId}` : emailHintId}
          placeholder="you@example.com"
          className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-white px-3.5 py-2.5 font-body text-sm text-ink placeholder:text-ink-muted/65 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-burgundy ${
            errors.email ? 'border-burgundy' : 'border-gold/65 hover:border-burgundy/60'
          }`}
        />
        <p
          id={emailHintId}
          className="mt-1.5 flex items-center gap-1.5 font-body text-[11.5px] text-ink-muted"
        >
          <Mail className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
          You will receive important updates to this Email ID
        </p>
        {errors.email && (
          <p id={emailErrorId} role="alert" className="mt-1 font-body text-xs text-burgundy">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor={waId}
          className="block font-heading text-xs font-bold tracking-[0.04em] text-burgundy uppercase"
        >
          WhatsApp Number <span aria-hidden="true">*</span>
        </label>
        <div className="mt-1.5 flex flex-col gap-2 sm:flex-row">
          <select
            id={`${idPrefix}-country-code`}
            name="countryCode"
            aria-label="Country code"
            value={countryCode}
            onChange={(e) => {
              setCountryCode(e.target.value);
              if (errors.whatsapp) setErrors((prev) => ({ ...prev, whatsapp: undefined }));
            }}
            className="min-h-[46px] w-full shrink-0 rounded-xl border border-gold/65 bg-white px-3 py-2.5 font-body text-sm font-medium text-ink hover:border-burgundy/60 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-burgundy sm:w-[148px]"
          >
            {COUNTRY_CODES.map((c) => (
              <option key={`${c.iso}-${c.code}`} value={c.code}>
                {c.label}
              </option>
            ))}
          </select>

          <input
            id={waId}
            name="whatsapp"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            required
            value={whatsappDigits}
            onChange={(e) => {
              const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 15);
              setWhatsappDigits(digitsOnly);
              if (errors.whatsapp) setErrors((prev) => ({ ...prev, whatsapp: undefined }));
            }}
            aria-invalid={Boolean(errors.whatsapp)}
            aria-describedby={errors.whatsapp ? `${waHintId} ${waErrorId}` : waHintId}
            placeholder={countryCode === '+91' ? '10-digit mobile number' : 'WhatsApp number'}
            className={`min-h-[46px] min-w-0 flex-1 rounded-xl border bg-white px-3.5 py-2.5 font-body text-sm text-ink placeholder:text-ink-muted/65 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-burgundy ${
              errors.whatsapp ? 'border-burgundy' : 'border-gold/65 hover:border-burgundy/60'
            }`}
          />
        </div>
        <p
          id={waHintId}
          className="mt-1.5 flex items-center gap-1.5 font-body text-[11.5px] text-ink-muted"
        >
          <MessageCircle className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
          You will receive important updates via WhatsApp to this number
        </p>
        {errors.whatsapp && (
          <p id={waErrorId} role="alert" className="mt-1 font-body text-xs text-burgundy">
            {errors.whatsapp}
          </p>
        )}
      </div>

      <fieldset
        aria-invalid={Boolean(errors.skillLevel)}
        aria-describedby={errors.skillLevel ? skillErrorId : undefined}
      >
        <legend className="block font-heading text-xs font-bold tracking-[0.04em] text-burgundy uppercase">
          Skill Level <span aria-hidden="true">*</span>
        </legend>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {SKILL_LEVELS.map((level) => {
            const selected = skillLevel === level;
            return (
              <label
                key={level}
                className={`flex min-h-[44px] cursor-pointer items-center justify-center rounded-xl border px-2 py-2 text-center font-heading text-xs font-bold transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-burgundy sm:text-[13px] ${
                  selected
                    ? 'border-burgundy bg-burgundy text-cream shadow-xs'
                    : 'border-gold/60 bg-white text-burgundy hover:border-burgundy/70 hover:bg-cream-muted/50'
                }`}
              >
                <input
                  type="radio"
                  name="skillLevel"
                  value={level}
                  checked={selected}
                  onChange={() => {
                    setSkillLevel(level);
                    if (errors.skillLevel)
                      setErrors((prev) => ({ ...prev, skillLevel: undefined }));
                  }}
                  className="sr-only"
                />
                {level}
              </label>
            );
          })}
        </div>
        {errors.skillLevel && (
          <p id={skillErrorId} role="alert" className="mt-1 font-body text-xs text-burgundy">
            {errors.skillLevel}
          </p>
        )}
      </fieldset>

      <div className="pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="group inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-burgundy px-6 py-3 font-heading text-sm font-bold text-cream shadow-md transition-all hover:-translate-y-0.5 hover:bg-burgundy-hover disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Opening Razorpay Checkout...</span>
            </>
          ) : (
            <>
              <span>
                Proceed to Pay — <span className="font-noto">{livePriceDisplay}</span>
              </span>
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </>
          )}
        </button>

        <p className="mt-2.5 text-center font-body text-[11px] leading-relaxed text-ink-muted">
          By registering, you agree to our{' '}
          <a
            href="/terms"
            onClick={(event) => {
              event.preventDefault();
              onNavigate('/terms');
            }}
            className="font-semibold text-burgundy underline decoration-gold/75 underline-offset-2 hover:text-burgundy-hover"
          >
            Terms
          </a>{' '}
          and{' '}
          <a
            href="/cancellation-refund-policy"
            onClick={(event) => {
              event.preventDefault();
              onNavigate('/cancellation-refund-policy');
            }}
            className="font-semibold text-burgundy underline decoration-gold/75 underline-offset-2 hover:text-burgundy-hover"
          >
            Cancellation &amp; Refund Policy
          </a>
          .
        </p>
      </div>
    </form>
  );
}
