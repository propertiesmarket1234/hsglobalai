import type { Metadata } from "next";
import EventsClient from "./EventsClient";

export const metadata: Metadata = {
  title: "AI Hologram Exhibitions & Live Events",
  description:
    "See HS Global AI's 3D Hologram Boxes and AI Digital Humans at global tradeshows, exhibitions, and brand activations. Book an event hologram showcase.",
  alternates: {
    canonical: "/events",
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
