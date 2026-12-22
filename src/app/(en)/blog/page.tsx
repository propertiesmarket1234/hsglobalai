import type { Metadata } from "next";
import { getLocalizedAlternates } from "@/i18n/config";
import BlogClient from "./BlogClient";

export const metadata: Metadata = {
  title: "AI Insights & Resources",
  description:
    "Read technical insights, enterprise case studies, and industry guides on AI Digital Humans, on-device LLMs, 3D holographic displays, and spatial AI.",
  alternates: getLocalizedAlternates("/blog"),
  openGraph: {
    title: "AI Insights & Resources | HS Global AI",
    description:
      "Read technical insights, enterprise case studies, and industry guides on AI Digital Humans, on-device LLMs, 3D holographic displays, and spatial AI.",
    url: "https://www.hsglobalai.com/blog",
    siteName: "HS Global AI",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.hsglobalai.com/images/og/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "HS Global AI Insights & Technical Guides",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Insights & Resources | HS Global AI",
    description:
      "Read technical insights, enterprise case studies, and industry guides on AI Digital Humans, on-device LLMs, 3D holographic displays, and spatial AI.",
    images: ["https://www.hsglobalai.com/images/og/og-default.jpg"],
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.hsglobalai.com",
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Blog",
      "item": "https://www.hsglobalai.com/blog",
    },
  ],
};

export default function BlogPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <BlogClient />
    </>
  );
}
