import type { Metadata } from "next";
import { getLocalizedAlternates } from "@/i18n/config";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
  title: "About Us | Enterprise AI Digital Humans",
  description:
    "Learn about HS GLOBAL SG PTE LTD, leading innovation in AI Digital Humans, on-device neural processing, and 3D spatial display hardware for global enterprises.",
  alternates: getLocalizedAlternates("/about"),
  openGraph: {
    title: "About Us | Enterprise AI Digital Humans | HS Global AI",
    description:
      "Learn about HS GLOBAL SG PTE LTD, leading innovation in AI Digital Humans, on-device neural processing, and 3D spatial display hardware for global enterprises.",
    url: "https://www.hsglobalai.com/about",
    siteName: "HS Global AI",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.hsglobalai.com/images/og/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "About HS Global AI — HS GLOBAL SG PTE LTD",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Enterprise AI Digital Humans | HS Global AI",
    description:
      "Learn about HS GLOBAL SG PTE LTD, leading innovation in AI Digital Humans, on-device neural processing, and 3D spatial display hardware for global enterprises.",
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
      "name": "About",
      "item": "https://www.hsglobalai.com/about",
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <AboutClient />
    </>
  );
}