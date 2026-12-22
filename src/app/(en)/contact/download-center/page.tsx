import type { Metadata } from "next";
import { getLocalizedAlternates } from "@/i18n/config";
import ContactClient from "../ContactClient";
import { getAvailablePdfFilenames } from "@/lib/downloads";

export const metadata: Metadata = {
  title: "Download Center & Product Datasheets",
  description:
    "Access technical datasheets, product specification briefs, and enterprise documentation for DIHUAVA AI Digital Humans and 3D Hologram Box displays.",
  alternates: getLocalizedAlternates("/contact/download-center"),
  openGraph: {
    title: "Download Center & Product Datasheets | HS Global AI",
    description:
      "Access technical datasheets, product specification briefs, and enterprise documentation for DIHUAVA AI Digital Humans and 3D Hologram Box displays.",
    url: "https://www.hsglobalai.com/contact/download-center",
    siteName: "HS Global AI",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.hsglobalai.com/images/og/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "HS Global AI Technical Datasheets & Download Center",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Download Center & Product Datasheets | HS Global AI",
    description:
      "Access technical datasheets, product specification briefs, and enterprise documentation for DIHUAVA AI Digital Humans and 3D Hologram Box displays.",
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
      "name": "Contact",
      "item": "https://www.hsglobalai.com/contact",
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Download Center",
      "item": "https://www.hsglobalai.com/contact/download-center",
    },
  ],
};

export default function DownloadCenterSubpage() {
  const availablePdfFilenames = getAvailablePdfFilenames();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ContactClient
        defaultTab="downloads"
        availablePdfFilenames={availablePdfFilenames}
      />
    </>
  );
}
