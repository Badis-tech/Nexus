// Accounts log in with a Tunisian mobile number and a password. Supabase Auth
// still needs an email-shaped login name, so the number is turned into one on
// a reserved domain (RFC 2606: `.invalid` can never receive mail). No email is
// ever sent to it; "Confirm email" must stay off in Supabase Auth settings.
const LOGIN_DOMAIN = "phone.nexus.invalid";

// "+216 22 123 456", "0021622123456", "22-123-456" -> "22123456". Tunisian
// numbers are 8 digits and never start with 0 or 1. Anything else is null.
export function normalizePhone(input: string): string | null {
  let digits = input.replace(/\D/g, "");
  if (digits.length === 13 && digits.startsWith("00216")) digits = digits.slice(5);
  else if (digits.length === 11 && digits.startsWith("216")) digits = digits.slice(3);
  return /^[2-9]\d{7}$/.test(digits) ? digits : null;
}

// How the number is stored in private_contacts and shown: "+216 22 123 456".
export const formatPhone = (digits: string) =>
  `+216 ${digits.slice(0, 2)} ${digits.slice(2, 5)} ${digits.slice(5)}`;

export const loginEmail = (digits: string) => `${digits}@${LOGIN_DOMAIN}`;

// The phone number behind a login name, or null for an older email account.
export function phoneFromLogin(email: string | null): string | null {
  const m = email?.match(/^(\d{8})@phone\.nexus\.invalid$/);
  return m ? m[1] : null;
}
