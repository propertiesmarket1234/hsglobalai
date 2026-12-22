import { notFound } from "next/navigation";
import type { Metadata } from "next";
import RootShell from "@/components/RootShell";
import { createRootMetadata } from "@/lib/rootMetadata";
import { isValidNonDefaultLocale } from "@/i18n/config";

export const dynamicParams = false;

export async function generateStaticParams() {
  return [{ lang: "zh" }, { lang: "ru" }, { lang: "es" }, { lang: "fr" }];
}

export const metadata: Metadata = {
  ...createRootMetadata("en"),
  robots: {
    index: false,
    follow: true,
    googleBot: {
      index: false,
      follow: true,
    },
  },
};

export default async function UntranslatedLocalizedBlogRootLayout({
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

  // Untranslated /[lang]/blog/[slug] pages render English article body copy,
  // so they declare html lang="en" statically until full translations exist.
  return <RootShell htmlLang="en">{children}</RootShell>;
}
