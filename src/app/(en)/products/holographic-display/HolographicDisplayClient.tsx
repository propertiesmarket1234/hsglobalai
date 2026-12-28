"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Box,
  Cpu,
  Eye,
  Volume2,
  ArrowRight,
  Download,
  Plus,
  CheckCircle2,
  ShoppingBag,
  Landmark,
  Plane,
  Building2,
  HeartPulse,
  Calendar,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { getDictionary } from "@/i18n/getDictionary";
import { getLocaleFromPathname, getLocalizedPath } from "@/i18n/config";

const hologramHeroImages = [
  {
    src: "/products/digital-humans/digital-human-new.png",
    alt: "AI Hologram Box with DIHUAVA AI Digital Human",
    caption: "Life-size 1:1 scale digital avatar enclosure in executive silver suit",
  },
  {
    src: "/products/hologram-box/hologram-box-saree.jpg",
    alt: "3D AI Hologram Box display for enterprise environments",
    caption: "Life-size 1:1 scale digital avatar enclosure in traditional attire",
  },
];

const defaultHologramFeatures = [
  {
    title: "Life-Size 4K 3D Volumetric Enclosure",
    description:
      "Available in 55-inch, 65-inch, 75-inch, and 86-inch vertical 4K Ultra-HD holographic glass showcases displaying 1:1 scale digital human avatars with hyper-realistic depth perception across retail showrooms, banking branches, corporate lobbies, and exhibition centers.",
    badge: "4K Ultra-HD | 55\" - 86\"",
  },
  {
    title: "Integrated AI Workstation",
    description:
      "Built-in high-performance industrial AI computing unit running the DIHUAVA 100% offline AI engine delivering low-latency real-time performance, zero cloud dependency, and enterprise-grade data privacy.",
    badge: "On-Device Edge GPU",
  },
  {
    title: "Multimodal Interaction Sensors",
    description:
      "Equipped with wide-angle HD camera tracking, directional microphone array, capacitive touch glass, and distance proximity sensors for natural human interaction.",
    badge: "Camera & Sensor Array",
  },
  {
    title: "Directional Acoustic Sound Bar",
    description:
      "Focused spatial audio system designed for noisy exhibition halls, bank lobbies, and shopping malls, ensuring crystal-clear speech intelligibility.",
    badge: "Spatial Audio Array",
  },
];

const featureIcons = [Box, Cpu, Eye, Volume2];

const defaultHardwareSpecs = [
  { label: "Available Sizes", value: "55-inch, 65-inch, 75-inch, 86-inch Vertical Showcases" },
  { label: "Display Resolution", value: "4K Ultra-HD (3840 x 2160) Optical Holographic Panel" },
  { label: "Optical Glass", value: "High-transmittance anti-reflective beam-splitter glass" },
  { label: "Touch System", value: "Multi-touch capacitive touch sensor glass" },
  { label: "Camera & Sensors", value: "HD Wide-Angle Camera + Proximity Sensor Array" },
  { label: "Audio Output", value: "Integrated high-fidelity directional acoustic sound system" },
  { label: "AI Computing", value: "Integrated NVIDIA RTX industrial GPU edge workstation" },
  { label: "Software Compatibility", value: "DIHUAVA AI Digital Human Platform (100% Offline Edge)" },
];

const hologramSizeGuide = [
  {
    size: '55" & 65"',
    role: "Compact Commercial Enclosures",
    bestFor: "Retail counters, bank advisory stations, clinic welcome desks, and compact corporate foyers.",
    detail: "4K Ultra-HD high-transmission holographic glass with integrated offline edge workstation and 10-point capacitive touch.",
  },
  {
    size: '75" & 86"',
    role: "Life-Size 1:1 Full-Body Showcases",
    bestFor: "Flagship luxury showrooms, shopping mall concourses, museum galleries, corporate headquarters, and trade show booths.",
    detail: "Full-height vertical optical presence paired with directional acoustic soundbar and wide-angle camera tracking.",
  },
];

const hologramApplications = [
  {
    industry: "Retail & Luxury Showrooms",
    desc: "Deploy life-size holographic brand ambassadors for product storytelling, guided discovery, and storefront foot-traffic attraction.",
    href: "/industries/retail",
    cta: "Explore Retail Solutions",
    icon: ShoppingBag,
  },
  {
    industry: "Banking & Financial Services",
    desc: "Assist branch visitors with account onboarding checklists, wealth lounge greetings, and private on-premise financial information.",
    href: "/industries/banking",
    cta: "Explore Banking Solutions",
    icon: Landmark,
  },
  {
    industry: "Museums, Heritage & Tourism",
    desc: "Bring interactive docents, historical storytelling, and 180+ language visitor guidance to museums, airports, and cultural attractions.",
    href: "/industries/tourism",
    cta: "Explore Tourism & Museum Solutions",
    icon: Plane,
  },
  {
    industry: "Corporate Lobbies & Offices",
    desc: "Deliver 24/7 front-desk reception, visitor wayfinding, and internal directory guidance powered by local document retrieval.",
    href: "/industries/corporate",
    cta: "Explore Corporate Reception",
    icon: Building2,
  },
  {
    industry: "Healthcare & Hospitals",
    desc: "Support non-clinical hospital wayfinding, visiting hour guidance, and multilingual outpatient reception with local data processing.",
    href: "/industries/healthcare",
    cta: "Explore Healthcare Wayfinding",
    icon: HeartPulse,
  },
  {
    industry: "Events & Brand Activations",
    desc: "Command attention at trade shows, expos, and launch events with interactive 1:1 holographic presenters operating without venue Wi-Fi dependency.",
    href: "/events",
    cta: "Explore Events & Exhibitions",
    icon: Calendar,
  },
];

const hologramFaqs = [
  {
    q: "What is an AI Hologram Box?",
    a: "An AI Hologram Box is a 3D holographic display enclosure that combines immersive visual presentation with interactive AI Digital Humans. HS Global AI's AI Hologram Box integrates DIHUAVA AI Digital Human software with a built-in AI workstation, multimodal sensors, directional audio, and 4K optical display technology for interactive experiences in physical environments.",
  },
  {
    q: "What sizes are available for the AI Hologram Box?",
    a: "The AI Hologram Box is available in four standard commercial display sizes: 55-inch, 65-inch, 75-inch, and 86-inch vertical Ultra-HD 4K holographic optical glass showcases to support different physical deployment requirements.",
  },
  {
    q: "How does the AI Hologram Box work with DIHUAVA?",
    a: "The AI Hologram Box features a built-in industrial AI workstation running the 100% offline DIHUAVA AI Digital Human engine. This enables real-time natural language interaction, document RAG knowledge retrieval, and multimodal speech synthesis on-device.",
  },
  {
    q: "Where can an AI Hologram Box be deployed?",
    a: "The AI Hologram Box is designed for continuous 24/7 commercial operation across retail stores, banking halls, corporate lobbies, exhibition centers, healthcare environments, and public spaces.",
  },
  {
    q: "What display technology does the AI Hologram Box use?",
    a: "It uses Ultra-HD 4K (3840 x 2160) high-transmission 3D holographic optical glass with 700 nits brightness and 4000:1 dynamic contrast ratio for vivid, life-size digital avatar presentation.",
  },
  {
    q: "Does the AI Hologram Box support AI Digital Humans?",
    a: "Yes. It is natively integrated with DIHUAVA AI Digital Human software, supporting life-size 1:1 digital avatars, 180+ global languages, custom voice cloning, and multimodal sensor interaction.",
  },
  {
    q: "How do I choose between 55-inch, 65-inch, 75-inch, and 86-inch AI Hologram Box sizes?",
    a: "The 55-inch and 65-inch enclosures fit compact retail counters, branch desks, and reception niches, while the 75-inch and 86-inch vertical showcases are designed for life-size 1:1 full-body digital human presence in flagship showrooms, corporate lobbies, museums, and exhibition halls.",
  },
  {
    q: "How do commercial quotes and deployment configurations work for the AI Hologram Box?",
    a: "Commercial configurations are scoped by display size (55-inch, 65-inch, 75-inch, or 86-inch), venue deployment requirements, and DIHUAVA offline AI software licensing. Contact HS Global AI for a tailored configuration brief or download the product spec sheets from the Download Center.",
  },
];

export default function HolographicDisplayClient() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const pathname = usePathname();
  const currentLocale = getLocaleFromPathname(pathname);
  const dict = getDictionary(currentLocale);
  const hPage = (dict as any).holographicPage || {};
  const lPath = (path: string) => getLocalizedPath(path, currentLocale);

  const featuresList = (hPage.hologramFeatures && Array.isArray(hPage.hologramFeatures) && hPage.hologramFeatures.length > 0)
    ? hPage.hologramFeatures
    : defaultHologramFeatures;

  const specsList = (hPage.hardwareSpecs && Array.isArray(hPage.hardwareSpecs) && hPage.hardwareSpecs.length > 0)
    ? hPage.hardwareSpecs
    : defaultHardwareSpecs;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: (dict as any).common?.navHome || "Home",
        item: `https://www.hsglobalai.com${lPath("/")}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: hPage.breadcrumbProducts || "Products",
        item: `https://www.hsglobalai.com${lPath("/products")}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: hPage.breadcrumbCurrent || "3D Hologram Box",
        item: `https://www.hsglobalai.com${lPath("/products/holographic-display")}`,
      },
    ],
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % hologramHeroImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="min-h-screen bg-[var(--lp-bg)] text-[var(--lp-ink)] selection:bg-[var(--lp-accent)] selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Header />

      {/* HERO SECTION */}
      <section className="relative bg-white px-4 pt-32 pb-16 sm:px-6 md:pt-40 md:pb-24 border-b border-[var(--lp-line)]">
        <div className="mx-auto max-w-[1200px]">
          {/* Breadcrumb Navigation */}
          <div className="flex items-center gap-2 text-xs text-[var(--lp-muted)] mb-6">
            <Link href={lPath("/products")} className="hover:text-[var(--lp-ink)] transition-colors">
              {hPage.breadcrumbProducts || "Products"}
            </Link>
            <span>/</span>
            <span className="text-[var(--lp-ink)] font-semibold">
              {hPage.breadcrumbCurrent || "3D Hologram Box"}
            </span>
          </div>

          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Content */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--lp-line)] bg-[var(--lp-tile)] px-3.5 py-1.5 mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--lp-accent)] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--lp-accent)]" />
                </span>
                <span className="text-[12px] font-semibold uppercase tracking-wider text-[var(--lp-ink-2)]">
                  {hPage.heroBadge || "Volumetric 3D Holographic Hardware"}
                </span>
              </div>

              <h1 className="text-balance text-[40px] font-semibold leading-[1.04] tracking-[-0.04em] text-[var(--lp-ink)] sm:text-[54px] lg:text-[64px]">
                {hPage.heroTitle ? (
                  <>
                    {hPage.heroTitle}{" "}
                    <span className="text-[var(--lp-muted)]">
                      {hPage.heroTitleHighlight}
                    </span>
                  </>
                ) : (
                  <>
                    Life-sized 3D Hologram Box for{" "}
                    <span className="text-[var(--lp-muted)]">
                      physical customer presence.
                    </span>
                  </>
                )}
              </h1>

              <p className="mt-5 text-[16px] leading-[1.65] text-[var(--lp-ink-2)] sm:text-[18px] max-w-2xl">
                {hPage.heroDescription ||
                  "Bring intelligent AI digital humans into physical environments through life-sized 1:1 scale 3D holographic showcases. Powered by on-premise industrial GPU hardware, directional audio, and 180+ global language speech recognition."}
              </p>

              {/* Size Selector Pills */}
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[var(--lp-muted)] mr-1">
                  {hPage.sizesLabel || hPage.availableSpecs || "Enclosure Sizes:"}
                </span>
                {["55-Inch", "65-Inch", "75-Inch", "86-Inch (1:1)"].map((sz) => (
                  <span
                    key={sz}
                    className="rounded-full border border-[var(--lp-line)] bg-[var(--lp-card)] px-3 py-1 text-xs font-semibold text-[var(--lp-ink)] shadow-2xs"
                  >
                    {sz}
                  </span>
                ))}
              </div>

              {/* Software Integration Callout */}
              <div className="mt-5 flex items-center gap-2 text-xs text-[var(--lp-muted)]">
                <span className="font-semibold text-[var(--lp-ink)]">
                  {(dict as any).common?.softwareEngine || "Software Engine:"}
                </span>
                <Link
                  href={lPath("/products/ai-digital-human")}
                  className="inline-flex items-center gap-1 font-medium text-[var(--lp-accent-ink)] hover:text-[var(--lp-ink)] hover:underline transition-colors"
                >
                  <span>DIHUAVA Offline AI Digital Human Platform</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-col sm:flex-row items-center gap-3">
                <Link
                  href={lPath("/contact")}
                  className="group inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[var(--lp-ink)] px-6 text-sm sm:text-[15px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_1px_2px_rgba(17,17,19,0.24)] transition-all hover:bg-[#2A2A2F] active:scale-[0.98] cursor-pointer"
                >
                  <span>{hPage.ctaPrimaryBtn || hPage.ctaPrimary || "Request Hologram Box Quote"}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <a
                  href="/downloads/86_Inch_Hologram_Box_Data_Sheet.pdf"
                  download="86_Inch_Hologram_Box_Data_Sheet.pdf"
                  className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[var(--lp-line)] bg-white px-6 text-sm sm:text-[15px] font-semibold text-[var(--lp-ink)] shadow-xs transition-all hover:bg-[var(--lp-tile)] active:scale-[0.98] cursor-pointer"
                >
                  <Download className="h-4 w-4 text-[var(--lp-accent)]" />
                  <span>{hPage.ctaSecondaryBtn || hPage.ctaSecondary || "Download Spec Sheet (PDF)"}</span>
                </a>
              </div>
            </div>

            {/* Right Visual Image */}
            <div className="lg:col-span-5">
              <div className="rounded-[32px] border border-[var(--lp-line)] bg-[var(--lp-tile)] p-3.5 shadow-[var(--lp-shadow-card)]">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[#0B1224]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentImageIndex}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.8, ease: "easeInOut" }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={hologramHeroImages[currentImageIndex].src}
                        alt={hologramHeroImages[currentImageIndex].alt}
                        fill
                        priority
                        className="object-contain p-2"
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Top Left Slide Indicators */}
                  <div className="absolute top-3.5 left-3.5 z-20 flex items-center gap-1.5 rounded-full border border-[var(--lp-line)] bg-white/95 px-3 py-1.5 backdrop-blur-md shadow-xs">
                    {hologramHeroImages.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentImageIndex(idx)}
                        className={`h-2 rounded-full transition-all ${
                          currentImageIndex === idx
                            ? "w-6 bg-[var(--lp-accent)]"
                            : "w-2 bg-gray-300 hover:bg-gray-400"
                        }`}
                      />
                    ))}
                    <span className="text-[10px] font-semibold text-[var(--lp-ink)] ml-1">
                      {hPage.slideText || "View"} {currentImageIndex + 1}
                    </span>
                  </div>
                </div>

                <div className="mt-3 rounded-2xl border border-[var(--lp-line)] bg-white px-4 py-3 shadow-2xs">
                  <p className="text-xs font-medium text-[var(--lp-ink)]">
                    {hPage.slideCaptions && hPage.slideCaptions[currentImageIndex]
                      ? hPage.slideCaptions[currentImageIndex]
                      : hologramHeroImages[currentImageIndex].caption}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DEFINITION & ARCHITECTURE SECTION */}
      <section className="px-4 py-16 sm:py-20 sm:px-6 bg-[var(--lp-bg)] border-b border-[var(--lp-line)]">
        <div className="mx-auto max-w-[960px]">
          <div className="rounded-[24px] border border-[var(--lp-line)] bg-[var(--lp-tile)] p-6 sm:p-10 shadow-xs">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-[var(--lp-accent-ink)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--lp-accent)]" />
              Holographic Display Overview
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--lp-ink)] sm:text-3xl">
              What Is an AI Hologram Box &amp; How Does It Work?
            </h2>
            <div className="mt-5 space-y-4 max-w-[68ch] text-[15px] sm:text-base leading-[1.7] text-[var(--lp-ink-2)]">
              <p>
                An AI Hologram Box is a turnkey 3D holographic display cabinet that presents interactive, life-size AI digital humans inside an optical glass showcase. Combining Ultra-HD 4K (3840 × 2160) high-transmission optical glass, 700 nits brightness, and a 4000:1 dynamic contrast ratio, the enclosure creates strong 3D depth perception without requiring visitors to wear headsets or 3D glasses.
              </p>
              <p>
                Inside the cabinet, a built-in industrial edge AI workstation runs the{" "}
                <Link
                  href={lPath("/products/ai-digital-human")}
                  className="text-[var(--lp-ink)] font-semibold underline decoration-[var(--lp-line)] underline-offset-4 hover:text-[var(--lp-accent)] transition-colors"
                >
                  DIHUAVA offline AI digital human platform
                </Link>{" "}
                locally—processing speech recognition across 180+ global languages, local document retrieval (RAG), custom voice synthesis, and real-time facial lip-sync without relying on continuous venue internet. For teams planning multi-site rollouts, explore our guide on{" "}
                <Link
                  href={lPath("/blog/ai-digital-human-fleet-management")}
                  className="text-[var(--lp-ink)] font-semibold underline decoration-[var(--lp-line)] underline-offset-4 hover:text-[var(--lp-accent)] transition-colors"
                >
                  AI digital human fleet management across physical locations
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4 CORE HARDWARE FEATURES */}
      <section className="px-4 py-20 sm:px-6 md:py-28 bg-[var(--lp-tile)] border-b border-[var(--lp-line)]">
        <div className="mx-auto max-w-[1200px]">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-[var(--lp-accent-ink)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--lp-accent)]" />
              {hPage.featuresBadge || "Hardware Highlights"}
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--lp-ink)] md:text-4xl">
              {hPage.featuresHeading || "Precision 3D Holographic Display Engineering"}
            </h2>
            <p className="mt-4 text-base text-[var(--lp-ink-2)]">
              {hPage.heroSubtitle ||
                "Commercial-grade structural cabinetry with integrated edge compute, directional acoustics, and high-footfall thermal dissipation."}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuresList.map((feat: any, idx: number) => {
              const Icon = featureIcons[idx % featureIcons.length];
              return (
                <div
                  key={feat.title}
                  className="flex flex-col justify-between rounded-[24px] border border-[var(--lp-line)] bg-[var(--lp-tile)] p-6 shadow-xs"
                >
                  <div>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--lp-line)] bg-[var(--lp-card)] text-[var(--lp-accent)] shadow-xs mb-5">
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </span>
                    <span className="rounded-full bg-[var(--lp-card)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--lp-muted)] mb-2 inline-block">
                      {feat.badge || "4K Ultra-HD"}
                    </span>
                    <h3 className="text-lg font-bold text-[var(--lp-ink)]">
                      {feat.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-[var(--lp-ink-2)]">
                      {feat.description}
                    </p>
                    {idx === 1 && (
                      <Link
                        href={lPath("/products/ai-digital-human")}
                        className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--lp-accent-ink)] hover:underline"
                      >
                        <span>DIHUAVA Platform</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMMERCIAL ENCLOSURE SIZING GUIDE */}
      <section className="px-4 py-20 sm:px-6 md:py-24 bg-white border-b border-[var(--lp-line)]">
        <div className="mx-auto max-w-[1200px]">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-[var(--lp-accent-ink)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--lp-accent)]" />
              Enclosure Sizing Guide
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--lp-ink)] md:text-4xl">
              Commercial Enclosure Sizing Guide: 55&quot;, 65&quot;, 75&quot; &amp; 86&quot; Hologram Boxes
            </h2>
            <p className="mt-4 text-base text-[var(--lp-ink-2)]">
              Select the right 4K vertical optical enclosure size for your floor footprint, viewing distance, and visitor interaction style.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {hologramSizeGuide.map((tier) => (
              <div
                key={tier.size}
                className="rounded-[24px] border border-[var(--lp-line)] bg-[var(--lp-tile)] p-7 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block rounded-full border border-[var(--lp-line)] bg-[var(--lp-card)] px-3.5 py-1 text-xs font-bold text-[var(--lp-accent-ink)]">
                    {tier.size} Commercial Showcase
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-[var(--lp-ink)]">{tier.role}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--lp-ink-2)]">
                    <strong className="text-[var(--lp-ink)]">Ideal environments:</strong> {tier.bestFor}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--lp-ink-2)]">
                    {tier.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENTERPRISE INDUSTRY APPLICATIONS */}
      <section className="px-4 py-20 sm:px-6 md:py-24 bg-[var(--lp-tile)] border-b border-[var(--lp-line)]">
        <div className="mx-auto max-w-[1200px]">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-[var(--lp-accent-ink)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--lp-accent)]" />
              Industry Deployments
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--lp-ink)] md:text-4xl">
              AI Hologram Box Applications Across Enterprise Industries
            </h2>
            <p className="mt-4 text-base text-[var(--lp-ink-2)]">
              Engineered for continuous 24/7 operation across high-traffic commercial venues — read how{" "}
              <Link
                href={lPath("/blog/how-ai-in-retail")}
                className="text-[var(--lp-ink)] font-semibold underline decoration-[var(--lp-line)] underline-offset-4 hover:text-[var(--lp-accent)] transition-colors"
              >
                in-store digital human avatars transform retail customer experience
              </Link>
              .
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {hologramApplications.map((app) => {
              const AppIcon = app.icon;
              return (
                <div
                  key={app.industry}
                  className="rounded-[24px] border border-[var(--lp-line)] bg-[var(--lp-card)] p-6 shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--lp-line)] bg-[var(--lp-tile)] text-[var(--lp-accent)] mb-4">
                      <AppIcon className="w-5 h-5" strokeWidth={1.75} />
                    </span>
                    <h3 className="text-lg font-bold text-[var(--lp-ink)]">{app.industry}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--lp-ink-2)]">{app.desc}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[var(--lp-line)]">
                    <Link
                      href={lPath(app.href)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--lp-ink)] hover:text-[var(--lp-accent)] transition-colors"
                    >
                      <span>{app.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[var(--lp-accent)]" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* AI HOLOGRAM BOX VS SPATIAL DISPLAY COMPARISON */}
      <section className="px-4 py-20 sm:px-6 md:py-24 bg-[var(--lp-bg)] border-b border-[var(--lp-line)]">
        <div className="mx-auto max-w-[1040px]">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-[var(--lp-accent-ink)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--lp-accent)]" />
              Hardware Form-Factor Comparison
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--lp-ink)] md:text-4xl">
              AI Hologram Box vs. 3D Spatial Display: Choosing Your Hardware
            </h2>
            <p className="mt-4 text-base text-[var(--lp-ink-2)]">
              Both hardware lines connect seamlessly to the DIHUAVA offline AI software platform — choose based on architectural footprint and presentation style.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[24px] border border-[var(--lp-line)] bg-[var(--lp-card)] p-7 shadow-xs">
              <span className="rounded-full border border-[var(--lp-line)] bg-[var(--lp-tile)] px-3 py-1 text-xs font-bold uppercase text-[var(--lp-accent-ink)]">
                3D Optical Glass Cabinet
              </span>
              <h3 className="mt-4 text-2xl font-bold text-[var(--lp-ink)]">AI Hologram Box</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[var(--lp-ink-2)]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[var(--lp-accent)] shrink-0 mt-0.5" />
                  <span>Life-size 1:1 holographic glass enclosure in 55&quot;, 65&quot;, 75&quot;, and 86&quot; sizes</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[var(--lp-accent)] shrink-0 mt-0.5" />
                  <span>Built-in industrial offline AI workstation, directional soundbar, and 10-point touch</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[var(--lp-accent)] shrink-0 mt-0.5" />
                  <span>Best for freestanding lobby centerpieces, flagship retail, and exhibition booths</span>
                </li>
              </ul>
            </div>

            <div className="rounded-[24px] border border-[var(--lp-line)] bg-[var(--lp-card)] p-7 shadow-xs flex flex-col justify-between">
              <div>
                <span className="rounded-full border border-[var(--lp-line)] bg-[var(--lp-tile)] px-3 py-1 text-xs font-bold uppercase text-[var(--lp-ink)]">
                  Ultra-Slim Light-Field Panel
                </span>
                <h3 className="mt-4 text-2xl font-bold text-[var(--lp-ink)]">Glasses-Free 3D Spatial Display</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[var(--lp-ink-2)]">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--lp-accent)] shrink-0 mt-0.5" />
                    <span>Ultra-slim 6 cm body thickness across 32&quot;, 43&quot;, 55&quot;, 65&quot;, 75&quot;, and 86&quot; 4K panels</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--lp-accent)] shrink-0 mt-0.5" />
                    <span>Lenticular light-field spatial optics with real-time optical eye tracking</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[var(--lp-accent)] shrink-0 mt-0.5" />
                    <span>Best for recessed walls, slim retail fixtures, and interactive 3D product showcases</span>
                  </li>
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-[var(--lp-line)]">
                <Link
                  href={lPath("/products/spatial-display")}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--lp-ink)] hover:text-[var(--lp-accent)] transition-colors"
                >
                  <span>Explore Glasses-Free 3D Spatial Display</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[var(--lp-accent)]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HARDWARE SPECIFICATIONS */}
      <section className="px-4 py-20 sm:px-6 md:py-28 bg-white border-b border-[var(--lp-line)]">
        <div className="mx-auto max-w-[960px]">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-[var(--lp-accent-ink)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--lp-accent)]" />
              {hPage.specsBadge || "Hardware Specifications"}
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--lp-ink)] md:text-4xl">
              {hPage.specsHeading || "Hologram Box Architecture & Dimensions"}
            </h2>
          </div>

          <div className="overflow-hidden rounded-[24px] border border-[var(--lp-line)] bg-[var(--lp-card)] shadow-xs">
            <div className="divide-y divide-[var(--lp-line)]">
              {specsList.map((spec: any) => (
                <div
                  key={spec.label}
                  className="grid grid-cols-1 gap-2 p-5 sm:grid-cols-12 sm:items-center hover:bg-[var(--lp-tile)]/50 transition-colors"
                >
                  <span className="text-sm font-semibold text-[var(--lp-muted)] sm:col-span-5">
                    {spec.label}
                  </span>
                  <span className="text-sm font-semibold text-[var(--lp-ink)] sm:col-span-7">
                    {spec.label.includes("Software") || spec.label.includes("软件") || spec.label.includes("Программ") || spec.label.includes("Software") ? (
                      <Link
                        href={lPath("/products/ai-digital-human")}
                        className="inline-flex items-center gap-1.5 text-[var(--lp-accent-ink)] hover:underline font-semibold"
                      >
                        <span>{spec.value}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    ) : (
                      spec.value
                    )}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS (SSR-CRAWLABLE, MATCHED 1:1 WITH FAQPAGE JSON-LD) */}
      <section className="px-4 py-20 sm:px-6 md:py-24 bg-[var(--lp-tile)] border-b border-[var(--lp-line)]">
        <div className="mx-auto max-w-[960px]">
          <div className="max-w-2xl mb-12">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-[var(--lp-accent-ink)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--lp-accent)]" />
              FAQ
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--lp-ink)] md:text-4xl">
              AI Hologram Box Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-[var(--lp-line)] border-y border-[var(--lp-line)]">
            {hologramFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              const questionId = `hologram-faq-question-${idx}`;
              const answerId = `hologram-faq-answer-${idx}`;
              return (
                <div key={faq.q} className="py-6">
                  <button
                    type="button"
                    id={questionId}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="group flex w-full items-start justify-between gap-4 text-left transition-colors cursor-pointer"
                  >
                    <span
                      className={`text-[17px] font-semibold tracking-[-0.015em] sm:text-[18px] transition-colors ${
                        isOpen ? "text-[var(--lp-accent)]" : "text-[var(--lp-ink)] group-hover:text-[var(--lp-accent)]"
                      }`}
                    >
                      {faq.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ type: "spring", stiffness: 400, damping: 25 }}
                      className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--lp-line)] transition-colors ${
                        isOpen
                          ? "bg-[var(--lp-card)] text-[var(--lp-accent)] shadow-xs"
                          : "bg-white text-[var(--lp-ink)] group-hover:bg-[var(--lp-tile-2)]"
                      }`}
                    >
                      <Plus className="h-4 w-4" strokeWidth={2} />
                    </motion.span>
                  </button>

                  <div
                    id={answerId}
                    role="region"
                    aria-labelledby={questionId}
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0 pointer-events-none"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pt-4 max-w-3xl text-[15px] leading-[1.65] text-[var(--lp-ink-2)]">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTA />
      <Footer />
    </main>
  );
}
