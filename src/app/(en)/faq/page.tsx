import type { Metadata } from "next";
import { getLocalizedAlternates } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import FaqClient from "./FaqClient";

export const metadata: Metadata = {
  title: "AI Digital Human & Hologram Box FAQ",
  description:
    "Find answers to common questions about DIHUAVA AI Digital Humans, 3D Hologram Box specs, on-device hardware requirements, data privacy, and integration.",
  alternates: getLocalizedAlternates("/faq"),
  openGraph: {
    title: "AI Digital Human & Hologram Box FAQ | HS Global AI",
    description:
      "Find answers to common questions about DIHUAVA AI Digital Humans, 3D Hologram Box specs, on-device hardware requirements, data privacy, and integration.",
    url: "https://www.hsglobalai.com/faq",
    siteName: "HS Global AI",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.hsglobalai.com/images/og/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "HS Global AI Frequently Asked Questions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Digital Human & Hologram Box FAQ | HS Global AI",
    description:
      "Find answers to common questions about DIHUAVA AI Digital Humans, 3D Hologram Box specs, on-device hardware requirements, data privacy, and integration.",
    images: ["https://www.hsglobalai.com/images/og/og-default.jpg"],
  },
};

const breadcrumbJsonLd = {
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
      name: "FAQ",
      item: "https://www.hsglobalai.com/faq",
    },
  ],
};

export default function FAQPage() {
  // Derive FAQPage JSON-LD directly from the same dictionary rendered by FAQ.tsx
  // so visible DOM Q&As and structured data stay in strict 1:1 parity.
  const dict = getDictionary("en");
  const faqItems = dict.home.faqSection.items || [];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <FaqClient />
    </>
  );
}
