import { cache } from "react";
import { cookies, headers } from "next/headers";
import { en, type Dict } from "./en";
import { fr } from "./fr";
import { ar } from "./ar";
import { findCity } from "./cities";

export const LOCALES = ["en", "fr", "ar"] as const;
export type Locale = (typeof LOCALES)[number];
export const LOCALE_COOKIE = "lang";

const DICTS: Record<Locale, Dict> = { en, fr, ar };
// ar-TN writes Western digits and the month names used in Tunisia.
const INTL: Record<Locale, string> = { en: "en-GB", fr: "fr-FR", ar: "ar-TN" };

export const isLocale = (v: unknown): v is Locale => LOCALES.includes(v as Locale);

export type TitleKey = keyof Dict["titles"];

// The two lines of a plate: Arabic above, Latin below, as on a Tunisian street
// sign. `primary` says which line is in the reader's language.
export interface PlateText {
  ar: string | null;
  latin: string | null;
  latinLang: "en" | "fr";
  primary: "ar" | "latin";
}

export const getI18n = cache(async () => {
  const fromCookie = (await cookies()).get(LOCALE_COOKIE)?.value;
  let locale: Locale = "en";
  if (isLocale(fromCookie)) {
    locale = fromCookie;
  } else {
    // First visit: follow the browser's preferred language when we have it.
    const accept = (await headers()).get("accept-language") ?? "";
    const first = accept.split(",").map((p) => p.trim().slice(0, 2).toLowerCase()).find(isLocale);
    if (first) locale = first;
  }
  const t = DICTS[locale];
  const intl = INTL[locale];
  const latinLang = locale === "en" ? "en" : "fr";
  const primary = locale === "ar" ? "ar" : "latin";

  return {
    t,
    locale,
    dir: locale === "ar" ? ("rtl" as const) : ("ltr" as const),

    date: (iso: string) =>
      new Date(iso).toLocaleDateString(intl, { day: "numeric", month: "short", year: "numeric" }),

    number: (n: number) => Number(n).toLocaleString(intl),

    category: (name: string) => t.categories[name] ?? name,

    tier: (jobsCompleted: number) =>
      jobsCompleted >= 20
        ? t.tiers.expert
        : jobsCompleted >= 5
          ? t.tiers.established
          : jobsCompleted >= 1
            ? t.tiers.starting
            : t.tiers.fresh,

    // Page titles are written on a plate in Arabic and in the reader's Latin
    // language (French for Arabic readers, as on the street).
    titlePlate: (key: TitleKey): PlateText => ({
      ar: ar.titles[key],
      latin: locale === "en" ? en.titles[key] : fr.titles[key],
      latinLang,
      primary,
    }),

    // A known city gets both of its names; an unknown one is shown as typed.
    cityPlate: (name: string): PlateText => {
      const city = findCity(name);
      if (city) return { ar: city.ar, latin: city.fr, latinLang: "fr", primary };
      const arabic = /[؀-ۿ]/.test(name);
      return arabic
        ? { ar: name, latin: null, latinLang, primary: "ar" }
        : { ar: null, latin: name, latinLang, primary: "latin" };
    },

    // Database errors arrive as "CODE: message for the user", in English.
    dbError: (error: { message: string; code?: string } | null | undefined) => {
      if (!error) return t.msg.generic;
      if (error.code === "23505") return t.msg.duplicate;
      const m = error.message.match(/^[A-Z_]+: (.+)$/);
      if (m) return t.db[m[1]] ?? m[1];
      if (error.code === "42501") return t.msg.forbidden;
      return t.msg.generic;
    },
  };
});

// `export const generateMetadata = pageTitle("login")` gives a page its translated title.
export function pageTitle(key: TitleKey) {
  return async () => ({ title: (await getI18n()).t.titles[key] });
}

export type I18n = Awaited<ReturnType<typeof getI18n>>;
