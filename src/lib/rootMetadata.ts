import type { Metadata } from "next";
import { getLocalizedAlternates, getOpenGraphLocale, type Locale } from "@/i18n/config";

export const SITE_BASE_URL = "https://www.hsglobalai.com";

export const DEFAULT_OG_IMAGE = {
  url: `${SITE_BASE_URL}/images/og/og-default.jpg`,
  width: 1200,
  height: 630,
  alt: "HS Global AI — Enterprise AI Digital Humans & 3D Holographic Displays",
};

const SHARED_KEYWORDS = [
  "HS Global AI",
  "AI Digital Humans",
  "AI Digital Human",
  "Holographic AI",
  "AI Hologram",
  "AI Hologram Box",
  "Enterprise AI",
  "On-Device AI",
  "AI Virtual Assistant",
  "Spatial Display",
  "Virtual Try-On",
  "Conversational AI",
];

const SHARED_ICONS: Metadata["icons"] = {
  icon: [
    { url: "/favicon.ico", sizes: "any" },
    { url: "/logo/hs-global-ai-logo.png", type: "image/png", sizes: "500x500" },
  ],
  shortcut: "/favicon.ico",
  apple: [
    { url: "/logo/hs-global-ai-logo.png", type: "image/png", sizes: "500x500" },
  ],
};

export function createRootMetadata(lang: Locale = "en"): Metadata {
  return {
    metadataBase: new URL(SITE_BASE_URL),

    title: {
      default: "HS Global AI | Enterprise AI Digital Humans & Holographic AI",
      template: "%s | HS Global AI",
    },

    description:
      "HS Global AI builds enterprise AI digital humans, holographic AI assistants, spatial displays and intelligent customer experiences powered by on-device AI.",

    keywords: SHARED_KEYWORDS,

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },

    alternates: getLocalizedAlternates("/", lang === "en" ? undefined : lang),

    openGraph: {
      type: "website",
      siteName: "HS Global AI",
      title: "HS Global AI | Enterprise AI Digital Humans & Holographic AI",
      description:
        "Enterprise AI digital humans, holographic AI assistants, spatial displays and intelligent customer experiences powered by on-device AI.",
      locale: getOpenGraphLocale(lang),
      images: [DEFAULT_OG_IMAGE],
    },

    twitter: {
      card: "summary_large_image",
      title: "HS Global AI | Enterprise AI Digital Humans & Holographic AI",
      description:
        "Enterprise AI digital humans, holographic AI assistants, spatial displays and intelligent customer experiences powered by on-device AI.",
      images: [DEFAULT_OG_IMAGE.url],
    },

    icons: SHARED_ICONS,
  };
}
