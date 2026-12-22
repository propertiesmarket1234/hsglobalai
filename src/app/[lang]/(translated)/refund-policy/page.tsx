import RefundPolicyPage, { metadata as baseMetadata } from "@/app/(en)/refund-policy/page";
import { getLocalizedAlternates, getOpenGraphLocale } from "@/i18n/config";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return [{ lang: "zh" }, { lang: "ru" }, { lang: "es" }, { lang: "fr" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return {
    ...baseMetadata,
    alternates: getLocalizedAlternates("/refund-policy", lang),
    openGraph: {
      ...baseMetadata.openGraph,
      url: `https://www.hsglobalai.com/${lang}/refund-policy`,
      locale: getOpenGraphLocale(lang),
    },
  };
}

export default RefundPolicyPage;
