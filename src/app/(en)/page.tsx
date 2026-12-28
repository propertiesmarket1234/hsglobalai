import type { Metadata } from "next";
import { getLocalizedAlternates } from "@/i18n/config";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  title: {
    absolute: "HS Global AI | Enterprise AI Digital Humans & Holograms",
  },
  description:
    "Deploy 100% offline DIHUAVA AI Digital Humans, 3D Hologram Boxes, and glasses-free Spatial Displays for enterprise customer engagement. Book a demo.",
  alternates: getLocalizedAlternates("/"),
  openGraph: {
    type: "website",
    url: "https://www.hsglobalai.com",
    siteName: "HS Global AI",
    locale: "en_US",
    title: "HS Global AI | Enterprise AI Digital Humans & Holograms",
    description:
      "Deploy 100% offline DIHUAVA AI Digital Humans, 3D Hologram Boxes, and glasses-free Spatial Displays for enterprise customer engagement. Book a demo.",
    images: [
      {
        url: "https://www.hsglobalai.com/images/og/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "HS Global AI — Enterprise AI Digital Humans & 3D Holographic Displays",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HS Global AI | Enterprise AI Digital Humans & Holograms",
    description:
      "Deploy 100% offline DIHUAVA AI Digital Humans, 3D Hologram Boxes, and glasses-free Spatial Displays for enterprise customer engagement. Book a demo.",
    images: ["https://www.hsglobalai.com/images/og/og-default.jpg"],
  },
};

const dihuavaSoftwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": "https://www.hsglobalai.com/products/ai-digital-human#software",
  name: "DIHUAVA",
  alternateName: "DIHUAVA AI Digital Human Platform",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Cross-platform",
  url: "https://www.hsglobalai.com/products/ai-digital-human",
  sameAs: [
    "https://www.g2.com/products/dihuava/reviews"
  ],
  description:
    "DIHUAVA is a proprietary AI Digital Human software platform running 100% offline on-device by default, featuring real-time talking avatars, multilingual speech synthesis across 180+ global languages and 7 Indian regional languages, and local document intelligence RAG.",
  publisher: {
    "@type": "Organization",
    "@id": "https://www.hsglobalai.com/#organization",
  },
  featureList: [
    "100% Offline On-Device Processing by Default",
    "Real-Time Lip-Sync & Conversational Avatars",
    "On-Device Document Intelligence RAG Engine",
    "Multilingual Speech Recognition & Synthesis across 180+ Global Languages",
    "7 Specialized Indian Regional Language Models",
    "CSV-Driven AI Product Catalogue & Interactive Cards",
    "Selfie With Avatar Photo Experience & QR Sharing",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dihuavaSoftwareSchema) }}
      />
      <HomeClient />
    </>
  );
}