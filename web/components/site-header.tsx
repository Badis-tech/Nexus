import Link from "next/link";
import { getViewer } from "@/lib/auth";
import { getI18n, type Locale } from "@/lib/i18n";
import { SITE_NAME, SITE_NAME_AR } from "@/lib/site";
import { setLocale, setTheme, signOut } from "@/app/auth/actions";
import { Icon } from "./icons";
import { HeaderNav, TabBar, type NavItem } from "./nav";

const LANGUAGES: { code: Locale; short: string; name: string }[] = [
  { code: "en", short: "EN", name: "English" },
  { code: "fr", short: "FR", name: "Français" },
  { code: "ar", short: "ع", name: "العربية" },
];

export async function SiteHeader() {
  const { profile } = await getViewer();
  const { t, locale } = await getI18n();
  const employer = profile?.role === "employer";

  const first: NavItem = employer
    ? { section: "workers", href: "/workers", label: t.nav.workers, icon: "workers" }
    : { section: "jobs", href: "/", label: t.nav.jobs, icon: "jobs" };
  const plans: NavItem = { section: "plans", href: "/pricing", label: t.nav.plans, icon: "plans" };
  const dashboard: NavItem = { section: "dashboard", href: "/dashboard", label: t.nav.dashboard, icon: "dashboard" };
  const account: NavItem = { section: "account", href: "/account", label: t.nav.account, icon: "account" };
  const login: NavItem = { section: "login", href: "/login", label: t.nav.login, icon: "login" };
  const signup: NavItem = { section: "signup", href: "/signup", label: t.nav.signup, icon: "signup" };
  const how: NavItem = { section: "how", href: "/how-it-works", label: t.nav.how, icon: "help" };
  const post: NavItem = { section: "post", href: "/jobs/new", label: t.nav.postShort, icon: "post" };

  // The header shows links and keeps one action as a button; the tab bar shows them all.
  const links = profile ? [first, dashboard, plans, account] : [first, how, plans, login];
  const dashboardTab: NavItem = { ...dashboard, label: t.nav.dashboardShort };
  const firstTab: NavItem = employer ? { ...first, label: t.nav.workersShort } : first;
  const action = profile ? (employer ? post : null) : signup;
  const tabs = profile
    ? employer
      ? [firstTab, dashboardTab, post, plans, account]
      : [firstTab, dashboardTab, plans, account]
    : [first, plans, login, signup];

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-surface focus:px-4 focus:py-3 focus:font-semibold"
      >
        {t.nav.skip}
      </a>
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex h-16 max-w-4xl items-center gap-3 px-4">
          <Link
            href="/"
            aria-label={t.nav.home}
            className="plate plate-sm me-1 px-3 pt-1.5 pb-1.5 leading-none transition-colors duration-150 hover:[--plate-fill:var(--color-enamel-deep)]"
          >
            <span lang="ar" className="block text-[0.8125rem] leading-none">{SITE_NAME_AR}</span>
            <span lang="en" className="plate-latin mt-1 block text-[0.9375rem] leading-none">{SITE_NAME}</span>
          </Link>

          <HeaderNav items={links} employer={employer} label={t.nav.main} />

          <form action={setLocale} role="group" aria-label={t.nav.language} className="ms-auto flex">
            {LANGUAGES.map((l) => {
              const active = l.code === locale;
              return (
                <button
                  key={l.code}
                  type="submit"
                  name="locale"
                  value={l.code}
                  lang={l.code}
                  aria-label={l.name}
                  aria-pressed={active}
                  className={`relative min-h-11 min-w-11 rounded-md px-2 text-sm font-semibold transition-colors duration-150 ${
                    active ? "text-enamel" : "text-soft hover:bg-enamel-tint hover:text-ink"
                  }`}
                >
                  {l.short}
                  {active && <span className="tab-mark absolute inset-x-2.5 bottom-0.5 h-[3px] rounded-t bg-enamel" />}
                </button>
              );
            })}
          </form>

          {/* CSS shows the button for the theme not in effect (see globals.css). */}
          <form action={setTheme} className="flex">
            <button
              type="submit"
              name="theme"
              value="dark"
              aria-label={t.nav.themeDark}
              title={t.nav.themeDark}
              className="theme-to-dark min-h-11 min-w-11 items-center justify-center rounded-md text-soft transition-colors duration-150 hover:bg-enamel-tint hover:text-ink inline-flex"
            >
              <Icon name="moon" size={20} />
            </button>
            <button
              type="submit"
              name="theme"
              value="light"
              aria-label={t.nav.themeLight}
              title={t.nav.themeLight}
              className="theme-to-light min-h-11 min-w-11 items-center justify-center rounded-md text-soft transition-colors duration-150 hover:bg-enamel-tint hover:text-ink"
            >
              <Icon name="sun" size={20} />
            </button>
          </form>

          {profile && (
            <form action={signOut} className="flex">
              <button
                type="submit"
                aria-label={t.nav.logout}
                title={t.nav.logout}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md text-soft transition-colors duration-150 hover:bg-enamel-tint hover:text-ink"
              >
                <Icon name="logout" size={20} />
              </button>
            </form>
          )}

          {action && (
            <Link href={action.href} className="btn hidden lg:inline-flex">
              {action.section === "post" && <Icon name="post" size={18} />}
              {action.section === "post" ? t.nav.post : action.label}
            </Link>
          )}
        </div>
      </header>
      <TabBar items={tabs} employer={employer} label={t.nav.main} />
    </>
  );
}
