import DownloadCenterPage, { metadata as baseMetadata } from "@/app/(en)/contact/download-center/page";
import { localizePageMetadata } from "@/i18n/pageMetadata";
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
  return localizePageMetadata(baseMetadata, "downloadCenter", lang);
}

export default DownloadCenterPage;
