import { COUNTRY_CODES, type CountryCodeOption } from '../data/blouseMasterclass';

/** The country the given dial code belongs to, falling back to the first entry. */
export function resolveCountry(countryCode: string): CountryCodeOption {
  return COUNTRY_CODES.find((c) => c.code === countryCode) ?? COUNTRY_CODES[0];
}

/**
 * One rule for every form that asks for a WhatsApp number, so a number the
 * paid registration form accepts is a number the interest form accepts.
 * Returns undefined when the number is good.
 */
export function validateWhatsappDigits(
  whatsappDigits: string,
  country: CountryCodeOption,
): string | undefined {
  const digitsOnly = whatsappDigits.replace(/\D/g, '');

  if (!digitsOnly) {
    return 'Please enter your WhatsApp number.';
  }
  if (digitsOnly.length < country.minDigits || digitsOnly.length > country.maxDigits) {
    const lengthHint =
      country.minDigits === country.maxDigits
        ? `${country.minDigits} digits`
        : `${country.minDigits}–${country.maxDigits} digits`;
    return `Please enter a valid ${lengthHint} WhatsApp number for ${country.label}.`;
  }
  if (country.code === '+91' && !/^[6-9]/.test(digitsOnly)) {
    return 'Indian mobile numbers must start with 6, 7, 8, or 9.';
  }
  return undefined;
}
