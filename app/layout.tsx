import type { Metadata, Viewport } from "next";
import JsonLd from "@/components/JsonLd";
import {
  SITE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
  TWITTER_HANDLE,
} from "@/lib/site-config";
import { Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import PublicChrome from "@/components/PublicChrome";
import { CookieConsentProvider } from "@/components/CookieConsent";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-inter-tight",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Bredly Technologies LLC — Software & AI Agency",
    template: "%s | Bredly Technologies",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "software agency",
    "web development",
    "AI solutions",
    "SaaS development",
    "mobile apps",
    "UI/UX design",
    "Bredly Technologies",
  ],
  authors: [{ name: "Bredly Technologies LLC", url: SITE_URL }],
  creator: "Bredly Technologies LLC",
  publisher: "Bredly Technologies LLC",
  formatDetection: { email: false, address: false, telephone: false },
  alternates: { canonical: SITE_URL },
  // Images d'aperçu : app/opengraph-image.tsx (et un fichier par route).
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Bredly Technologies LLC — Software & AI Agency",
    description:
      "Custom web apps, SaaS platforms, and AI-powered experiences that scale.",
  },
  twitter: {
    card: "summary_large_image",
    site: TWITTER_HANDLE,
    creator: TWITTER_HANDLE,
    title: "Bredly Technologies LLC — Software & AI Agency",
    description:
      "Custom web apps, SaaS platforms, and AI-powered experiences that scale.",
  },
  robots: { index: true, follow: true },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#05060B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${interTight.variable} ${jetbrains.variable}`}
    >
      <body className="bg-bg text-snow font-sans antialiased">
        <JsonLd />
        {/* Reading progress bar */}
        <PublicChrome>
          <ScrollProgress />
        </PublicChrome>
        <CookieConsentProvider>
          <PublicChrome>
            <Navbar />
          </PublicChrome>
          <main>{children}</main>
          <PublicChrome>
            <Footer />
          </PublicChrome>
        </CookieConsentProvider>
      </body>
    </html>
  );
}
