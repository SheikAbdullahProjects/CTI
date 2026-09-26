import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://cloudivetech.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  // Single-page marketing site: the sections are anchor targets, but the
  // services/contact URLs are declared so crawlers can attribute them.
  return [
    { url: siteUrl, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/#services`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/#work`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/#ai-automation`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/#testimonials`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/#contact`, lastModified, changeFrequency: "yearly", priority: 0.8 },
  ];
}
