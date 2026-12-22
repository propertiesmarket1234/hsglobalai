import type { Metadata } from "next";
import { getLocalizedAlternates } from "@/i18n/config";
import PrivacyClient from "./PrivacyClient";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the HS Global AI Privacy Policy detailing our on-device air-gapped data privacy commitment, data collection practices, and user rights.",
  alternates: getLocalizedAlternates("/privacy"),
  openGraph: {
    title: "Privacy Policy | HS Global AI",
    description:
      "Read the HS Global AI Privacy Policy detailing our on-device air-gapped data privacy commitment, data collection practices, and user rights.",
    url: "https://www.hsglobalai.com/privacy",
    siteName: "HS Global AI",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.hsglobalai.com/images/og/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "HS Global AI Privacy Policy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | HS Global AI",
    description:
      "Read the HS Global AI Privacy Policy detailing our on-device air-gapped data privacy commitment, data collection practices, and user rights.",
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
      "name": "Privacy Policy",
      "item": "https://www.hsglobalai.com/privacy",
    },
  ],
};

export default function PrivacyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PrivacyClient />
    </>
  );
}
