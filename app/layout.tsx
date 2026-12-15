import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, Space_Grotesk } from "next/font/google";
import { BackToTop } from "@/components/layout/back-to-top";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { company, faqs, services } from "@/lib/content";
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
const title = `${siteName} — Web & app development, Google & Meta ads, AI automation`;
const description =
  "Cloudive Tech Innovation builds websites, apps, billing and booking software, runs Google and Meta (Facebook & Instagram) performance ad campaigns, and sets up AI automation for growing businesses in Tamil Nadu, India.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s | ${siteName}`,
  },
  description,
  applicationName: siteName,
  category: "technology",
  keywords: [
    "web development company",
    "app development",
    "website development Tamil Nadu",
    "billing software",
    "GST billing software",
    "inventory management software",
    "spa booking software",
    "appointment booking software",
    "online store development",
    "social media marketing",
    "performance marketing",
    "Google Ads agency",
    "Meta ads agency",
    "Facebook ads",
    "Instagram ads",
    "AI automation",
    "Pudukkottai",
    "Tamil Nadu",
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
    title,
    description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title,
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
      slogan: "Websites, apps, ads and AI automation for growing businesses.",
      email: company.email,
      telephone: company.phoneRaw,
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
        itemListElement: services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.description,
          },
        })),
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
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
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
          <SmoothScrollProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <BackToTop />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
