import IndustriesPage, { metadata as baseMetadata } from "@/app/(en)/industries/page";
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
    alternates: getLocalizedAlternates("/industries", lang),
    openGraph: {
      ...baseMetadata.openGraph,
      url: `https://www.hsglobalai.com/${lang}/industries`,
      locale: getOpenGraphLocale(lang),
    },
  };
}

export default IndustriesPage;
