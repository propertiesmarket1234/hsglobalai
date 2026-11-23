"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, FileText, Sparkles } from "lucide-react";
import { Locale, getLocaleFromPathname, getLocalizedPath } from "@/i18n/config";

interface CTAProps {
  badgeText?: string;
  title?: string;
  highlightTitle?: string;
  description?: string;
  primaryButtonText?: string;
  primaryButtonHref?: string;
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
}

const LOCALIZED_CTA: Record<Locale, {
  badge: string;
  title: string;
  description: string;
  primaryBtn: string;
  secondaryBtn: string;
}> = {
  en: {
    badge: "Enterprise Deployment & Pilots",
    title: "Ready to deploy your digital workforce?",
    description: "Deploy interactive 3D digital humans and air-gapped on-device AI kiosks across retail stores, hospitals, and enterprise lobbies for consistent 24/7 customer guidance.",
    primaryBtn: "Schedule Private Architecture Pilot",
    secondaryBtn: "Download Domain Case Studies",
  },
  zh: {
    badge: "企业级部署与试点项目",
    title: "准备好部署您的企业专属数字员工了吗？",
    description: "在零售门店、医院大厅和企业接待处部署交互式 3D 数字人与物理隔离端侧 AI 智能终端，提供全天候 24/7 统一高品质客户指引。",
    primaryBtn: "预约专属架构私享试点",
    secondaryBtn: "下载行业真实落地案例",
  },
  ru: {
    badge: "Корпоративное внедрение и пилоты",
    title: "Готовы развернуть цифровой персонал в компании?",
    description: "Внедряйте интерактивных 3D цифровых людей и автономные ИИ-терминалы в ритейле, медицинских центрах и корпоративных офисах для круглосуточного обслуживания клиентов.",
    primaryBtn: "Запросить пилотный проект архитектуры",
    secondaryBtn: "Скачать кейсы отраслевых внедрений",
  },
  es: {
    badge: "Despliegue Empresarial y Pilotos",
    title: "¿Listo para desplegar su fuerza laboral digital?",
    description: "Implemente humanos digitales 3D interactivos y quioscos de IA aislados en tiendas minoristas, hospitales y recepciones corporativas para una atención al cliente continua 24/7.",
    primaryBtn: "Programar Piloto de Arquitectura Privada",
    secondaryBtn: "Descargar Casos de Estudio por Sector",
  },
  fr: {
    badge: "Déploiement Entreprise & Pilotes",
    title: "Prêt à déployer votre force de travail numérique ?",
    description: "Déployez des humains virtuels 3D interactifs et des bornes IA isolées sur site dans vos magasins, hôpitaux et accueils d'entreprise pour un guidage client continu 24/7.",
    primaryBtn: "Planifier un Pilote d'Architecture Privé",
    secondaryBtn: "Télécharger les Études de Cas Métier",
  },
};

export default function CTA({
  badgeText,
  title,
  highlightTitle,
  description,
  primaryButtonText,
  primaryButtonHref = "/contact",
  secondaryButtonText,
  secondaryButtonHref = "/contact/download-center",
}: CTAProps) {
  const pathname = usePathname();
  const currentLocale = getLocaleFromPathname(pathname);
  const lPath = (path: string) => getLocalizedPath(path, currentLocale);
  const loc = LOCALIZED_CTA[currentLocale] || LOCALIZED_CTA.en;

  const finalBadgeText = badgeText || loc.badge;
  const finalTitle = title || loc.title;
  const finalDescription = description || loc.description;
  const finalPrimaryBtn = primaryButtonText || loc.primaryBtn;
  const finalSecondaryBtn = secondaryButtonText || loc.secondaryBtn;

  return (
    <section
      id="cta"
      className="relative overflow-hidden py-16 sm:py-24 bg-[var(--lp-tile)] border-b border-[var(--lp-line)] scroll-mt-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* PREMIUM DARK CARD WITH RADIAL AMBIENT LIGHTING & RESTRAINED GLOW */}
        <div className="relative overflow-hidden rounded-[26px] sm:rounded-[36px] bg-gradient-to-b from-[#111115] via-[#14141A] to-[#0E0E12] px-6 py-12 sm:px-12 sm:py-16 text-center border border-white/12 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.6),0_0_50px_-15px_rgba(255,90,31,0.18)]">
          {/* Subtle Radial Lighting Highlights */}
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[580px] h-[340px] rounded-full bg-[radial-gradient(circle,rgba(255,90,31,0.20)_0%,rgba(6,182,212,0.06)_45%,transparent_75%)] blur-2xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-20 w-72 h-72 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-20 w-72 h-72 rounded-full bg-[var(--lp-accent)]/5 blur-3xl pointer-events-none" />

          {/* Content */}
          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/20 px-3.5 py-1 text-[12px] font-semibold text-white !text-white mb-5 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--lp-accent)] animate-pulse" />
              {finalBadgeText}
            </span>

            <h2 className="mx-auto max-w-3xl text-balance text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white !text-white leading-[1.12]">
              {finalTitle}
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-[17px] leading-[1.65] text-neutral-200 !text-neutral-200">
              {finalDescription}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
              <Link
                href={lPath(primaryButtonHref)}
                className="group/btn w-full sm:w-auto inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-7 text-sm sm:text-[15px] font-bold text-[var(--lp-ink)] shadow-[0_2px_12px_rgba(255,255,255,0.18)] transition-all duration-150 hover:bg-neutral-100 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
              >
                <span>{finalPrimaryBtn}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover/btn:translate-x-1 shrink-0" />
              </Link>

              <Link
                href={lPath(secondaryButtonHref)}
                className="group/btn2 w-full sm:w-auto inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white/10 px-6 text-sm sm:text-[15px] font-semibold text-white !text-white border border-white/20 backdrop-blur-md shadow-xs transition-all duration-150 hover:bg-white/15 hover:border-white/30 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
              >
                <FileText className="h-4 w-4 text-white !text-white transition-colors group-hover/btn2:text-white shrink-0" />
                <span>{finalSecondaryBtn}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
