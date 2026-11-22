"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "./icons";

export type Section = "jobs" | "workers" | "dashboard" | "plans" | "account" | "post" | "login" | "signup" | "how";

export interface NavItem {
  section: Section;
  href: string;
  label: string;
  icon: IconName;
}

// Which part of the app a path belongs to, so the right tab is marked.
function sectionOf(pathname: string, employer: boolean): Section | null {
  if (pathname === "/") return "jobs";
  if (pathname === "/jobs/new") return "post";
  if (pathname.startsWith("/jobs/")) return employer ? "dashboard" : "jobs";
  if (pathname.startsWith("/workers")) return "workers";
  if (pathname.startsWith("/users/")) return employer ? "workers" : null;
  if (pathname.startsWith("/dashboard")) return "dashboard";
  if (pathname.startsWith("/pricing") || pathname.startsWith("/checkout")) return "plans";
  if (pathname.startsWith("/account")) return "account";
  if (pathname.startsWith("/signup")) return "signup";
  if (pathname.startsWith("/login")) return "login";
  if (pathname.startsWith("/how-it-works")) return "how";
  return null;
}

// Phones: a fixed bar of tabs in thumb reach.
export function TabBar({ items, employer, label }: { items: NavItem[]; employer: boolean; label: string }) {
  const current = sectionOf(usePathname(), employer);
  return (
    <nav
      aria-label={label}
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="mx-auto grid max-w-lg" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
        {items.map((item) => {
          const active = item.section === current;
          return (
            <li key={item.section}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative flex h-16 flex-col items-center justify-center gap-1 px-1 text-xs leading-none -outline-offset-2 transition-colors duration-150 ${
                  active ? "font-semibold text-enamel" : "font-medium text-soft hover:text-ink"
                }`}
              >
                {active && <span className="tab-mark absolute top-0 h-[3px] w-10 rounded-b bg-enamel" />}
                <Icon name={item.icon} size={22} />
                <span className="max-w-full truncate">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

// Wider screens: the same destinations as links in the header.
export function HeaderNav({ items, employer, label }: { items: NavItem[]; employer: boolean; label: string }) {
  const current = sectionOf(usePathname(), employer);
  return (
    <nav aria-label={label} className="hidden lg:block">
      <ul className="flex items-center gap-1">
        {items.map((item) => {
          const active = item.section === current;
          return (
            <li key={item.section}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative flex h-16 items-center px-2.5 text-[0.9375rem] whitespace-nowrap transition-colors duration-150 ${
                  active ? "font-semibold text-enamel" : "font-medium text-ink hover:text-enamel"
                }`}
              >
                {item.label}
                {active && <span className="tab-mark absolute inset-x-2.5 bottom-0 h-[3px] rounded-t bg-enamel" />}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
