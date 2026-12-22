import type { Metadata } from "next";
import { getLocalizedAlternates } from "@/i18n/config";
import IndustriesClient from "./IndustriesClient";

export const metadata: Metadata = {
  title: "AI Digital Human Solutions by Industry",
  description:
    "Discover AI Digital Human and Hologram Box solutions tailored for banking, retail, healthcare, corporate services, tourism, and education.",
  alternates: getLocalizedAlternates("/industries"),
  openGraph: {
    title: "AI Digital Human Solutions by Industry | HS Global AI",
    description:
      "Discover AI Digital Human and Hologram Box solutions tailored for banking, retail, healthcare, corporate services, tourism, and education.",
    url: "https://www.hsglobalai.com/industries",
    siteName: "HS Global AI",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.hsglobalai.com/images/og/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "HS Global AI Digital Human Industry Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Digital Human Solutions by Industry | HS Global AI",
    description:
      "Discover AI Digital Human and Hologram Box solutions tailored for banking, retail, healthcare, corporate services, tourism, and education.",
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
      "name": "Industries",
      "item": "https://www.hsglobalai.com/industries",
    },
  ],
};

export default function IndustriesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <IndustriesClient />
    </>
  );
}