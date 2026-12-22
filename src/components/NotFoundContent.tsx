import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRight, Home, Layers, BookOpen, Mail } from "lucide-react";

export default function NotFoundContent() {
  return (
    <main className="min-h-screen flex flex-col bg-[var(--lp-bg)] text-[var(--lp-ink)]">
      <Header />

      <section className="flex-1 flex items-center justify-center px-4 py-28 sm:px-6 md:py-36 border-b border-[var(--lp-line)]">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--lp-line)] bg-[var(--lp-tile)] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--lp-accent-ink)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--lp-accent)]" />
            Error 404
          </span>

          <h1 className="mt-5 text-3xl sm:text-5xl font-bold tracking-tight text-[var(--lp-ink)] leading-[1.1]">
            Page Not Found
          </h1>

          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[var(--lp-ink-2)]">
            The page you requested may have moved or no longer exists. Use the links below to explore HS Global AI&apos;s enterprise digital human software, 3D display hardware, and resources.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--lp-ink)] px-6 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#2A2A2F]"
            >
              <Home className="h-4 w-4" />
              <span>Back to Homepage</span>
            </Link>

            <Link
              href="/contact"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-[var(--lp-line)] bg-[var(--lp-card)] px-6 text-sm font-semibold text-[var(--lp-ink)] transition-all hover:bg-[var(--lp-tile)]"
            >
              <Mail className="h-4 w-4 text-[var(--lp-accent)]" />
              <span>Contact Sales</span>
            </Link>
          </div>

          <div className="mt-12 grid gap-3 sm:grid-cols-3 text-left">
            <Link
              href="/products/ai-digital-human"
              className="group rounded-2xl border border-[var(--lp-line)] bg-[var(--lp-card)] p-4 transition-all hover:border-[var(--lp-accent)]"
            >
              <Layers className="h-4 w-4 text-[var(--lp-accent)]" />
              <p className="mt-2 text-sm font-semibold text-[var(--lp-ink)] group-hover:text-[var(--lp-accent)]">
                DIHUAVA Platform
              </p>
              <p className="mt-1 text-xs text-[var(--lp-ink-2)]">
                100% offline AI Digital Human software.
              </p>
            </Link>

            <Link
              href="/products/holographic-display"
              className="group rounded-2xl border border-[var(--lp-line)] bg-[var(--lp-card)] p-4 transition-all hover:border-[var(--lp-accent)]"
            >
              <ArrowRight className="h-4 w-4 text-[var(--lp-accent)]" />
              <p className="mt-2 text-sm font-semibold text-[var(--lp-ink)] group-hover:text-[var(--lp-accent)]">
                3D Hologram Box
              </p>
              <p className="mt-1 text-xs text-[var(--lp-ink-2)]">
                55&quot;–86&quot; 4K holographic enclosures.
              </p>
            </Link>

            <Link
              href="/blog"
              className="group rounded-2xl border border-[var(--lp-line)] bg-[var(--lp-card)] p-4 transition-all hover:border-[var(--lp-accent)]"
            >
              <BookOpen className="h-4 w-4 text-[var(--lp-accent)]" />
              <p className="mt-2 text-sm font-semibold text-[var(--lp-ink)] group-hover:text-[var(--lp-accent)]">
                AI Insights &amp; Guides
              </p>
              <p className="mt-1 text-xs text-[var(--lp-ink-2)]">
                Technical articles &amp; enterprise FAQs.
              </p>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
