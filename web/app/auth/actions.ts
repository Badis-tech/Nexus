"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { createSupabaseServer } from "@/lib/supabase-server";
import { requireViewer, withMessage } from "@/lib/auth";
import { getCategories } from "@/lib/categories";
import { getI18n, isLocale, LOCALE_COOKIE } from "@/lib/i18n";
import { isTheme, THEME_COOKIE } from "@/lib/theme";
import { formatPhone, normalizePhone, phoneE164 } from "@/lib/phone";

const str = (fd: FormData, key: string) => String(fd.get(key) ?? "").trim();

// Remembers the chosen language for a year and returns to the same page.
export async function setLocale(formData: FormData) {
  const locale = str(formData, "locale");
  if (isLocale(locale)) {
    (await cookies()).set(LOCALE_COOKIE, locale, PREF_COOKIE);
  }
  // A message left in the address was written in the previous language.
  await goBack(true);
}

// Remembers light or dark for a year and returns to the same page.
export async function setTheme(formData: FormData) {
  const theme = str(formData, "theme");
  if (isTheme(theme)) {
    (await cookies()).set(THEME_COOKIE, theme, PREF_COOKIE);
  }
  await goBack(false);
}

const PREF_COOKIE = { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" } as const;

// Returns to the page the form was sent from, or home.
async function goBack(dropMessages: boolean) {
  const h = await headers();
  let back = "/";
  try {
    const from = new URL(h.get("referer") ?? "");
    if (from.host === h.get("host")) {
      if (dropMessages) {
        from.searchParams.delete("error");
        from.searchParams.delete("notice");
      }
      back = from.pathname + from.search;
    }
  } catch {
    // No usable referer: go home.
  }
  redirect(back);
}

export async function signUp(formData: FormData) {
  const { t } = await getI18n();
  const role = str(formData, "role");
  const fullName = str(formData, "full_name");
  const phone = normalizePhone(str(formData, "phone"));
  const password = String(formData.get("password") ?? "");
  const categories = await getCategories();
  // Employers do not pick a trade; workers and volunteers pick at least one.
  const skills =
    role === "employer" ? [] : formData.getAll("skills").map(String).filter((s) => categories.includes(s));

  if (!["worker", "employer", "volunteer"].includes(role)) {
    redirect(withMessage("/signup", "error", t.msg.chooseRole));
  }
  if (!fullName) redirect(withMessage("/signup", "error", t.msg.enterName));
  if (role !== "employer" && skills.length === 0) redirect(withMessage("/signup", "error", t.msg.chooseTrade));
  if (!phone) redirect(withMessage("/signup", "error", t.msg.phoneInvalid));
  if (password.length < 8) redirect(withMessage("/signup", "error", t.msg.password8));

  const supabase = await createSupabaseServer();
  const { data, error } = await supabase.auth.signUp({
    phone: phoneE164(phone),
    password,
    // The database trigger turns this into the profile and the private phone.
    options: { data: { role, full_name: fullName, phone: formatPhone(phone), skills } },
  });
  if (error?.code === "user_already_exists") redirect(withMessage("/signup", "error", t.msg.phoneTaken));
  if (error) {
    // Not shown to the person (it is a setup problem, not theirs), but kept in
    // the server log.
    console.error("signUp failed:", error.code, error.message);
    redirect(withMessage("/signup", "error", t.msg.generic));
  }
  // For a phone that is already confirmed on another account, Supabase does
  // not error: it returns a decoy user with no identities, so a stranger
  // can't tell who already has an account. Catch that case here instead.
  if (data.user?.identities?.length === 0) redirect(withMessage("/signup", "error", t.msg.phoneTaken));
  // No session back means phone confirmation is on: an SMS code was just
  // sent, and the account only gets a session once it is verified.
  if (!data.session) redirect(`/verify-phone?phone=${encodeURIComponent(phoneE164(phone))}`);
  redirect("/dashboard");
}

export async function verifyPhone(formData: FormData) {
  const { t } = await getI18n();
  const phone = str(formData, "phone");
  const code = str(formData, "code");
  const supabase = await createSupabaseServer();
  const { error } = await supabase.auth.verifyOtp({ phone, token: code, type: "sms" });
  if (error) redirect(withMessage(`/verify-phone?phone=${encodeURIComponent(phone)}`, "error", t.msg.codeWrong));
  redirect("/dashboard");
}

export async function resendCode(formData: FormData) {
  const { t } = await getI18n();
  const phone = str(formData, "phone");
  const supabase = await createSupabaseServer();
  const { error } = await supabase.auth.resend({ type: "sms", phone });
  const back = `/verify-phone?phone=${encodeURIComponent(phone)}`;
  redirect(error ? withMessage(back, "error", t.msg.generic) : withMessage(back, "notice", t.msg.codeSent));
}

export async function signIn(formData: FormData) {
  const { t } = await getI18n();
  const login = str(formData, "phone");
  const password = String(formData.get("password") ?? "");
  const supabase = await createSupabaseServer();
  // Accounts made before phone login still sign in with their email address.
  let error;
  if (login.includes("@")) {
    ({ error } = await supabase.auth.signInWithPassword({ email: login, password }));
  } else {
    const phone = normalizePhone(login);
    if (!phone) redirect(withMessage("/login", "error", t.msg.wrongLogin));
    ({ error } = await supabase.auth.signInWithPassword({ phone: phoneE164(phone), password }));
  }
  if (error) redirect(withMessage("/login", "error", t.msg.wrongLogin));
  redirect("/dashboard");
}

// First-time setup for a Google/Facebook sign-in: the OAuth provider gives a
// name and email, but not a role or a Tunisian phone number. The account
// type is fixed after this, same as at signup.
export async function completeOnboarding(formData: FormData) {
  const { supabase, userId } = await requireViewer();
  const { t } = await getI18n();
  const role = str(formData, "role");
  const fullName = str(formData, "full_name");
  const phone = normalizePhone(str(formData, "phone"));
  const categories = await getCategories();
  const skills =
    role === "employer" ? [] : formData.getAll("skills").map(String).filter((s) => categories.includes(s));

  if (!["worker", "employer", "volunteer"].includes(role)) {
    redirect(withMessage("/onboarding", "error", t.msg.chooseRole));
  }
  if (!fullName) redirect(withMessage("/onboarding", "error", t.msg.enterName));
  if (role !== "employer" && skills.length === 0) redirect(withMessage("/onboarding", "error", t.msg.chooseTrade));
  if (!phone) redirect(withMessage("/onboarding", "error", t.msg.phoneInvalid));

  const { error: profileError } = await supabase
    .from("profiles")
    .update({ role, full_name: fullName, skills })
    .eq("id", userId);
  if (profileError) redirect(withMessage("/onboarding", "error", t.msg.generic));
  const { error: contactError } = await supabase
    .from("private_contacts")
    .update({ phone: formatPhone(phone) })
    .eq("user_id", userId);
  if (contactError) redirect(withMessage("/onboarding", "error", t.msg.generic));
  redirect("/dashboard");
}

export async function signOut() {
  const supabase = await createSupabaseServer();
  await supabase.auth.signOut();
  redirect("/");
}
