"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductShowcase from "@/components/ProductShowcase";
import GlobalLanguagesSection from "@/components/GlobalLanguagesSection";
import DihuavaPlatform from "@/components/DihuavaPlatform";
import ChatbotVsAvatar from "@/components/ChatbotVsAvatar";
import CTA from "@/components/CTA";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { usePathname } from "next/navigation";
import { getDictionary } from "@/i18n/getDictionary";
import { Locale, getLocalizedPath, getLocaleFromPathname } from "@/i18n/config";

const LOCALIZED_PRODUCTS_PAGE: Record<Locale, {
  heroBadge: string;
  heroTitle: string;
  heroTitleHighlight: string;
  heroDescription: string;
  pills: string[];
  ctaBtn: string;
  taxonomy: {
    layer1: string;
    layer1Val: string;
    layer2: string;
    layer2Val: string;
    layer3: string;
    layer3Val: string;
    layer4: string;
    layer4Val: string;
  };
}> = {
  en: {
    heroBadge: "Enterprise Product Suite — Hardware & Software",
    heroTitle: "Physical hardware & software for the ",
    heroTitleHighlight: "digital workforce.",
    heroDescription: "From proprietary on-premise AI software (DIHUAVA) to life-sized 3D Hologram Cabinets and glasses-free Spatial Displays. Engineered for retail flagships, hospitals, and defence installations.",
    pills: ["180+ Global Languages", "100% Offline Edge AI", "3D Volumetric Displays"],
    ctaBtn: "Download Engineering Datasheets",
    taxonomy: {
      layer1: "Software Layer",
      layer1Val: "DIHUAVA AI Engine",
      layer2: "3D Hologram Box",
      layer2Val: "55'', 65'', 75'', 86'' Hologram Boxes",
      layer3: "Spatial Display",
      layer3Val: "32'', 43'', 55'', 65'', 75'', 86'' Spatial Displays",
      layer4: "Interactive Fitting",
      layer4Val: "Virtual Try-On Mirror",
    },
  },
  zh: {
    heroBadge: "企业级产品矩阵 — 硬件与软件一体化",
    heroTitle: "为真实场景打造的 ",
    heroTitleHighlight: "AI 智能体验。",
    heroDescription: "从自主研发的端侧 AI 软件平台（DIHUAVA）到 1:1 等身 3D 全息显示舱及裸眼 3D 空间显示屏。专为零售旗舰店、医院门诊和高安全级企业打造。",
    pills: ["180+ 种全球语言", "100% 离线端侧 AI", "3D 空间立体显示"],
    ctaBtn: "下载工程规格表",
    taxonomy: {
      layer1: "核心软件层",
      layer1Val: "DIHUAVA AI 引擎",
      layer2: "3D 全息显示舱",
      layer2Val: "55、65、75、86 英寸全息展示柜",
      layer3: "裸眼 3D 空间屏",
      layer3Val: "32、43、55、65、75、86 英寸空间屏",
      layer4: "交互式试衣",
      layer4Val: "虚拟试穿 AI 智能魔镜",
    },
  },
  ru: {
    heroBadge: "Корпоративная линейка продуктов — Оборудование и ПО",
    heroTitle: "Аппаратные и программные комплексы для ",
    heroTitleHighlight: "цифровых сотрудников.",
    heroDescription: "От собственного автономного ПО (DIHUAVA) до полноростовых 3D-голографических боксов и безочковых пространственных дисплеев для ритейла, больниц и закрытых объектов.",
    pills: ["180+ мировых языков", "100% локальный Edge AI", "3D-пространственные экраны"],
    ctaBtn: "Скачать инженерные спецификации",
    taxonomy: {
      layer1: "Программный уровень",
      layer1Val: "ИИ-движок DIHUAVA",
      layer2: "3D-голографический бокс",
      layer2Val: "Голографические боксы 55'', 65'', 75'', 86''",
      layer3: "Пространственный дисплей",
      layer3Val: "Размеры дисплеев 32'', 43'', 55'', 65'', 75'', 86''",
      layer4: "Интерактивная примерка",
      layer4Val: "Умное зеркало Virtual Try-On",
    },
  },
  es: {
    heroBadge: "Gama de productos empresariales — Hardware y software",
    heroTitle: "Hardware y software para la ",
    heroTitleHighlight: "fuerza laboral digital.",
    heroDescription: "Desde software local propietario (DIHUAVA) hasta vitrinas holográficas 3D a escala real y pantallas espaciales sin gafas para tiendas insignia, hospitales y centros corporativos.",
    pills: ["Más de 180 idiomas", "IA 100% local sin nube", "Pantallas volumétricas 3D"],
    ctaBtn: "Descargar fichas técnicas",
    taxonomy: {
      layer1: "Capa de software",
      layer1Val: "Motor de IA DIHUAVA",
      layer2: "Cabina holográfica 3D",
      layer2Val: "Vitrinas de 55'', 65'', 75'' y 86''",
      layer3: "Pantalla espacial",
      layer3Val: "Formatos de 32'', 43'', 55'', 65'', 75'' y 86''",
      layer4: "Probador interactivo",
      layer4Val: "Espejo inteligente Virtual Try-On",
    },
  },
  fr: {
    heroBadge: "Suite de produits d'entreprise — Matériel et logiciel",
    heroTitle: "Matériel et logiciel pour la ",
    heroTitleHighlight: "main-d'œuvre numérique.",
    heroDescription: "Du logiciel IA propriétaire sur site (DIHUAVA) aux vitrines holographiques 3D grandeur nature et écrans spatiaux sans lunettes pour le retail, les hôpitaux et les installations sécurisées.",
    pills: ["180+ langues mondiales", "IA 100% hors-ligne", "Affichages volumétriques 3D"],
    ctaBtn: "Télécharger les fiches techniques",
    taxonomy: {
      layer1: "Couche logicielle",
      layer1Val: "Moteur IA DIHUAVA",
      layer2: "Vitrines holographiques 3D",
      layer2Val: "Caissons holographiques 55'', 65'', 75'', 86''",
      layer3: "Écran spatial 3D",
      layer3Val: "Formats d'écrans 32'', 43'', 55'', 65'', 75'', 86''",
      layer4: "Essayage interactif",
      layer4Val: "Miroir connecté Virtual Try-On",
    },
  },
};

export default function ProductsClient() {
  const pathname = usePathname();
  const currentLocale: Locale = getLocaleFromPathname(pathname);
  const dict = getDictionary(currentLocale);
  const lPath = (path: string) => getLocalizedPath(path, currentLocale);
  const pPage = (dict as any).productsPage || {};
  const t = LOCALIZED_PRODUCTS_PAGE[currentLocale] || LOCALIZED_PRODUCTS_PAGE.en;

  return (
    <main className="min-h-screen overflow-x-clip bg-[var(--lp-bg)] text-[var(--lp-ink)] selection:bg-[var(--lp-accent)] selection:text-white">
      <Header />

      {/* PRODUCTS HERO SECTION: SWIPECRAFT STYLE */}
      <section className="relative bg-white px-4 pt-28 pb-16 sm:px-6 md:pt-36 md:pb-20 border-b border-[var(--lp-line)]">
        <div className="mx-auto max-w-[1200px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Category Tag Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--lp-line)] bg-[var(--lp-tile)] px-3.5 py-1.5 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--lp-accent)] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--lp-accent)]" />
              </span>
              <span className="text-[12px] font-semibold uppercase tracking-wider text-[var(--lp-ink-2)]">
                {pPage.heroBadge || t.heroBadge}
              </span>
            </div>

            {/* Grid Layout with Balanced Alignment */}
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <h1 className="text-balance text-[40px] font-semibold leading-[1.04] tracking-[-0.04em] text-[var(--lp-ink)] sm:text-[54px] lg:text-[64px]">
                  {pPage.heroTitle || t.heroTitle}
                  <span className="text-[var(--lp-muted)]">
                    {pPage.heroTitleHighlight || t.heroTitleHighlight}
                  </span>
                </h1>
              </div>

              <div className="lg:col-span-5 lg:pb-2">
                <p className="text-[16px] leading-[1.65] text-[var(--lp-ink-2)] sm:text-[18px]">
                  {pPage.heroDescription || t.heroDescription}
                </p>

                {/* Capability Pills */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {t.pills.map((pill) => (
                    <span
                      key={pill}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--lp-line)] bg-[var(--lp-card)] px-3 py-1 text-xs font-medium text-[var(--lp-ink)] shadow-2xs"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[var(--lp-accent)]" />
                      {pill}
                    </span>
                  ))}
                </div>

                <div className="mt-6">
                  <Link
                    href={lPath("/contact/download-center")}
                    className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--lp-ink)] px-6 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_1px_2px_rgba(17,17,19,0.24)] transition-all hover:bg-[#2A2A2F] active:scale-[0.98] cursor-pointer"
                  >
                    <span>{t.ctaBtn}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Product Ecosystem Taxonomy */}
            <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 border-t border-[var(--lp-line)] pt-8">
              <div className="rounded-2xl border border-[var(--lp-line)] bg-[var(--lp-tile)] p-4">
                <span className="text-[11px] uppercase tracking-wider text-[var(--lp-muted)] block">
                  {t.taxonomy.layer1}
                </span>
                <span className="text-sm font-semibold text-[var(--lp-ink)] mt-0.5 block">
                  {t.taxonomy.layer1Val}
                </span>
              </div>
              <div className="rounded-2xl border border-[var(--lp-line)] bg-[var(--lp-tile)] p-4">
                <span className="text-[11px] uppercase tracking-wider text-[var(--lp-muted)] block">
                  {t.taxonomy.layer2}
                </span>
                <span className="text-sm font-semibold text-[var(--lp-ink)] mt-0.5 block">
                  {t.taxonomy.layer2Val}
                </span>
              </div>
              <div className="rounded-2xl border border-[var(--lp-line)] bg-[var(--lp-tile)] p-4">
                <span className="text-[11px] uppercase tracking-wider text-[var(--lp-muted)] block">
                  {t.taxonomy.layer3}
                </span>
                <span className="text-sm font-semibold text-[var(--lp-ink)] mt-0.5 block">
                  {t.taxonomy.layer3Val}
                </span>
              </div>
              <div className="rounded-2xl border border-[var(--lp-line)] bg-[var(--lp-tile)] p-4">
                <span className="text-[11px] uppercase tracking-wider text-[var(--lp-muted)] block">
                  {t.taxonomy.layer4}
                </span>
                <span className="text-sm font-semibold text-[var(--lp-ink)] mt-0.5 block">
                  {t.taxonomy.layer4Val}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PRODUCT SHOWCASE */}
      <ProductShowcase />

      {/* DEDICATED 180+ GLOBAL LANGUAGES SECTION */}
      <GlobalLanguagesSection />

      {/* DIHUAVA SOFTWARE PLATFORM INTELLIGENCE */}
      <DihuavaPlatform />

      {/* COST CUTTING & ASSISTANCE QUALITY COMPARISON */}
      <ChatbotVsAvatar />

      <CTA />
      <Footer />
    </main>
  );
}
