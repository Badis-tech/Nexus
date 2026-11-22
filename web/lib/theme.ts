import { cookies } from "next/headers";

// The reader's chosen theme. No cookie means "follow the system setting".
export const THEMES = ["light", "dark"] as const;
export type Theme = (typeof THEMES)[number];
export const THEME_COOKIE = "theme";

export const isTheme = (v: unknown): v is Theme => THEMES.includes(v as Theme);

export async function getTheme(): Promise<Theme | null> {
  const v = (await cookies()).get(THEME_COOKIE)?.value;
  return isTheme(v) ? v : null;
}
