import type { Metadata } from "next";
import { getLocalizedAlternates } from "@/i18n/config";
import Script from "next/script";
import { Manrope } from "next/font/google";
import ScrollProgressAndGlow from "@/components/ScrollProgressAndGlow";
import ChatbotWidget from "@/components/ChatbotWidget";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.hsglobalai.com"),

  title: {
    default: "HS Global AI | Enterprise AI Digital Humans & Holographic AI",
    template: "%s | HS Global AI",
  },

  description:
    "HS Global AI builds enterprise AI digital humans, holographic AI assistants, spatial displays and intelligent customer experiences powered by on-device AI.",

  keywords: [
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
  ],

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

  alternates: getLocalizedAlternates("/"),

  openGraph: {
    type: "website",
    url: "https://www.hsglobalai.com/",
    siteName: "HS Global AI",
    title: "HS Global AI | Enterprise AI Digital Humans & Holographic AI",
    description:
      "Enterprise AI digital humans, holographic AI assistants, spatial displays and intelligent customer experiences powered by on-device AI.",
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title: "HS Global AI | Enterprise AI Digital Humans & Holographic AI",
    description:
      "Enterprise AI digital humans, holographic AI assistants, spatial displays and intelligent customer experiences powered by on-device AI.",
  },

  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/logo/hs-global-ai-logo.png", type: "image/png", sizes: "500x500" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/logo/hs-global-ai-logo.png", type: "image/png", sizes: "500x500" },
    ],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://www.hsglobalai.com/#organization",
      "name": "HS Global AI",
      "legalName": "HS GLOBAL SG PTE LTD",
      "url": "https://www.hsglobalai.com",
      "logo": "https://www.hsglobalai.com/logo/hs-global-ai-logo.png",
      "description":
        "HS Global AI provides an interactive AI digital human platform, 3D Hologram Box displays, and spatial displays for enterprise customer engagement.",
      "email": "sales@hsglobalai.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "60 Paya Lebar Road, #07-54, Paya Lebar Square",
        "addressLocality": "Singapore",
        "postalCode": "409051",
        "addressCountry": "SG",
      },
      "location": [
        {
          "@type": "Place",
          "name": "Singapore Headquarters",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "60 Paya Lebar Road, #07-54, Paya Lebar Square",
            "addressLocality": "Singapore",
            "postalCode": "409051",
            "addressCountry": "SG",
          },
        },
        {
          "@type": "Place",
          "name": "HS GLOBAL SG PTE LTD(INDIA)",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Vijayawada",
            "addressLocality": "Andhra Pradesh",
            "postalCode": "520004",
            "addressCountry": "IN",
          },
        },
        {
          "@type": "Place",
          "name": "China Office",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Bao'an District",
            "addressLocality": "Shenzhen",
            "addressRegion": "Guangdong",
            "addressCountry": "CN",
          },
        },
      ],
      "sameAs": [
        "https://www.facebook.com/hsglobalai/",
        "https://x.com/HSGlobalAI",
        "https://www.linkedin.com/company/hs-global-ai/",
        "https://www.instagram.com/hsglobalai/",
        "https://www.youtube.com/@hsglobalai",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.hsglobalai.com/#website",
      "url": "https://www.hsglobalai.com",
      "name": "HS Global AI",
      "publisher": {
        "@id": "https://www.hsglobalai.com/#organization",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const chatlingId = process.env.NEXT_PUBLIC_CHATLING_CHATBOT_ID || "7164847264";

  return (
    <html
      lang="en"
      className={`${manrope.variable} font-sans h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NRR92D9K"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
        (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','GTM-NRR92D9K');
      `,
          }}
        />

        {/* Chatling AI Chatbot Global Integration */}
        {chatlingId && (
          <>
            <Script
              id="chatling-config"
              strategy="beforeInteractive"
              dangerouslySetInnerHTML={{
                __html: `window.chtlConfig = { chatbotId: "${chatlingId}" };`,
              }}
            />
            <Script
              id="chtl-script"
              type="text/javascript"
              src="https://chatling.ai/js/embed.js"
              strategy="afterInteractive"
              data-id={chatlingId}
            />
          </>
        )}

        <ScrollProgressAndGlow />
        {children}

        {/* Existing custom DIHUAVA chatbot preserved as backup (set NEXT_PUBLIC_ENABLE_CUSTOM_CHATBOT=true to re-enable) */}
        {process.env.NEXT_PUBLIC_ENABLE_CUSTOM_CHATBOT === "true" && (
          <ChatbotWidget />
        )}
      </body>
    </html>
  );
}
