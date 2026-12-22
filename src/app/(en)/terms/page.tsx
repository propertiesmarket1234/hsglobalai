import type { Metadata } from "next";
import TermsClient from "./TermsClient";
import { getLocalizedAlternates } from "@/i18n/config";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Review the Terms and Conditions for accessing hsglobalai.com, licensing DIHUAVA software, and purchasing 3D Hologram Box display hardware.",
  alternates: getLocalizedAlternates("/terms"),
  openGraph: {
    title: "Terms & Conditions | HS Global AI",
    description:
      "Review the Terms and Conditions for accessing hsglobalai.com, licensing DIHUAVA software, and purchasing 3D Hologram Box display hardware.",
    url: "https://www.hsglobalai.com/terms",
    siteName: "HS Global AI",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.hsglobalai.com/images/og/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "HS Global AI Terms & Conditions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms & Conditions | HS Global AI",
    description:
      "Review the Terms and Conditions for accessing hsglobalai.com, licensing DIHUAVA software, and purchasing 3D Hologram Box display hardware.",
    images: ["https://www.hsglobalai.com/images/og/og-default.jpg"],
  },
};

export default function TermsPage() {
  return <TermsClient />;
}

