import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blogPosts";
import { industriesData } from "@/data/industriesData";
import { nonDefaultLocales } from "@/i18n/config";

const BASE_URL = "https://www.hsglobalai.com";

const platformFeatureSlugs = [
  "avatar-customization",
  "document-intelligence",
  "multilingual-support",
  "persona-management",
  "ai-product-catalog",
];

// Genuine fixed content modification dates (never dynamic `new Date()` per build)
const ROUTE_LAST_MODIFIED: Record<string, string> = {
  home: "2026-12-21",
  products: "2026-12-21",
  productFeatures: "2026-12-12",
  industries: "2026-12-12",
  about: "2026-12-21",
  events: "2026-12-21",
  blogHub: "2026-12-12",
  contact: "2026-12-21",
  faq: "2026-12-21",
  legal: "2026-12-21",
  blogStage3C: "2026-12-12",
};

function parsePostIsoDate(dateStr: string): string {
  const parsed = new Date(`${dateStr} UTC`);
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.toISOString().slice(0, 10);
  }
  return ROUTE_LAST_MODIFIED.blogStage3C;
}

function buildLanguageAlternates(relativePath: string): Record<string, string> {
  const suffix = relativePath === "/" ? "" : relativePath;
  return {
    en: `${BASE_URL}${suffix}`,
    zh: `${BASE_URL}/zh${suffix}`,
    ru: `${BASE_URL}/ru${suffix}`,
    es: `${BASE_URL}/es${suffix}`,
    fr: `${BASE_URL}/fr${suffix}`,
    "x-default": `${BASE_URL}${suffix}`,
  };
}

interface SitemapSeed {
  path: string;
  lastModified: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}

export default function sitemap(): MetadataRoute.Sitemap {
  // Genuinely translated multi-language routes (en, zh, ru, es, fr)
  const translatedSeeds: SitemapSeed[] = [
    { path: "/", lastModified: ROUTE_LAST_MODIFIED.home, changeFrequency: "weekly", priority: 1.0 },
    { path: "/products", lastModified: ROUTE_LAST_MODIFIED.products, changeFrequency: "monthly", priority: 0.9 },
    { path: "/products/ai-digital-human", lastModified: ROUTE_LAST_MODIFIED.products, changeFrequency: "monthly", priority: 0.9 },
    { path: "/products/holographic-display", lastModified: ROUTE_LAST_MODIFIED.products, changeFrequency: "monthly", priority: 0.9 },
    { path: "/products/spatial-display", lastModified: ROUTE_LAST_MODIFIED.products, changeFrequency: "monthly", priority: 0.9 },
    ...platformFeatureSlugs.map((slug) => ({
      path: `/products/ai-digital-human/${slug}`,
      lastModified: ROUTE_LAST_MODIFIED.productFeatures,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { path: "/industries", lastModified: ROUTE_LAST_MODIFIED.industries, changeFrequency: "monthly", priority: 0.8 },
    ...Object.keys(industriesData).map((slug) => ({
      path: `/industries/${slug}`,
      lastModified: ROUTE_LAST_MODIFIED.industries,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { path: "/about", lastModified: ROUTE_LAST_MODIFIED.about, changeFrequency: "monthly", priority: 0.8 },
    { path: "/events", lastModified: ROUTE_LAST_MODIFIED.events, changeFrequency: "monthly", priority: 0.7 },
    { path: "/blog", lastModified: ROUTE_LAST_MODIFIED.blogHub, changeFrequency: "weekly", priority: 0.8 },
    { path: "/contact", lastModified: ROUTE_LAST_MODIFIED.contact, changeFrequency: "monthly", priority: 0.8 },
    { path: "/contact/download-center", lastModified: ROUTE_LAST_MODIFIED.contact, changeFrequency: "monthly", priority: 0.7 },
    { path: "/faq", lastModified: ROUTE_LAST_MODIFIED.faq, changeFrequency: "monthly", priority: 0.7 },
    { path: "/privacy", lastModified: ROUTE_LAST_MODIFIED.legal, changeFrequency: "yearly", priority: 0.3 },
    { path: "/terms", lastModified: ROUTE_LAST_MODIFIED.legal, changeFrequency: "yearly", priority: 0.3 },
    { path: "/refund-policy", lastModified: ROUTE_LAST_MODIFIED.legal, changeFrequency: "yearly", priority: 0.3 },
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const seed of translatedSeeds) {
    const suffix = seed.path === "/" ? "" : seed.path;
    const languages = buildLanguageAlternates(seed.path);

    // English canonical URL
    entries.push({
      url: `${BASE_URL}${suffix}`,
      lastModified: seed.lastModified,
      changeFrequency: seed.changeFrequency,
      priority: seed.priority,
      alternates: { languages },
    });

    // Genuinely translated localized URLs (zh, ru, es, fr)
    for (const locale of nonDefaultLocales) {
      entries.push({
        url: `${BASE_URL}/${locale}${suffix}`,
        lastModified: seed.lastModified,
        changeFrequency: seed.changeFrequency,
        priority: seed.priority,
        alternates: { languages },
      });
    }
  }

  // English-only blog articles: included strictly in English until native-language
  // translations are published (untranslated /[lang]/blog/[slug] routes are noindexed).
  for (const post of blogPosts) {
    const postIso =
      post.slug === "ai-digital-human-fleet-management"
        ? parsePostIsoDate(post.date)
        : ROUTE_LAST_MODIFIED.blogStage3C;

    entries.push({
      url: `${BASE_URL}/blog/${post.slug}`,
      lastModified: postIso,
      changeFrequency: "weekly",
      priority: 0.7,
    });
  }

  return entries;
}
