// Accounts log in with a Tunisian mobile number and a password, using
// Supabase Auth's native `phone` identifier (not email). A handful of demo
// accounts predate this and still log in with a real email address.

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

// E.164, for Supabase Auth's `phone` field: "+21622123456".
export const phoneE164 = (digits: string) => `+216${digits}`;
