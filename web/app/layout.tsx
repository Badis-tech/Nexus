import type { Metadata, Viewport } from "next";
import { Alexandria } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { getI18n } from "@/lib/i18n";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { getTheme } from "@/lib/theme";

// One family for Latin and Arabic, so both lines of a plate share a voice.
const alexandria = Alexandria({
  subsets: ["latin", "latin-ext", "arabic"],
  variable: "--font-alexandria",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: SITE_NAME, template: `%s · ${SITE_NAME}` },
    description: t.meta.description,
  };
}

export const viewport: Viewport = {
  // Matches the header surface in each theme.
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#151c24" },
  ],
  viewportFit: "cover",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { locale, dir } = await getI18n();
  const theme = await getTheme();
  return (
    <html lang={locale} dir={dir} data-theme={theme ?? undefined} className={`${alexandria.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        {/* Bottom padding on phones clears the fixed tab bar. */}
        <main id="main" className="mx-auto w-full max-w-4xl flex-1 px-4 pt-4 pb-28 md:pt-6 lg:pb-16">
          {children}
        </main>
      </body>
    </html>
  );
}
