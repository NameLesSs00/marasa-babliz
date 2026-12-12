import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LocaleProvider from "@/shared/providers/LocaleProvider";
import { SiteSettingsProvider } from "@/shared/providers/SiteSettingsProvider";
import { fetchSiteSettings } from "@/shared/utils/fetchSiteSettings";
import Navbar from "@/components/UserComp/Common/Navbar";
import Footer from "@/components/UserComp/Common/Footer";
import { isValidLocale } from "@/features/i18n/i18nConfig";
import {
  DEFAULT_OG_IMAGE,
  getLocalizedRouteMetadata,
  SITE_NAME,
  SITE_URL,
} from "@/shared/utils/seo";

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ local: string }>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ local: string }>;
}): Promise<Metadata> {
  const { local } = await params;
  return getLocalizedRouteMetadata(local, "home", "");
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const resolvedParams = await params;
  const locale = resolvedParams.local;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const siteSettings = await fetchSiteSettings();

  const sameAs = [
    siteSettings.facebook_url,
    siteSettings.instagram_url,
    siteSettings.x_url,
    siteSettings.tiktok_url,
    siteSettings.telegram_url,
  ].filter(Boolean);

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "TravelAgency",
      name: SITE_NAME,
      description:
        "Red Sea diving, house reef & offshore excursions, liveaboard & day-boat ships, PADI courses, and coastal stays in Marsa Alam, Egypt.",
      url: `${SITE_URL}/${locale}`,
      logo: `${SITE_URL}/logo-dark.png`,
      image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Marsa Alam",
        addressRegion: "Red Sea",
        addressCountry: "EG",
      },
      ...(siteSettings.email ? { email: siteSettings.email } : {}),
      ...(siteSettings.phone_number
        ? { telephone: siteSettings.phone_number }
        : {}),
      ...(sameAs.length > 0 ? { sameAs } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_NAME,
      url: `${SITE_URL}/${locale}`,
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_URL}/${locale}/trips?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ];

  return (
    <LocaleProvider>
      <SiteSettingsProvider settings={siteSettings}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <div className="flex flex-col min-h-screen overflow-x-clip">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </SiteSettingsProvider>
    </LocaleProvider>
  );
}
