import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, Space_Grotesk } from "next/font/google";
import { BackToTop } from "@/components/layout/back-to-top";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { MotionProvider } from "@/components/providers/motion-provider";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { company } from "@/lib/content";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.cloudivetechinnovation.in";
const siteName = "Cloudive Tech Innovation";
const description =
  "Cloudive Tech Innovation builds billing, inventory and online store software for shops and small businesses in Tamil Nadu — with staff training and support after launch.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} — Billing & inventory software for small businesses`,
    template: `%s | ${siteName}`,
  },
  description,
  applicationName: siteName,
  category: "technology",
  keywords: [
    "billing software",
    "GST billing software",
    "inventory management software",
    "shop billing software",
    "online store development",
    "job card software",
    "Tamil Nadu",
    "Pudukkottai",
    "Cloudive Tech Innovation",
  ],
  authors: [{ name: siteName, url: siteUrl }],
  creator: siteName,
  publisher: siteName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName,
    title: `${siteName} — Billing & inventory software for small businesses`,
    description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} — Billing & inventory software for small businesses`,
    description,
    creator: "@cloudive",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { email: false, address: false, telephone: false },
  verification: {
    google: "itloQ9Z-qjmXwgtsEsJ2ZCMFrg-HnutlYvhPZoC-QAo",
  },
};



export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#04060e" },
    { media: "(prefers-color-scheme: light)", color: "#f4f6fc" },
  ],
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: siteName,
      url: siteUrl,
      logo: `${siteUrl}/brand/cloudive-icon-512.png`,
      slogan: "Billing, inventory and online store software for small businesses.",
      email: company.email,
      telephone: company.phoneRaw,
      /** Public profiles — keeps the knowledge panel's "social profiles" in sync. */
      sameAs: company.profiles.map((profile) => profile.href),
      address: {
        "@type": "PostalAddress",
        addressLocality: company.locality,
        addressRegion: company.region,
        addressCountry: company.country,
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: company.email,
        telephone: company.phoneRaw,
        url: company.whatsapp,
        availableLanguage: ["en", "ta"],
      },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#service`,
      name: siteName,
      url: siteUrl,
      description,
      priceRange: "₹₹",
      areaServed: ["India", "Worldwide"],
      provider: { "@id": `${siteUrl}/#organization` },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Cloudive services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Billing & inventory software",
              description:
                "GST invoices, quotations, item and stock management, part payments and reports.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Websites & online stores",
              description: "Business websites and online stores with cart, checkout and a simple admin.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Staff & job tracking",
              description: "Job cards, technician assignment, staff logins and attendance.",
            },
          },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: siteName,
      description,
      publisher: { "@id": `${siteUrl}/#organization` },
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`${inter.variable} ${display.variable} h-full antialiased`}
    >
      <body className="bg-bg text-fg flex min-h-full flex-col">
        {/* Google Tag Manager — container GTM-W5QL3DCS. The dataLayer stub runs
            before the container loads, so early page views are not missed. */}
        <Script id="gtm-init" strategy="beforeInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
        <Script
          id="gtm"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-W5QL3DCS"
          strategy="afterInteractive"
        />
        <script
          type="application/ld+json"
          // Structured data is static and trusted; safe to inline.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <ThemeProvider>
          <MotionProvider>
            <SmoothScrollProvider>
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
              <BackToTop />
            </SmoothScrollProvider>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
