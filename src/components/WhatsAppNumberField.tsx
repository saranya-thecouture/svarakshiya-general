import { MessageCircle } from 'lucide-react';
import { COUNTRY_CODES } from '../data/blouseMasterclass';
import { resolveCountry } from '../lib/whatsapp';

interface WhatsAppNumberFieldProps {
  /** Prefixes every id, so two of these can sit on one page. */
  idPrefix: string;
  countryCode: string;
  onCountryCodeChange: (countryCode: string) => void;
  digits: string;
  onDigitsChange: (digits: string) => void;
  error?: string;
}

/**
 * The country picker and number box, shared by the paid registration form and
 * the interest form.
 *
 * The typing cap is the point of sharing it. Both forms checked the country's
 * own digit count on submit, but the paid form capped typing at a flat 15,
 * so an Indian number could be typed five digits past the length it would
 * then be rejected for. Capping at the selected country's maxDigits means the
 * box cannot hold a number the validator would refuse on length.
 */
export function WhatsAppNumberField({
  idPrefix,
  countryCode,
  onCountryCodeChange,
  digits,
  onDigitsChange,
  error,
}: WhatsAppNumberFieldProps) {
  const selectedCountry = resolveCountry(countryCode);
  const waId = `${idPrefix}-whatsapp`;
  const waHintId = `${idPrefix}-wa-hint`;
  const waErrorId = `${idPrefix}-wa-error`;

  return (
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
            const nextCode = e.target.value;
            onCountryCodeChange(nextCode);
            // Without this, picking a country with a shorter number leaves the
            // box holding digits it will then be rejected for: typing is capped,
            // but switching country is not.
            const nextMax = resolveCountry(nextCode).maxDigits;
            if (digits.length > nextMax) {
              onDigitsChange(digits.slice(0, nextMax));
            }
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
          value={digits}
          onChange={(e) =>
            onDigitsChange(e.target.value.replace(/\D/g, '').slice(0, selectedCountry.maxDigits))
          }
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${waHintId} ${waErrorId}` : waHintId}
          placeholder={countryCode === '+91' ? '10-digit mobile number' : 'WhatsApp number'}
          className={`min-h-[46px] min-w-0 flex-1 rounded-xl border bg-white px-3.5 py-2.5 font-body text-sm text-ink placeholder:text-ink-muted/65 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-burgundy ${
            error ? 'border-burgundy' : 'border-gold/65 hover:border-burgundy/60'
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
      {error && (
        <p id={waErrorId} role="alert" className="mt-1 font-body text-xs text-burgundy">
          {error}
        </p>
      )}
    </div>
  );
}
