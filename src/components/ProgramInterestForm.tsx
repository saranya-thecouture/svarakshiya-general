import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BellRing,
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { COUNTRY_CODES } from '../data/blouseMasterclass';
import { API_BASE_URL, BRAND } from '../config/platform';
import type { MasterclassProgramSlug, SkillLevel } from './ProgramRegistrationForm';

interface ProgramInterestFormProps {
  program: MasterclassProgramSlug;
  programTitle: string;
  idPrefix?: string;
  source?: string;
  onNavigate: (path: string, sectionId?: string) => void;
  nameInputRef?: React.RefObject<HTMLInputElement | null>;
}

interface SubmittedInterest {
  fullName: string;
  email: string;
  whatsapp: string;
  programTitle: string;
}

const SKILL_LEVELS: readonly SkillLevel[] = ['Beginner', 'Intermediate', 'Advanced'];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface FormErrors {
  fullName?: string;
  email?: string;
  whatsapp?: string;
}

/**
 * Interest in a future session, not a seat in a scheduled one.
 *
 * Same fields and the same markup as ProgramRegistrationForm so the two read
 * as one system, minus everything to do with payment. Skill level is kept but
 * optional: it costs the visitor nothing to skip and tells us who is asking.
 */
export function ProgramInterestForm({
  program,
  programTitle,
  idPrefix = 'interest',
  source,
  onNavigate,
  nameInputRef,
}: ProgramInterestFormProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [whatsappDigits, setWhatsappDigits] = useState('');
  const [skillLevel, setSkillLevel] = useState<SkillLevel | ''>('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedInterest | null>(null);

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
    return nextErrors;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const digitsOnly = whatsappDigits.replace(/\D/g, '');
    const whatsappE164 = `${countryCode}${digitsOnly}`;
    setSubmitting(true);

    try {
      const res = await fetch(`${API_BASE_URL}/api/v1/public/workshops/interest`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          program,
          fullName: fullName.trim(),
          email: email.trim(),
          whatsapp: whatsappE164,
          ...(skillLevel ? { skillLevel } : {}),
          ...(source ? { source } : {}),
        }),
      });

      if (!res.ok) {
        const payload = (await res.json().catch(() => null)) as {
          error?: { message?: string };
        } | null;
        throw new Error(
          payload?.error?.message ?? 'We could not save your details. Please try again.',
        );
      }

      setSubmitted({
        fullName: fullName.trim(),
        email: email.trim(),
        whatsapp: whatsappE164,
        programTitle,
      });
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : 'Something went wrong. Please try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="stage-fade flex h-full flex-col justify-center rounded-2xl border border-gold/60 bg-cream p-6 text-ink sm:p-7"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-burgundy text-gold">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-4 font-heading text-xl font-bold text-burgundy">
          Thank you — you are on the list!
        </h3>
        <p className="mt-2 font-body text-sm leading-relaxed text-ink">
          Thank you, <strong className="font-semibold">{submitted.fullName}</strong>. We have noted
          your interest in <strong>{submitted.programTitle}</strong>.
        </p>

        <dl className="mt-4 space-y-2 rounded-xl border border-gold/45 bg-white p-4 font-body text-xs">
          <div className="flex flex-wrap justify-between gap-2">
            <dt className="font-semibold text-ink-muted">Email ID</dt>
            <dd className="font-medium break-all text-burgundy">{submitted.email}</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <dt className="font-semibold text-ink-muted">WhatsApp</dt>
            <dd className="font-medium text-burgundy">{submitted.whatsapp}</dd>
          </div>
        </dl>

        <p className="mt-4 font-body text-xs leading-relaxed text-ink-muted">
          As soon as this masterclass is scheduled, we will send you the dates and booking details
          on this Email ID and WhatsApp number. Nothing has been charged. Questions in the meantime?
          Write to{' '}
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

  return (
    <form onSubmit={(e) => void handleSubmit(e)} noValidate className="space-y-4">
      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-burgundy/40 bg-burgundy/8 p-3 font-body text-xs text-burgundy"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{submitError}</span>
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
          We will send the masterclass dates to this Email ID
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
              const digitsOnly = e.target.value
                .replace(/\D/g, '')
                .slice(0, selectedCountry.maxDigits);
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
          We will send the session invite via WhatsApp to this number
        </p>
        {errors.whatsapp && (
          <p id={waErrorId} role="alert" className="mt-1 font-body text-xs text-burgundy">
            {errors.whatsapp}
          </p>
        )}
      </div>

      <fieldset>
        <legend className="block font-heading text-xs font-bold tracking-[0.04em] text-burgundy uppercase">
          Skill Level <span className="font-body text-[11px] normal-case">(optional)</span>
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
                  onChange={() => setSkillLevel(level)}
                  className="sr-only"
                />
                {level}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="group inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-burgundy px-6 py-3 font-heading text-sm font-bold text-cream shadow-md transition-all hover:-translate-y-0.5 hover:bg-burgundy-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Saving your details...</span>
            </>
          ) : (
            <>
              <BellRing className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Notify Me About This Masterclass</span>
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </>
          )}
        </button>

        <p className="mt-2.5 text-center font-body text-[11px] leading-relaxed text-ink-muted">
          No payment is taken here. By sharing your details, you agree to our{' '}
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
            href="/privacy-policy"
            onClick={(event) => {
              event.preventDefault();
              onNavigate('/privacy-policy');
            }}
            className="font-semibold text-burgundy underline decoration-gold/75 underline-offset-2 hover:text-burgundy-hover"
          >
            Privacy Policy
          </a>
          .
        </p>
      </div>
    </form>
  );
}
