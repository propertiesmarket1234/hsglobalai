import type { Metadata } from "next";
import { getLocalizedAlternates } from "@/i18n/config";
import ProductsClient from "./ProductsClient";

export const metadata: Metadata = {
  title: "AI Digital Humans & 3D Display Products",
  description:
    "Explore HS Global AI products: DIHUAVA AI Digital Human platform, 3D Hologram Box displays, and naked-eye spatial AI displays for enterprise deployment.",
  alternates: getLocalizedAlternates("/products"),
  openGraph: {
    title: "AI Digital Humans & 3D Display Products | HS Global AI",
    description:
      "Explore HS Global AI products: DIHUAVA AI Digital Human platform, 3D Hologram Box displays, and naked-eye spatial AI displays for enterprise deployment.",
    url: "https://www.hsglobalai.com/products",
    siteName: "HS Global AI",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.hsglobalai.com/images/og/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "HS Global AI Product Portfolio — DIHUAVA, AI Hologram Box & 3D Spatial Display",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Digital Humans & 3D Display Products | HS Global AI",
    description:
      "Explore HS Global AI products: DIHUAVA AI Digital Human platform, 3D Hologram Box displays, and naked-eye spatial AI displays for enterprise deployment.",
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
      "name": "Products",
      "item": "https://www.hsglobalai.com/products",
    },
  ],
};

const itemListJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "HS Global AI Product Portfolio",
  "description": "Enterprise AI Digital Humans, 3D Hologram Box displays, and naked-eye spatial AI displays.",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "DIHUAVA AI Digital Human Platform",
      "url": "https://www.hsglobalai.com/products/ai-digital-human",
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "3D AI Holographic Display",
      "url": "https://www.hsglobalai.com/products/holographic-display",
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Glasses-Free 3D Spatial Display",
      "url": "https://www.hsglobalai.com/products/spatial-display",
    },
    {
      "@type": "ListItem",
      "position": 4,
      "name": "Virtual Try-On — Active R&D",
      "url": "https://www.hsglobalai.com/blog/what-is-virtual-try-on-technology",
    },
  ],
};

export default function ProductsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <ProductsClient />
    </>
  );
}