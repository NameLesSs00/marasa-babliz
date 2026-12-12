import type { Metadata } from "next";
import localFont from "next/font/local";
import QueryProvider from "@/shared/providers/QueryProvider";
import ToastProvider from "@/shared/providers/ToastProvider";
import ScrollToTop from "@/shared/providers/ScrollToTop";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/shared/utils/seo";
import "./globals.css";

const cormorant = localFont({
  src: [
    { path: "../public/fonts/cormorant-400.ttf", weight: "400", style: "normal" },
    { path: "../public/fonts/cormorant-500.ttf", weight: "500", style: "normal" },
    { path: "../public/fonts/cormorant-600.ttf", weight: "600", style: "normal" },
    { path: "../public/fonts/cormorant-700.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const lato = localFont({
  src: [
    { path: "../public/fonts/lato-300.ttf", weight: "300", style: "normal" },
    { path: "../public/fonts/lato-400.ttf", weight: "400", style: "normal" },
    { path: "../public/fonts/lato-700.ttf", weight: "700", style: "normal" },
    { path: "../public/fonts/lato-900.ttf", weight: "900", style: "normal" },
  ],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Red Sea Diving, Ships & Sea Trips in Marsa Alam`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Explore Marsa Alam and the Red Sea with Marsa Bubbles. Guided house reef & offshore diving, day boats & liveaboard ships, PADI courses, snorkeling trips, and coastal stays.",
  keywords: [
    "Marsa Bubbles",
    "Marsa Alam diving",
    "Red Sea dive sites",
    "Marsa Alam sea trips",
    "Red Sea ships",
    "Red Sea liveaboard",
    "PADI diving courses Marsa Alam",
    "Marsa Alam snorkeling",
    "Red Sea diving center",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  icons: {
    icon: "/marsa-bubbles-icon.png",
    apple: "/marsa-bubbles-apple-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Red Sea Diving, Ships & Sea Trips in Marsa Alam`,
    description:
      "Explore Marsa Alam and the Red Sea with Marsa Bubbles. Guided house reef & offshore diving, day boats & liveaboard ships, PADI courses, snorkeling trips, and coastal stays.",
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Red Sea Diving, Ships & Sea Trips in Marsa Alam`,
    description:
      "Explore Marsa Alam and the Red Sea with Marsa Bubbles. Guided diving, Red Sea ships, PADI courses, and coastal adventures.",
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${lato.variable}`}>
      <body className="font-sans antialiased min-h-screen text-[#102c4c] bg-white">
        <QueryProvider>
          <ScrollToTop />
          {children}
          <ToastProvider />
        </QueryProvider>
      </body>
    </html>
  );
}
