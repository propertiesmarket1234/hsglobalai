import BlogPage, { metadata as baseMetadata } from "@/app/(en)/blog/page";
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
  return localizePageMetadata(baseMetadata, "blog", lang);
}

export default BlogPage;
