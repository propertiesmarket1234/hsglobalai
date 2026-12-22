import BlogPostPage, { generateMetadata as baseGenerateMetadata } from "@/app/(en)/blog/[slug]/page";
import { blogPosts } from "@/data/blogPosts";
import type { Metadata } from "next";

export async function generateStaticParams() {
  const langs = ["zh", "ru", "es", "fr"];
  const params: { lang: string; slug: string }[] = [];

  for (const lang of langs) {
    for (const post of blogPosts) {
      params.push({ lang, slug: post.slug });
    }
  }

  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const baseMeta = await baseGenerateMetadata({
    params: Promise.resolve({ slug: resolvedParams.slug }),
  });
  const localizedUrl = `https://www.hsglobalai.com/${resolvedParams.lang}/blog/${resolvedParams.slug}`;

  // Untranslated localized blog pages currently serve English article copy:
  // keep self-referencing canonical, omit fake hreflang links, and apply noindex
  // until full native-language article translations are published.
  return {
    ...baseMeta,
    robots: {
      index: false,
      follow: true,
      googleBot: {
        index: false,
        follow: true,
      },
    },
    alternates: {
      canonical: localizedUrl,
    },
    openGraph: {
      ...baseMeta.openGraph,
      url: localizedUrl,
      locale: "en_US",
    },
  };
}

export default BlogPostPage;
