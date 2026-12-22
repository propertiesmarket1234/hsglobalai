import type { Metadata } from "next";
import { getLocalizedAlternates } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { DIHUAVA_FEATURE_SEO } from "@/data/dihuavaFeatureSeo";
import PlatformClient, { platformData } from "./PlatformClient";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return [
    { slug: "avatar-customization" },
    { slug: "document-intelligence" },
    { slug: "multilingual-support" },
    { slug: "persona-management" },
    { slug: "ai-product-catalog" },
  ];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const featureSeo = DIHUAVA_FEATURE_SEO[slug];

  if (featureSeo) {
    return {
      title: { absolute: featureSeo.metaTitle },
      description: featureSeo.metaDescription,
      alternates: getLocalizedAlternates(`/products/ai-digital-human/${slug}`),
      openGraph: {
        title: featureSeo.metaTitle,
        description: featureSeo.metaDescription,
        url: `https://www.hsglobalai.com/products/ai-digital-human/${slug}`,
        siteName: "HS Global AI",
        locale: "en_US",
        type: "website",
        images: [
          {
            url: "https://www.hsglobalai.com/images/og/og-dihuava.jpg",
            width: 1200,
            height: 630,
            alt: featureSeo.softwareName,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: featureSeo.metaTitle,
        description: featureSeo.metaDescription,
        images: ["https://www.hsglobalai.com/images/og/og-dihuava.jpg"],
      },
    };
  }

  const dict = getDictionary("en");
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
    alternates: getLocalizedAlternates(`/products/ai-digital-human/${slug}`),
  };
}

export default async function DihuavaCapabilityPage({ params }: PageProps) {
  const { slug } = await params;
  const dict = getDictionary("en");
  const capDict = (dict as Record<string, unknown> & { capabilityPages?: Record<string, { title?: string; description?: string }> }).capabilityPages?.[slug];
  const defaultData = platformData[slug];
  const pageTitle = capDict?.title || defaultData?.title || slug;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.hsglobalai.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Products",
        item: "https://www.hsglobalai.com/products",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "DIHUAVA",
        item: "https://www.hsglobalai.com/products/ai-digital-human",
      },
      {
        "@type": "ListItem",
        position: 4,
        name: pageTitle,
        item: `https://www.hsglobalai.com/products/ai-digital-human/${slug}`,
      },
    ],
  };

  const featureSeo = DIHUAVA_FEATURE_SEO[slug];

  const softwareSchema = featureSeo
    ? {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "@id": `https://www.hsglobalai.com/products/ai-digital-human/${slug}#software`,
        name: featureSeo.softwareName,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Windows 11 (64-bit), Linux (Ubuntu 22.04 LTS)",
        description: featureSeo.metaDescription,
        url: `https://www.hsglobalai.com/products/ai-digital-human/${slug}`,
        featureList: featureSeo.featureList,
        isPartOf: {
          "@type": "SoftwareApplication",
          "@id": "https://www.hsglobalai.com/products/ai-digital-human#software",
          name: "DIHUAVA",
          url: "https://www.hsglobalai.com/products/ai-digital-human",
        },
        publisher: {
          "@type": "Organization",
          "@id": "https://www.hsglobalai.com/#organization",
          name: "HS Global AI",
        },
      }
    : null;

  const faqSchema = featureSeo
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `https://www.hsglobalai.com/products/ai-digital-human/${slug}#faq`,
        mainEntity: featureSeo.faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      }
    : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {softwareSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
        />
      )}
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <PlatformClient initialSlug={slug} />
    </>
  );
}
