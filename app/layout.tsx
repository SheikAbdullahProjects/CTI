import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { BackToTop } from "@/components/layout/back-to-top";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { MotionProvider } from "@/components/providers/motion-provider";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { company, siteFacts } from "@/lib/content";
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
  "Cloudive Tech Innovation is a product studio building high-conversion web platforms, mobile apps, digital marketing engines and AI automation for growing companies.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} — Web, App & AI Automation Studio`,
    template: `%s | ${siteName}`,
  },
  description,
  applicationName: siteName,
  category: "technology",
  keywords: [
    "web development agency",
    "app development company",
    "AI automation agency",
    "digital marketing agency",
    "Next.js development",
    "LLM agents",
    "workflow automation",
    "technical SEO",
    "product design studio",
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
    title: `${siteName} — Web, App & AI Automation Studio`,
    description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} — Web, App & AI Automation Studio`,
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
      slogan: "Engineering the web, app and AI systems modern teams scale on.",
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
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: siteFacts.averageRating.toFixed(1),
        reviewCount: String(siteFacts.reviewCount),
        bestRating: "5",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Cloudive services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Web & App Development",
              description:
                "Next.js web platforms, React Native apps, design systems, APIs and DevOps.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Digital Marketing",
              description: "Technical SEO, paid acquisition, lifecycle automation and CRO programs.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "AI Automation",
              description: "Custom LLM agents, RAG pipelines and operations workflow automation.",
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
