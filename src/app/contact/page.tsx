import type { Metadata } from "next";
import ContactClient from "./ContactClient";
import { getAvailablePdfFilenames } from "@/lib/downloads";

export const metadata: Metadata = {
  title: "Contact Sales & Book a Live Demo",
  description:
    "Schedule a live demo with HS Global AI for DIHUAVA offline AI Digital Humans, 3D Hologram Boxes, and Spatial Displays. Request enterprise pricing.",
  alternates: {
    canonical: "/contact",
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
