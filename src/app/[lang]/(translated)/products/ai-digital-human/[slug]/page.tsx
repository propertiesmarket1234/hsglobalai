import DihuavaCapabilityPage from "@/app/(en)/products/ai-digital-human/[slug]/page";
import { getLocalizedAlternates, isValidLocale, Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { platformData } from "@/app/(en)/products/ai-digital-human/[slug]/PlatformClient";
import type { Metadata } from "next";

export async function generateStaticParams() {
  const langs = ["zh", "ru", "es", "fr"];
  const slugs = [
    "avatar-customization",
    "document-intelligence",
    "multilingual-support",
    "persona-management",
    "ai-product-catalog",
  ];
  const params: { lang: string; slug: string }[] = [];

  for (const lang of langs) {
    for (const slug of slugs) {
      params.push({ lang, slug });
    }
  }

  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  const locale: Locale = isValidLocale(lang) ? (lang as Locale) : "en";
  const dict = getDictionary(locale);
  const capDict = (dict as Record<string, unknown> & { capabilityPages?: Record<string, { title?: string; description?: string }> }).capabilityPages?.[slug];
  const defaultData = platformData[slug];

  const title = capDict?.title
    ? `${capDict.title} | DIHUAVA`
    : defaultData
    ? `${defaultData.title} | DIHUAVA`
    : "DIHUAVA Capability";

  const description = capDict?.description || defaultData?.description || "Explore interactive capabilities and AI features of the DIHUAVA Digital Human platform.";

  return {
    title,
    description,
    alternates: getLocalizedAlternates(`/products/ai-digital-human/${slug}`, lang),
    openGraph: {
      title,
      description,
      url: `https://www.hsglobalai.com/${lang}/products/ai-digital-human/${slug}`,
      locale: lang === "zh" ? "zh_CN" : lang === "ru" ? "ru_RU" : lang === "es" ? "es_ES" : lang === "fr" ? "fr_FR" : "en_US",
      siteName: "HS Global AI",
      type: "website",
      images: [
        {
          url: "https://www.hsglobalai.com/images/og/og-dihuava.jpg",
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["https://www.hsglobalai.com/images/og/og-dihuava.jpg"],
    },
  };
}

export default DihuavaCapabilityPage;
