import type { Metadata } from "next";
import RefundPolicyClient from "./RefundPolicyClient";

export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "Refund policy for DIHUAVA avatar credit packs purchased from HS GLOBAL SG PTE LTD: pricing, 30-day credit expiry, automatic credit returns for failed generations, and why credit packs are non-refundable.",
  alternates: { canonical: "https://www.hsglobalai.com/refund-policy" },
  openGraph: {
    title: "Refund Policy | HS Global AI",
    description:
      "Refund policy for DIHUAVA avatar credit packs: non-refundable, 30-day expiry, automatic credit returns for failed generations.",
    url: "https://www.hsglobalai.com/refund-policy",
    siteName: "HS Global AI",
    type: "website",
  },
};

export default function RefundPolicyPage() {
  return <RefundPolicyClient />;
}
