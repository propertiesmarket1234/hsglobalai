import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import { ArrowRight, BookOpen, Sparkles, ChevronLeft } from "lucide-react";
import { blogPosts } from "@/data/blogPosts";
import { getDictionary } from "@/i18n/getDictionary";
import { Locale, nonDefaultLocales, getLocalizedPath } from "@/i18n/config";
import { LOCALIZED_ARTICLES } from "@/components/LatestInsights";

const RELATED_BLOG_SLUGS: Record<string, string[]> = {
  "ai-business-automation": ["ai-for-business", "edge-ai-vs-cloud-ai", "why-100-offline-ai"],
  "edge-ai-vs-cloud-ai": ["why-100-offline-ai", "ai-business-automation", "ai-digital-human-fleet-management"],
  "ai-for-business": ["what-is-a-digital-human-avatar", "ai-business-automation", "how-ai-in-retail"],
  "ai-product-catalogue": ["how-ai-in-retail", "what-is-virtual-try-on-technology", "what-is-a-digital-human-avatar"],
  "multilingual-ai": ["ai-digital-human-fleet-management", "ai-for-business", "why-100-offline-ai"],
  "how-ai-in-retail": ["ai-product-catalogue", "what-is-virtual-try-on-technology", "what-is-a-digital-human-avatar"],
  "why-100-offline-ai": ["edge-ai-vs-cloud-ai", "ai-patient-triage-healthcare-guidance", "ai-digital-human-fleet-management"],
  "what-is-a-digital-human-avatar": ["ai-for-business", "how-ai-in-retail", "why-100-offline-ai"],
  "ai-patient-triage-healthcare-guidance": ["why-100-offline-ai", "multilingual-ai", "what-is-a-digital-human-avatar"],
  "what-is-virtual-try-on-technology": ["how-ai-in-retail", "ai-product-catalogue", "what-is-a-digital-human-avatar"],
  "ai-digital-human-fleet-management": ["why-100-offline-ai", "edge-ai-vs-cloud-ai", "multilingual-ai"],
};

export const dynamicParams = true;

interface BlogPageProps {
  params: Promise<{
    lang?: string;
    slug: string;
  }>;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => String(item.slug).trim() === String(slug).trim());

  const baseUrl = "https://www.hsglobalai.com";

  if (!post) {
    return {
      title: "Article Not Found",
      description: "The requested blog article could not be found.",
      alternates: {
        canonical: `${baseUrl}/blog/${slug}`,
      },
    };
  }

  const articleUrl = `${baseUrl}/blog/${post.slug}`;
  const bannerImageUrl = post.bannerImage.startsWith("http")
    ? post.bannerImage
    : `${baseUrl}${post.bannerImage.startsWith("/") ? "" : "/"}${post.bannerImage}`;
  const seoTitle = post.metaTitle || post.title;
  const seoDescription = post.metaDescription || post.snippet;

  return {
    title: seoTitle,
    description: seoDescription,
    keywords: post.tags,
    alternates: {
      canonical: articleUrl,
    },
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      type: "article",
      url: articleUrl,
      images: [
        {
          url: bannerImageUrl,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: seoDescription,
      images: [bannerImageUrl],
    },
  };
}

/** Helper function to parse bold (**text**), italic (*text*), and nested inline links ([text](url)) */
function renderFormattedText(
  text: string,
  lPath: (p: string) => string,
  keyPrefix = "md",
): ReactNode {
  const tokenRegex = /(\*\*[\s\S]*?\*\*|\[[^\]]+\]\([^)]+\)|\*[^*\s][^*]*?\*)/g;
  const result: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let tokenIdx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      result.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    const key = `${keyPrefix}-${tokenIdx++}`;

    if (token.startsWith("**") && token.endsWith("**") && token.length >= 4) {
      const inner = token.slice(2, -2);
      result.push(
        <strong key={key} className="font-semibold text-[var(--lp-ink)]">
          {renderFormattedText(inner, lPath, `${key}-b`)}
        </strong>,
      );
    } else if (token.startsWith("[") && token.endsWith(")")) {
      const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (linkMatch) {
        const [, linkText, linkHref] = linkMatch;
        const resolvedHref =
          linkHref.startsWith("http://") ||
          linkHref.startsWith("https://") ||
          linkHref.startsWith("mailto:")
            ? linkHref
            : lPath(linkHref);
        result.push(
          <Link
            key={key}
            href={resolvedHref}
            className="text-[var(--lp-accent)] hover:underline font-semibold transition-colors"
          >
            {renderFormattedText(linkText, lPath, `${key}-l`)}
          </Link>,
        );
      } else {
        result.push(token);
      }
    } else if (token.startsWith("*") && token.endsWith("*") && token.length >= 2) {
      const inner = token.slice(1, -1);
      result.push(
        <em key={key} className="italic">
          {renderFormattedText(inner, lPath, `${key}-i`)}
        </em>,
      );
    } else {
      result.push(token);
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    result.push(text.slice(lastIndex));
  }

  return result.length === 1 ? result[0] : result;
}

export default async function BlogPostPage({ params }: BlogPageProps) {
  const { lang, slug } = await params;
  const currentLocale: Locale =
    lang && (nonDefaultLocales as readonly string[]).includes(lang)
      ? (lang as Locale)
      : "en";
  const dict = getDictionary(currentLocale);
  const bPage = dict.blogPage;

  const lPath = (path: string) => getLocalizedPath(path, currentLocale);

  const post = blogPosts.find(
    (item) => String(item.slug).trim() === String(slug).trim()
  );

  const artLoc = post
    ? (LOCALIZED_ARTICLES[currentLocale] && LOCALIZED_ARTICLES[currentLocale][post.id]) || {
        category: post.category,
        title: post.title,
        snippet: post.snippet,
        readTime: post.readTime,
        tag: post.tags[0] || post.category,
      }
    : null;

  if (!post) {
    return (
      <main className="min-h-screen bg-[var(--lp-bg)] text-[var(--lp-ink)] flex flex-col items-center justify-center p-6">
        <div className="text-center max-w-md border border-[var(--lp-line)] rounded-[28px] p-10 bg-[var(--lp-card)] shadow-xs">
          <BookOpen className="h-12 w-12 text-[var(--lp-muted)] mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-[var(--lp-ink)]">{bPage.notFoundTitle || "Article Not Found"}</h1>
          <p className="mt-2 text-sm text-[var(--lp-ink-2)]">
            {bPage.notFoundDesc || "No article matches the requested URL:"} <code className="text-[var(--lp-accent)]">{slug}</code>
          </p>
          <Link
            href={lPath("/blog")}
            className="mt-6 inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[var(--lp-ink)] px-5 text-xs sm:text-[14px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_1px_2px_rgba(17,17,19,0.24)] transition-all hover:bg-[#2A2A2F] active:scale-[0.98] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>{(bPage.backToHub || "Back to Blog Hub").replace(/^[←\s]+/, "")}</span>
          </Link>
        </div>
      </main>
    );
  }

  // Find topically related articles (excluding current post)
  const preferredSlugs = RELATED_BLOG_SLUGS[post.slug] || [];
  const preferredPosts = preferredSlugs
    .map((s) => blogPosts.find((p) => p.slug === s && p.slug !== post.slug))
    .filter((p): p is (typeof blogPosts)[number] => Boolean(p));
  const relatedPosts =
    preferredPosts.length >= 3
      ? preferredPosts.slice(0, 3)
      : [
          ...preferredPosts,
          ...blogPosts.filter(
            (p) => p.slug !== post.slug && !preferredPosts.some((sel) => sel.slug === p.slug)
          ),
        ].slice(0, 3);

  // Structured Data (JSON-LD) for Search Engine Indexing
  const baseUrl = "https://www.hsglobalai.com";
  const articleUrl = `${baseUrl}/blog/${post.slug}`;
  const bannerImageUrl = post.bannerImage.startsWith("http")
    ? post.bannerImage
    : `${baseUrl}${post.bannerImage.startsWith("/") ? "" : "/"}${post.bannerImage}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    url: articleUrl,
    headline: post.title,
    description: post.snippet,
    image: bannerImageUrl,
    datePublished: post.date,
    dateModified: post.date,
    author: {
      "@type": "Organization",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: "HS Global AI",
      logo: {
        "@type": "ImageObject",
        url: `${baseUrl}/logo/hs-global-ai-logo.png`,
      },
    },
    keywords: post.tags.join(", "),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.hsglobalai.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: "https://www.hsglobalai.com/blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `https://www.hsglobalai.com/blog/${post.slug}`,
      },
    ],
  };

  const rawContentBlocks = post.content.replace(/\r\n/g, "\n").split("\n\n");

  // Extract genuine FAQ items strictly from inside the "## Frequently Asked Questions" section
  const faqSectionStart = rawContentBlocks.findIndex((b) =>
    /^##\s+Frequently Asked Questions/i.test(b.trim())
  );
  const faqSectionBlocks: string[] = [];
  if (faqSectionStart >= 0) {
    for (let i = faqSectionStart + 1; i < rawContentBlocks.length; i++) {
      const trimmed = rawContentBlocks[i].trim();
      if (trimmed.startsWith("## ")) break;
      faqSectionBlocks.push(rawContentBlocks[i]);
    }
  }

  const faqItems = faqSectionBlocks
    .filter((b) => b.trim().startsWith("### ") && b.trim().includes("\n"))
    .map((b) => {
      const fullContent = b.trim().replace(/^###\s+/, "").trim();
      const lines = fullContent.split("\n").map((l) => l.trim()).filter(Boolean);
      const question = lines[0].replace(/\*\*/g, "").replace(/^Q:\s*/i, "").trim();
      const answer = lines.slice(1).join(" ").replace(/\*\*/g, "").replace(/\[(.*?)\]\(.*?\)/g, "$1").trim();
      return { question, answer };
    });

  // Separate single-newline heading+body blocks so heading styling and Markdown link parsing apply independently
  const contentBlocks = rawContentBlocks.flatMap((block) => {
    const t = block.trim();
    if (/^#{2,4}\s/.test(t) && t.includes("\n")) {
      const firstNl = t.indexOf("\n");
      return [t.slice(0, firstNl).trim(), t.slice(firstNl + 1).trim()];
    }
    return [block];
  });

  const faqSchema =
    faqItems.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqItems.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: item.answer,
            },
          })),
        }
      : null;

  return (
    <main className="min-h-screen bg-[var(--lp-bg)] text-[var(--lp-ink)] selection:bg-[var(--lp-accent)] selection:text-white">
      {/* Inject JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <Header />

      {/* ARTICLE HERO BANNER */}
      <section className="relative bg-white pt-28 pb-16 md:pt-36 md:pb-20 px-4 sm:px-6 border-b border-[var(--lp-line)]">
        <div className="relative mx-auto max-w-4xl">
          {/* Breadcrumb Navigation */}
          <div className="flex items-center gap-2 text-xs text-[var(--lp-muted)] mb-6">
            <Link href={lPath("/blog")} className="hover:text-[var(--lp-ink)] transition-colors">
              {bPage.breadcrumbHub || "Blog Hub"}
            </Link>
            <span>/</span>
            <span className="text-[var(--lp-ink)] font-semibold">{artLoc?.category || post.category}</span>
          </div>

          {/* Category Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--lp-line)] bg-[var(--lp-tile)] px-3.5 py-1.5 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--lp-accent)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--lp-accent)]" />
            </span>
            <span className="text-[12px] font-semibold uppercase tracking-wider text-[var(--lp-ink-2)]">
              {artLoc?.category || post.category}
            </span>
          </div>

          {/* H1 Title */}
          <h1 className="text-3xl font-semibold tracking-[-0.03em] text-[var(--lp-ink)] sm:text-5xl lg:text-[54px] leading-[1.12]">
            {artLoc?.title || post.title}
          </h1>

          {/* Metadata Bar */}
          <div className="mt-8 flex flex-wrap items-center gap-4 text-xs text-[var(--lp-muted)] border-y border-[var(--lp-line)] py-4">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-[var(--lp-ink)]">{post.author}</span>
            </div>
            <span>•</span>
            <time className="">{post.date}</time>
            <span>•</span>
            <span className="text-[var(--lp-ink)]">{artLoc?.readTime || post.readTime}</span>
          </div>

          {/* Hero Banner Image */}
          {post.bannerImage && (
            <div className="mt-10 mx-auto max-w-4xl w-full overflow-hidden rounded-[24px] border border-[var(--lp-line)] relative aspect-[16/9] shadow-xs bg-white">
              <Image
                src={post.bannerImage}
                alt={post.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
              />
            </div>
          )}
        </div>
      </section>

      {/* ARTICLE CONTENT CONTAINER */}
      <section className="relative bg-[var(--lp-bg)] px-4 py-16 sm:py-20 sm:px-6 border-b border-[var(--lp-line)]">
        <article className="mx-auto max-w-3xl leading-[1.75] text-[var(--lp-ink-2)]">
          {contentBlocks.map((block, idx) => {
            const trimmed = block.trim();

            // 1. EXECUTIVE SUMMARY & KEY TAKEAWAYS CALLOUT BOX
            if (trimmed.startsWith("> Executive Summary") || trimmed.startsWith("> ")) {
              const lines = trimmed
                .split("\n")
                .map((l) => l.replace(/^>\s*/, "").trim())
                .filter((l) => l.startsWith("- ") || (l.length > 0 && !l.toLowerCase().includes("executive summary")));
              return (
                <div
                  key={idx}
                  className="my-10 rounded-[28px] border border-[var(--lp-line)] bg-[var(--lp-card)] p-6 md:p-8 shadow-xs relative overflow-hidden"
                >
                  <div className="flex items-center gap-2.5 text-[var(--lp-ink)] font-bold text-base mb-4 border-b border-[var(--lp-line)] pb-3">
                    <Sparkles className="w-5 h-5 text-[var(--lp-accent)]" />
                    <span>{bPage.keyTakeawaysTitle || "Key Takeaways & Executive Summary"}</span>
                  </div>
                  <ul className="space-y-3 text-sm md:text-base text-[var(--lp-ink-2)]">
                    {lines.map((line, lIdx) => {
                      return (
                        <li key={lIdx} className="flex items-start gap-3">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--lp-accent)]" />
                          <span>{renderFormattedText(line.replace(/^-\s*/, ""), lPath)}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            }

            // 2. MID-ARTICLE CTA CARD TRIGGER
            if (trimmed === "[CTA_CARD_INLINE]") {
              return (
                <div
                  key={idx}
                  className="my-12 rounded-[28px] border border-[var(--lp-line)] bg-[var(--lp-tile)] p-8 md:p-10 text-center shadow-xs relative overflow-hidden"
                >
                  <div className="relative z-10">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[var(--lp-line)] bg-[var(--lp-card)] px-3.5 py-1 text-xs font-semibold text-[var(--lp-ink)] mb-4">
                      <Sparkles className="w-3.5 h-3.5 text-[var(--lp-accent)]" />
                      {bPage.inlineCtaBadge || "Interactive Avatar Architecture"}
                    </span>

                    <h3 className="text-2xl md:text-3xl font-bold text-[var(--lp-ink)] tracking-tight">
                      {bPage.inlineCtaHeading || "Elevate Your Enterprise with On-Device Digital Humans"}
                    </h3>

                    <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[var(--lp-ink-2)]">
                      {bPage.inlineCtaDesc ||
                        "Experience low-latency voice dialogue and 100% data privacy on your physical hardware. Book a live walkthrough with our enterprise AI engineering team."}
                    </p>

                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                      <Link
                        href={lPath("/contact")}
                        className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[var(--lp-ink)] px-5 text-xs sm:text-[14px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_1px_2px_rgba(17,17,19,0.24)] transition-all hover:bg-[#2A2A2F] active:scale-[0.98] cursor-pointer"
                      >
                        <span>{bPage.inlineCtaBtn1 || "Schedule Live Hologram Demo"}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>

                      <Link
                        href={lPath("/contact/download-center")}
                        className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-[var(--lp-line)] bg-[var(--lp-card)] px-5 text-xs sm:text-[14px] font-semibold text-[var(--lp-ink)] shadow-xs transition-all hover:bg-[var(--lp-tile)] active:scale-[0.98] cursor-pointer"
                      >
                        <span>{bPage.inlineCtaBtn2 || "Request Technical Specs"}</span>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            }

            // 3. BOTTOM CONVERSION CTA BLOCK TRIGGER
            if (trimmed === "[CTA_BLOCK_BOTTOM]") {
              return (
                <div
                  key={idx}
                  className="my-12 rounded-[28px] border border-[var(--lp-line)] bg-[var(--lp-card)] p-8 md:p-12 text-center shadow-xs relative overflow-hidden"
                >
                  <div className="relative z-10">
                    <h3 className="text-2xl md:text-4xl font-bold text-[var(--lp-ink)] tracking-tight">
                      {bPage.bottomCtaHeading || "Ready to Transform Your Enterprise Operations?"}
                    </h3>

                    <p className="mx-auto mt-4 max-w-2xl text-base text-[var(--lp-ink-2)] leading-relaxed">
                      {bPage.bottomCtaDesc ||
                        "Join industry leaders deploying DIHUAVA AI Digital Humans for 24/7 autonomous customer reception, knowledge access, and interactive retail."}
                    </p>

                    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                      <Link
                        href={lPath("/contact")}
                        className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[var(--lp-ink)] px-6 text-sm sm:text-[15px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_1px_2px_rgba(17,17,19,0.24)] transition-all hover:bg-[#2A2A2F] active:scale-[0.98] cursor-pointer"
                      >
                        <span>{bPage.bottomCtaBtn1 || "Book a 1-on-1 Strategy Call"}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>

                      <Link
                        href={lPath("/products")}
                        className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[var(--lp-line)] bg-white px-6 text-sm sm:text-[15px] font-semibold text-[var(--lp-ink)] shadow-xs transition-all hover:bg-[var(--lp-tile)] active:scale-[0.98] cursor-pointer"
                      >
                        <span>{bPage.bottomCtaBtn2 || "Explore Hardware Solutions"}</span>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            }

            // 4. H2 HEADINGS
            if (trimmed.startsWith("## ")) {
              const titleText = trimmed.replace("## ", "");
              return (
                <h2
                  key={idx}
                  className="mt-12 mb-5 text-2xl md:text-3xl font-bold tracking-tight text-[var(--lp-ink)] border-l-4 border-[var(--lp-accent)] pl-4 py-1"
                >
                  {renderFormattedText(titleText, lPath)}
                </h2>
              );
            }

            // 5. H3 HEADINGS
            if (trimmed.startsWith("### ")) {
              const titleText = trimmed.replace("### ", "");
              return (
                <h3
                  key={idx}
                  className="mt-8 mb-3 text-xl font-bold text-[var(--lp-ink)]"
                >
                  {renderFormattedText(titleText, lPath)}
                </h3>
              );
            }

            // 6. H4 HEADINGS
            if (trimmed.startsWith("#### ")) {
              const titleText = trimmed.replace("#### ", "");
              return (
                <h4
                  key={idx}
                  className="mt-6 mb-2 text-base font-semibold text-[var(--lp-ink)]"
                >
                  {renderFormattedText(titleText, lPath)}
                </h4>
              );
            }

            // 7. HORIZONTAL DIVIDERS
            if (trimmed === "---") {
              return <hr key={idx} className="my-8 border-[var(--lp-line)]" />;
            }

            // 7b. INLINE ARTICLE IMAGES: ![alt](url)
            if (trimmed.startsWith("![") && trimmed.includes("](") && trimmed.endsWith(")")) {
              const alt = trimmed.substring(2, trimmed.indexOf("]("));
              const src = trimmed.substring(trimmed.indexOf("](") + 2, trimmed.length - 1);
              return (
                <figure key={idx} className="my-10 overflow-hidden rounded-[24px] border border-[var(--lp-line)] bg-[var(--lp-card)] shadow-xs">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--lp-tile)]">
                    <Image
                      src={src}
                      alt={alt}
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 800px"
                      className="object-contain"
                    />
                  </div>
                  {alt && (
                    <figcaption className="px-4 py-3 text-center text-xs font-medium text-[var(--lp-muted)] border-t border-[var(--lp-line)] bg-[var(--lp-tile)]/50">
                      {alt}
                    </figcaption>
                  )}
                </figure>
              );
            }

            // 8. TABLES
            if (trimmed.startsWith("|")) {
              const rows = trimmed.split("\n");
              return (
                <div key={idx} className="my-8 overflow-x-auto rounded-[20px] border border-[var(--lp-line)] bg-[var(--lp-card)] shadow-xs">
                  <table className="w-full text-left text-xs">
                    <thead>
                      {rows.slice(0, 1).map((row, rIdx) => {
                        const cols = row.split("|").filter((c) => c.trim() !== "");
                        return (
                          <tr key={rIdx} className="border-b border-[var(--lp-line)] bg-[var(--lp-tile)] font-bold text-[var(--lp-ink)]">
                            {cols.map((col, cIdx) => (
                              <th key={cIdx} className="py-3.5 px-4">
                                {col.replace(/\*\*/g, "").trim()}
                              </th>
                            ))}
                          </tr>
                        );
                      })}
                    </thead>
                    <tbody className="divide-y divide-[var(--lp-line)]">
                      {rows.slice(2).map((row, rIdx) => {
                        const cols = row.split("|").filter((c) => c.trim() !== "");
                        return (
                          <tr key={rIdx} className="hover:bg-[var(--lp-tile)]/50 transition-colors">
                            {cols.map((col, cIdx) => (
                              <td key={cIdx} className="py-3.5 px-4 text-[var(--lp-ink-2)]">
                                {renderFormattedText(col.trim(), lPath)}
                              </td>
                            ))}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              );
            }

            // 9. BULLET LISTS
            if (trimmed.includes("\n- ") || trimmed.startsWith("- ")) {
              const lines = trimmed.split("\n");
              return (
                <ul key={idx} className="my-6 space-y-2.5 pl-2">
                  {lines.map((line, lIdx) => {
                    if (line.startsWith("- ")) {
                      const cleanText = line.replace("- ", "");
                      return (
                        <li key={lIdx} className="flex items-start gap-2.5 text-[var(--lp-ink-2)] text-base">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--lp-accent)]" />
                          <span>{renderFormattedText(cleanText, lPath)}</span>
                        </li>
                      );
                    }
                    return (
                      <p key={lIdx} className="text-[var(--lp-ink)] mb-2 text-base">
                        {renderFormattedText(line, lPath)}
                      </p>
                    );
                  })}
                </ul>
              );
            }

            // 10. STANDALONE CTA BUTTON PARAGRAPHS
            if (trimmed.startsWith("[") && trimmed.endsWith(")") && !trimmed.includes("\n") && trimmed.split("](").length === 2) {
              const linkText = trimmed.substring(1, trimmed.indexOf("]("));
              const linkHref = trimmed.substring(trimmed.indexOf("](") + 2, trimmed.length - 1);

              return (
                <div key={idx} className="my-8 rounded-2xl border border-[var(--lp-line)] bg-[var(--lp-tile)] p-6 text-center">
                  <Link
                    href={lPath(linkHref)}
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[var(--lp-ink)] px-5 text-xs sm:text-[14px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_1px_2px_rgba(17,17,19,0.24)] transition-all hover:bg-[#2A2A2F] active:scale-[0.98] cursor-pointer"
                  >
                    <span>{linkText}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              );
            }

            // 11. REGULAR PARAGRAPHS
            return (
              <p key={idx} className="mb-5 text-base leading-relaxed text-[var(--lp-ink-2)]">
                {renderFormattedText(trimmed, lPath)}
              </p>
            );
          })}

          {/* TAGS FOOTER */}
          <div className="mt-14 pt-6 border-t border-[var(--lp-line)] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-[var(--lp-muted)] mr-1">{bPage.tagsLabel || "Tags:"}</span>
              {post.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-[var(--lp-line)] bg-[var(--lp-tile)] px-3 py-0.5 text-xs text-[var(--lp-ink-2)]"
                >
                  #{t}
                </span>
              ))}
            </div>

            <Link
              href={lPath("/blog")}
              className="text-xs font-semibold text-[var(--lp-ink)] hover:text-[var(--lp-accent)] transition-colors inline-flex items-center gap-1.5"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>{(bPage.backToKnowledgeHub || "Back to Knowledge Hub").replace(/^[←\s]+/, "")}</span>
            </Link>
          </div>
        </article>

        {/* RELATED ARTICLES SECTION */}
        {relatedPosts.length > 0 && (
          <div className="mx-auto max-w-[1200px] mt-20 pt-14 border-t border-[var(--lp-line)]">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-bold text-[var(--lp-ink)]">
                {bPage.relatedArticlesTitle || "Related Articles"}
              </h3>
              <Link
                href={lPath("/blog")}
                className="text-xs font-semibold text-[var(--lp-ink)] hover:text-[var(--lp-accent)] transition-colors inline-flex items-center gap-1.5"
              >
                <span>{(bPage.viewAllArticles || "View All Articles").replace(/[\s→]+$/, "")}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {relatedPosts.map((rel) => {
                const relLoc = (LOCALIZED_ARTICLES[currentLocale] && LOCALIZED_ARTICLES[currentLocale][rel.id]) || {
                  category: rel.category,
                  title: rel.title,
                  snippet: rel.snippet,
                  readTime: rel.readTime,
                };
                return (
                  <Link
                    key={rel.id}
                    href={lPath(`/blog/${rel.slug}`)}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-[var(--lp-line)] bg-[var(--lp-card)] p-6 shadow-xs hover:shadow-md transition-all"
                  >
                    <div>
                      <span className="text-[11px] font-semibold text-[var(--lp-accent)] uppercase tracking-wider">
                        {relLoc.category}
                      </span>
                      <h4 className="mt-2 text-base font-bold text-[var(--lp-ink)] group-hover:text-[var(--lp-accent)] transition-colors line-clamp-2">
                        {relLoc.title}
                      </h4>
                      <p className="mt-2 text-xs text-[var(--lp-ink-2)] line-clamp-2 leading-relaxed">
                        {relLoc.snippet}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-[var(--lp-line)] flex items-center justify-between text-xs text-[var(--lp-muted)]">
                      <span className="">{relLoc.readTime}</span>
                      <span className="text-[var(--lp-ink)] font-semibold group-hover:text-[var(--lp-accent)] group-hover:translate-x-1 transition-all inline-flex items-center gap-1">
                        <span>{bPage.readShort || "Read"}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </section>

      <CTA />
      <Footer />
    </main>
  );
}