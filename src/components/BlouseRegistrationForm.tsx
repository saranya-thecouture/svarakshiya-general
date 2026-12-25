import { useState } from 'react';
import { ArrowRight, CheckCircle2, Mail, MessageCircle } from 'lucide-react';
import { COUNTRY_CODES, BLOUSE_MASTERCLASS_META } from '../data/blouseMasterclass';
import { BRAND } from '../config/platform';

export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface BlouseRegistrationPayload {
  fullName: string;
  email: string;
  countryCode: string;
  whatsappDigits: string;
  whatsappE164: string;
  skillLevel: SkillLevel;
  program: '2-day-blouse-masterclass';
  amountInr: 1999;
}

interface BlouseRegistrationFormProps {
  onNavigate: (path: string, sectionId?: string) => void;
  nameInputRef?: React.RefObject<HTMLInputElement | null>;
}

const SKILL_LEVELS: readonly SkillLevel[] = ['Beginner', 'Intermediate', 'Advanced'];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface FormErrors {
  fullName?: string;
  email?: string;
  whatsapp?: string;
  skillLevel?: string;
}

export function BlouseRegistrationForm({ onNavigate, nameInputRef }: BlouseRegistrationFormProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [whatsappDigits, setWhatsappDigits] = useState('');
  const [skillLevel, setSkillLevel] = useState<SkillLevel | ''>('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedPayload, setSubmittedPayload] = useState<BlouseRegistrationPayload | null>(null);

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

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0 || !skillLevel) {
      return;
    }

    const digitsOnly = whatsappDigits.replace(/\D/g, '');
    const payload: BlouseRegistrationPayload = {
      fullName: fullName.trim(),
      email: email.trim(),
      countryCode,
      whatsappDigits: digitsOnly,
      whatsappE164: `${countryCode}${digitsOnly}`,
      skillLevel,
      program: '2-day-blouse-masterclass',
      amountInr: 1999,
    };

    // TODO: Wire Razorpay order creation & checkout modal here when backend/payment keys are ready.
    setSubmittedPayload(payload);
  };

  if (submittedPayload) {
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
          Registration Details Saved
        </h3>
        <p className="mt-2 font-body text-sm leading-relaxed text-ink">
          Thank you, <strong className="font-semibold">{submittedPayload.fullName}</strong>. Your
          details for the <strong>{BLOUSE_MASTERCLASS_META.title}</strong> are validated and ready
          for online payment.
        </p>

        <dl className="mt-4 space-y-2 rounded-xl border border-gold/45 bg-white p-4 font-body text-xs">
          <div className="flex flex-wrap justify-between gap-2">
            <dt className="font-semibold text-ink-muted">Email ID</dt>
            <dd className="font-medium text-burgundy break-all">{submittedPayload.email}</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <dt className="font-semibold text-ink-muted">WhatsApp</dt>
            <dd className="font-medium text-burgundy">
              {submittedPayload.countryCode} {submittedPayload.whatsappDigits}
            </dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <dt className="font-semibold text-ink-muted">Skill Level</dt>
            <dd className="font-medium text-burgundy">{submittedPayload.skillLevel}</dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2 border-t border-gold/30 pt-2">
            <dt className="font-semibold text-ink-muted">Course Fee</dt>
            <dd className="font-noto font-bold text-burgundy">
              {BLOUSE_MASTERCLASS_META.actualPrice}
            </dd>
          </div>
        </dl>

        <p className="mt-4 font-body text-xs leading-relaxed text-ink-muted">
          Secure Razorpay checkout will be activated here shortly. No payment has been charged yet.
          For immediate assistance, write to{' '}
          <a
            href={`mailto:${BRAND.supportEmail}`}
            className="font-semibold text-burgundy underline decoration-gold/80 underline-offset-2"
          >
            {BRAND.supportEmail}
          </a>
          .
        </p>

        <button
          type="button"
          onClick={() => setSubmittedPayload(null)}
          className="mt-5 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-full border border-burgundy bg-white px-5 py-2.5 font-heading text-sm font-semibold text-burgundy transition-colors hover:bg-cream-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy"
        >
          Edit registration details
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Full Name */}
      <div>
        <label
          htmlFor="blouse-full-name"
          className="block font-heading text-xs font-bold tracking-[0.04em] text-burgundy uppercase"
        >
          Full Name <span aria-hidden="true">*</span>
        </label>
        <input
          ref={nameInputRef}
          id="blouse-full-name"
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
          aria-describedby={errors.fullName ? 'blouse-name-error' : undefined}
          placeholder="Enter your full name"
          className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-white px-3.5 py-2.5 font-body text-sm text-ink placeholder:text-ink-muted/65 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-burgundy ${
            errors.fullName ? 'border-burgundy' : 'border-gold/65 hover:border-burgundy/60'
          }`}
        />
        {errors.fullName && (
          <p id="blouse-name-error" role="alert" className="mt-1 font-body text-xs text-burgundy">
            {errors.fullName}
          </p>
        )}
      </div>

      {/* Email ID */}
      <div>
        <label
          htmlFor="blouse-email"
          className="block font-heading text-xs font-bold tracking-[0.04em] text-burgundy uppercase"
        >
          Email ID <span aria-hidden="true">*</span>
        </label>
        <input
          id="blouse-email"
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
          aria-describedby={
            errors.email ? 'blouse-email-hint blouse-email-error' : 'blouse-email-hint'
          }
          placeholder="you@example.com"
          className={`mt-1.5 min-h-[46px] w-full rounded-xl border bg-white px-3.5 py-2.5 font-body text-sm text-ink placeholder:text-ink-muted/65 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-burgundy ${
            errors.email ? 'border-burgundy' : 'border-gold/65 hover:border-burgundy/60'
          }`}
        />
        <p
          id="blouse-email-hint"
          className="mt-1.5 flex items-center gap-1.5 font-body text-[11.5px] text-ink-muted"
        >
          <Mail className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
          You will receive important updates to this Email ID
        </p>
        {errors.email && (
          <p id="blouse-email-error" role="alert" className="mt-1 font-body text-xs text-burgundy">
            {errors.email}
          </p>
        )}
      </div>

      {/* WhatsApp Number with Country Code (default +91) */}
      <div>
        <label
          htmlFor="blouse-whatsapp"
          className="block font-heading text-xs font-bold tracking-[0.04em] text-burgundy uppercase"
        >
          WhatsApp Number <span aria-hidden="true">*</span>
        </label>
        <div className="mt-1.5 flex flex-col gap-2 sm:flex-row">
          <select
            id="blouse-country-code"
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
            id="blouse-whatsapp"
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
            aria-describedby={errors.whatsapp ? 'blouse-wa-hint blouse-wa-error' : 'blouse-wa-hint'}
            placeholder={countryCode === '+91' ? '10-digit mobile number' : 'WhatsApp number'}
            className={`min-h-[46px] min-w-0 flex-1 rounded-xl border bg-white px-3.5 py-2.5 font-body text-sm text-ink placeholder:text-ink-muted/65 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-burgundy ${
              errors.whatsapp ? 'border-burgundy' : 'border-gold/65 hover:border-burgundy/60'
            }`}
          />
        </div>
        <p
          id="blouse-wa-hint"
          className="mt-1.5 flex items-center gap-1.5 font-body text-[11.5px] text-ink-muted"
        >
          <MessageCircle className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />
          You will receive important updates via WhatsApp to this number
        </p>
        {errors.whatsapp && (
          <p id="blouse-wa-error" role="alert" className="mt-1 font-body text-xs text-burgundy">
            {errors.whatsapp}
          </p>
        )}
      </div>

      {/* Skill Level */}
      <fieldset
        aria-invalid={Boolean(errors.skillLevel)}
        aria-describedby={errors.skillLevel ? 'blouse-skill-error' : undefined}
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
          <p id="blouse-skill-error" role="alert" className="mt-1 font-body text-xs text-burgundy">
            {errors.skillLevel}
          </p>
        )}
      </fieldset>

      <div className="pt-2">
        <button
          type="submit"
          className="group inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-burgundy px-6 py-3 font-heading text-sm font-bold text-cream shadow-md transition-all hover:-translate-y-0.5 hover:bg-burgundy-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-burgundy"
        >
          <span>
            Proceed to Register —{' '}
            <span className="font-noto">{BLOUSE_MASTERCLASS_META.actualPrice}</span>
          </span>
          <ArrowRight
            className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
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
