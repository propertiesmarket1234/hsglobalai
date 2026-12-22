import { notFound } from "next/navigation";
import type { Metadata } from "next";
import RootShell from "@/components/RootShell";
import { createRootMetadata } from "@/lib/rootMetadata";
import { isValidNonDefaultLocale, type Locale } from "@/i18n/config";

export const dynamicParams = false;

export async function generateStaticParams() {
  return [{ lang: "zh" }, { lang: "ru" }, { lang: "es" }, { lang: "fr" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const safeLang: Locale = isValidNonDefaultLocale(lang) ? lang : "en";
  return createRootMetadata(safeLang);
}

export default async function LocalizedRootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;

  if (!isValidNonDefaultLocale(lang)) {
    notFound();
  }

  return <RootShell htmlLang={lang}>{children}</RootShell>;
}
