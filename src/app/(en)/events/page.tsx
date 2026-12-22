import type { Metadata } from "next";
import { getLocalizedAlternates } from "@/i18n/config";
import EventsClient from "./EventsClient";

export const metadata: Metadata = {
  title: "AI Hologram Exhibitions & Live Events",
  description:
    "See HS Global AI's 3D Hologram Boxes and AI Digital Humans at global tradeshows, exhibitions, and brand activations. Book an event hologram showcase.",
  alternates: getLocalizedAlternates("/events"),
  openGraph: {
    title: "AI Hologram Exhibitions & Live Events | HS Global AI",
    description:
      "See HS Global AI's 3D Hologram Boxes and AI Digital Humans at global tradeshows, exhibitions, and brand activations. Book an event hologram showcase.",
    url: "https://www.hsglobalai.com/events",
    siteName: "HS Global AI",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.hsglobalai.com/images/og/og-hologram-box.jpg",
        width: 1200,
        height: 630,
        alt: "HS Global AI Hologram Box Live Exhibitions & Tradeshows",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Hologram Exhibitions & Live Events | HS Global AI",
    description:
      "See HS Global AI's 3D Hologram Boxes and AI Digital Humans at global tradeshows, exhibitions, and brand activations. Book an event hologram showcase.",
    images: ["https://www.hsglobalai.com/images/og/og-hologram-box.jpg"],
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
      "name": "Events",
      "item": "https://www.hsglobalai.com/events",
    },
  ],
};

export default function EventsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <EventsClient />
    </>
  );
}
