import type { MetadataRoute } from "next";

import { SERVICES, SERVICE_SLUGS_WITH_LANDING_PAGE, SITE } from "@/constants";
import { getAuthorSlugs } from "@/lib/authors";
import { getAllPosts } from "@/lib/blog";
import { getLocationSlugs } from "@/lib/programmatic";

const SITE_URL = SITE.url;
// Regenerated on each build so the sitemap stays fresh without manual edits.
const LAST_MODIFIED = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 1.0 },
    { url: `${SITE_URL}/website-laten-maken`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.95 },
    { url: `${SITE_URL}/webshop-laten-maken`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.95 },
    { url: `${SITE_URL}/shopify-bureau`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/woocommerce-bureau`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/webshop-design`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/webshop-optimalisatie`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/webshop-onderhoud`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/ecommerce-bureau`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/webshop-bureau`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/over-ons`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/cases`, lastModified: LAST_MODIFIED, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/blog`, lastModified: LAST_MODIFIED, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/offerte-aanvragen`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.95 },
    { url: `${SITE_URL}/careers`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/contact`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/privacy-policy`, lastModified: LAST_MODIFIED, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms`, lastModified: LAST_MODIFIED, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/cookies`, lastModified: LAST_MODIFIED, changeFrequency: "yearly", priority: 0.3 },
  ];

  // Individual blog posts (MDX in content/journal, served under /blog/[slug])
  const blogPages: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updated ?? post.date),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  // Programmatic city × service pages (e.g. /webshop-laten-maken-amsterdam),
  // generated from constants/locations.ts.
  const locationPages: MetadataRoute.Sitemap = getLocationSlugs().map((slug) => ({
    url: `${SITE_URL}/${slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  // Author / team profile pages (e.g. /team/alex-chen) — drive E-E-A-T and link
  // to each author's articles. Same source as the BlogPosting author linkage.
  const authorPages: MetadataRoute.Sitemap = getAuthorSlugs().map((slug) => ({
    url: `${SITE_URL}/team/${slug}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "monthly",
    priority: 0.4,
  }));

  return [
    ...staticPages,
    ...blogPages,
    ...locationPages,
    ...authorPages,
  ];
}
