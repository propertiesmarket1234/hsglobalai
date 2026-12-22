import type { Metadata } from "next";
import SpatialDisplayClient from "./SpatialDisplayClient";
import { getLocalizedAlternates } from "@/i18n/config";

export const metadata: Metadata = {
  title: "Glasses-Free 3D Spatial Display — 4K Panel",
  description:
    "Ultra-slim 6 cm glasses-free 3D Spatial Display in 32\" to 86\" 4K touch panels with naked-eye light-field optics and offline DIHUAVA AI avatars. Book a demo.",
  alternates: getLocalizedAlternates("/products/spatial-display"),
  openGraph: {
    title: "Glasses-Free 3D Spatial Display — 4K Panel | HS Global AI",
    description:
      "Ultra-slim 6 cm glasses-free 3D Spatial Display in 32\" to 86\" 4K touch panels with naked-eye light-field optics and offline DIHUAVA AI avatars. Book a demo.",
    url: "https://www.hsglobalai.com/products/spatial-display",
    siteName: "HS Global AI",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.hsglobalai.com/images/og/og-spatial-display.jpg",
        width: 1200,
        height: 630,
        alt: "Glasses-Free 3D Spatial Display 4K Panel",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Glasses-Free 3D Spatial Display — 4K Panel | HS Global AI",
    description:
      "Ultra-slim 6 cm glasses-free 3D Spatial Display in 32\" to 86\" 4K touch panels with naked-eye light-field optics and offline DIHUAVA AI avatars. Book a demo.",
    images: ["https://www.hsglobalai.com/images/og/og-spatial-display.jpg"],
  },
};

const productJsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  "@id": "https://www.hsglobalai.com/products/spatial-display#product",
  "name": "3D Spatial Display",
  "alternateName": "Glasses-Free 3D AI Display Panel",
  "category": "3D Spatial Display",
  "description":
    "Naked-eye 3D spatial AI displays with 6 cm ultra-slim profile, 4K Ultra HD touch screen, lenticular light-field optics, and DIHUAVA AI integration.",
  "brand": {
    "@type": "Brand",
    "name": "HS Global AI",
  },
  "manufacturer": {
    "@type": "Organization",
    "@id": "https://www.hsglobalai.com/#organization",
  },
  "model": "32-inch, 43-inch, 55-inch, 65-inch, 75-inch, 86-inch 4K Spatial Display",
  "url": "https://www.hsglobalai.com/products/spatial-display",
  "image": "https://www.hsglobalai.com/products/spatial-display/spatial-display.png",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is a Spatial Display?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Spatial Display is a glasses-free 3D display technology that uses spatial optical techniques to present immersive visual depth directly to viewers without requiring 3D glasses or headsets. HS Global AI's Spatial Display seamlessly integrates with DIHUAVA AI Digital Humans for interactive customer and enterprise experiences.",
      },
    },
    {
      "@type": "Question",
      "name": "Is the Spatial Display completely glasses-free?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Spatial Display features lenticular light-field optical technology paired with real-time optical eye tracking to deliver natural stereoscopic 3D depth perception directly to viewer eyes without specialized eyewear or AR/VR headsets.",
      },
    },
    {
      "@type": "Question",
      "name": "What sizes are available for commercial deployment?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Spatial Display is available in six confirmed screen sizes: 32-inch, 43-inch, 55-inch, 65-inch, 75-inch, and 86-inch 4K Ultra HD touch panels.",
      },
    },
    {
      "@type": "Question",
      "name": "How does the DIHUAVA AI software integrate with Spatial Display?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Spatial Display acts as the physical 3D volumetric display hardware layer, while DIHUAVA serves as the AI software intelligence layer. DIHUAVA powers real-time AI Digital Human avatars, speech recognition, local document RAG, and multilingual conversations on the Spatial Display screen.",
      },
    },
    {
      "@type": "Question",
      "name": "What is the key difference between Spatial Display and an AI Hologram Box?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Spatial Display is an ultra-slim 6 cm glasses-free 3D display screen panel using light-field spatial optics. The AI Hologram Box is a 3D glass enclosure showcase designed for life-size 1:1 holographic avatar presentations. Both hardware platforms connect to the DIHUAVA AI software engine.",
      },
    },
    {
      "@type": "Question",
      "name": "Where can Spatial Display be deployed in enterprise settings?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Spatial Display is purpose-built for high-traffic commercial environments including retail luxury showcases, corporate lobbies, hospital wayfinding, educational facilities, hospitality concierge desks, museums, and public exhibitions.",
      },
    },
    {
      "@type": "Question",
      "name": "How do commercial pricing and quotes work for 3D Spatial Displays?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Commercial quotes depend on the selected 4K panel size (32-inch, 43-inch, 55-inch, 65-inch, 75-inch, or 86-inch), wall-mount or freestanding kiosk configuration, and optional DIHUAVA offline AI software licensing. Contact HS Global AI for a project-specific quote or download the Spatial Display datasheet from the Download Center.",
      },
    },
    {
      "@type": "Question",
      "name": "How do I choose between 32-inch, 43-inch, 55-inch, 65-inch, 75-inch, and 86-inch Spatial Display sizes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The 32-inch and 43-inch panels fit countertops, concierge desks, and luxury display cases; the 55-inch and 65-inch sizes suit retail aisles, clinic reception zones, and interactive kiosks; and the 75-inch and 86-inch 4K touch panels deliver large-format spatial visibility for showrooms, lobbies, and exhibitions.",
      },
    },
  ],
};

export default function SpatialDisplayPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <SpatialDisplayClient />
    </>
  );
}

