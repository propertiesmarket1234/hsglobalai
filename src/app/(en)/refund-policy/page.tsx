import type { Metadata } from "next";
import { getLocalizedAlternates } from "@/i18n/config";
import RefundPolicyClient from "./RefundPolicyClient";

export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "HS GLOBAL SG PTE LTD refund policy for DIHUAVA avatar credit packs: 30-day credit validity, automatic failed-generation returns, and billing terms.",
  alternates: getLocalizedAlternates("/refund-policy"),
  openGraph: {
    title: "Refund Policy | HS Global AI",
    description:
      "HS GLOBAL SG PTE LTD refund policy for DIHUAVA avatar credit packs: 30-day credit validity, automatic failed-generation returns, and billing terms.",
    url: "https://www.hsglobalai.com/refund-policy",
    siteName: "HS Global AI",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.hsglobalai.com/images/og/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "HS Global AI Refund Policy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Refund Policy | HS Global AI",
    description:
      "HS GLOBAL SG PTE LTD refund policy for DIHUAVA avatar credit packs: 30-day credit validity, automatic failed-generation returns, and billing terms.",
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
      name: "Refund Policy",
      item: "https://www.hsglobalai.com/refund-policy",
    },
  ],
};

export default function RefundPolicyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <RefundPolicyClient />
    </>
  );
}
