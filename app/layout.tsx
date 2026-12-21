import type { Metadata, Viewport } from "next";
import { Noto_Serif_Display, Open_Sans } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBar } from "@/components/MobileBar";
import { SiteChrome } from "@/components/SiteChrome";
import { SITE } from "@/lib/site";
import { OG_IMAGE } from "@/lib/seo";
import { PageDates } from "@/components/PageDates";

// The two faces on the business card: Noto Serif Display for headlines, Open Sans for everything else.
const notoDisplay = Noto_Serif_Display({
  subsets: ["latin"],
  variable: "--font-noto-display",
  display: "swap",
});
const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Monk Mantra | Performance marketing and growth tech",
    template: "%s | Monk Mantra",
  },
  description:
    "Monk Mantra is a Bengaluru marketing and software team for Indian businesses across ten sectors. SEO, paid media, content, conversion and custom tools, reported in customers rather than clicks.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_IN",
    title: "Monk Mantra | Performance marketing and growth technology",
    description:
      "Get found, turn enquiries into customers, and measure what each one cost. One team for search, ads, conversion and the software behind them, across ten sectors.",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", site: "@mantra_monk", images: [OG_IMAGE.url] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE.url}/#organization`,
  name: SITE.name,
  url: SITE.url,
  email: SITE.email,
  telephone: SITE.phone,
  areaServed: "IN",
  address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressRegion: "Karnataka", addressCountry: "IN" },
  description: "Performance marketing and growth technology for Indian businesses: search, ads, content, conversion, analytics and custom software.",
  sameAs: Object.values(SITE.social),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${notoDisplay.variable} ${openSans.variable}`}>
      <body className="min-h-dvh">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-paper focus:px-4 focus:py-2 focus:text-ink">
          Skip to content
        </a>
        <SiteChrome><Header /></SiteChrome>
        <main id="main">{children}</main>
        <SiteChrome>
          <Footer />
          <MobileBar />
        </SiteChrome>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
        <PageDates />
        {/* gtag.js is ~500KB uncompressed; load it after the page is idle so it never competes with first paint. */}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${SITE.ga4}`} strategy="lazyOnload" />
        <Script id="ga4" strategy="lazyOnload">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${SITE.ga4}');`}
        </Script>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
