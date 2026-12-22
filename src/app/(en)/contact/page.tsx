import type { Metadata } from "next";
import { getLocalizedAlternates } from "@/i18n/config";
import ContactClient from "./ContactClient";
import { getAvailablePdfFilenames } from "@/lib/downloads";

export const metadata: Metadata = {
  title: "Contact Sales & Book a Live Demo",
  description:
    "Schedule a live demo with HS Global AI for DIHUAVA offline AI Digital Humans, 3D Hologram Boxes, and Spatial Displays. Request enterprise pricing.",
  alternates: getLocalizedAlternates("/contact"),
  openGraph: {
    title: "Contact Sales & Book a Live Demo | HS Global AI",
    description:
      "Schedule a live demo with HS Global AI for DIHUAVA offline AI Digital Humans, 3D Hologram Boxes, and Spatial Displays. Request enterprise pricing.",
    url: "https://www.hsglobalai.com/contact",
    siteName: "HS Global AI",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.hsglobalai.com/images/og/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Contact HS Global AI Sales & Book a Live Demo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Sales & Book a Live Demo | HS Global AI",
    description:
      "Schedule a live demo with HS Global AI for DIHUAVA offline AI Digital Humans, 3D Hologram Boxes, and Spatial Displays. Request enterprise pricing.",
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
  ],
};

export default function ContactPage() {
  const availablePdfFilenames = getAvailablePdfFilenames();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ContactClient
        defaultTab="contact"
        availablePdfFilenames={availablePdfFilenames}
      />
    </>
  );
}
