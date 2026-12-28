"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import { UserCheck, FileText, Globe, ArrowRight, CheckCircle2 } from "lucide-react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Locale, getLocaleFromPathname, getLocalizedPath } from "@/i18n/config";

interface HighlightItem {
  label: string;
  detail: string;
}

interface CapabilityItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  stat: string;
  highlights: HighlightItem[];
  linkUrl: string;
  linkText: string;
  overlayBadge?: string;
  overlaySubBadge?: string;
}

interface PlatformSectionData {
  badge: string;
  title: string;
  subtitle: string;
  platformCapLabel: string;
  capabilities: Record<string, CapabilityItem>;
}

const LOCALIZED_PLATFORM: Record<Locale, PlatformSectionData> = {
  en: {
    badge: "Software Intelligence Layer",
    title: "The brain behind the digital human workforce.",
    subtitle:
      "DIHUAVA is our proprietary on-premise AI platform powering autonomous avatars across interactive touchscreens, 3D hologram cabinets, and spatial displays.",
    platformCapLabel: "Platform Capability",
    capabilities: {
      avatar: {
        id: "avatar",
        title: "Avatar Customization",
        subtitle: "Hyper-Realistic Photorealistic 3D Personas",
        description:
          "Design bespoke digital humans tailored to your corporate brand. Customize facial features, uniform wardrobe, posture behavior, and corporate voice clone profiles with millisecond-accurate lip synchronization.",
        tags: ["Photorealistic 3D Mesh", "Voice Reference Cloning", "Dynamic Lip Sync", "Brand Uniform Wardrobe"],
        stat: "Real-Time Lip Sync",
        linkUrl: "/products/ai-digital-human/avatar-customization",
        linkText: "Explore Avatar Customization",
        overlayBadge: "Real-Time Lip-Sync Engine",
        overlaySubBadge: "60 FPS Neural Rendering",
        highlights: [
          { label: "Rendering", detail: "Real-time 60 FPS 4K on-premise rendering" },
          { label: "Voice", detail: "Bespoke corporate voice cloning in 180+ global languages" },
        ],
      },
      document: {
        id: "document",
        title: "Document Intelligence",
        subtitle: "Air-Gapped Local Knowledge RAG",
        description:
          "Upload corporate SOP manuals, clinical medical guidelines, product catalogs, and compliance FAQs. The local AI engine indexes documents offline and answers visitor questions with 100% citation grounding.",
        tags: ["Local PDF & Doc Indexing", "Zero Cloud Transmission", "Instant Document Search", "Strict Hallucination Guards"],
        stat: "100% Air-Gapped",
        linkUrl: "/products/ai-digital-human/document-intelligence",
        linkText: "Explore Document Intelligence",
        overlayBadge: "Air-Gapped Document RAG Engine",
        highlights: [
          { label: "Security", detail: "Zero data leaves the local physical edge workstation" },
          { label: "Accuracy", detail: "Strict RAG grounding to approved company literature" },
        ],
      },
      languages: {
        id: "languages",
        title: "Multilingual Engine",
        subtitle: "180+ Global Languages",
        description:
          "Engage international shoppers and global tourists effortlessly. The platform detects the spoken language automatically and switches dialogue instantly without requiring manual touch input.",
        tags: ["Auto Language Detection", "180+ Global Languages", "Native Accents", "Zero Lag TTS"],
        stat: "180+ Global Languages",
        linkUrl: "/products/ai-digital-human",
        linkText: "Explore Multilingual Engine",
        overlayBadge: "🌐 180+ Global Languages + 7 Indian Regional Models",
        overlaySubBadge: "Neural Speech Synthesis",
        highlights: [
          { label: "Coverage", detail: "Major European, Asian, and Middle Eastern languages" },
          { label: "Latency", detail: "Fluid on-device dialect switching" },
        ],
      },
    },
  },
  zh: {
    badge: "DIHUAVA 软件智能层",
    title: "驱动企业数字化劳动力的智能大脑。",
    subtitle:
      "DIHUAVA 是我们的自主研发端侧 AI 平台，在交互式触摸屏、3D 全息舱和裸眼空间显示屏上驱动自主对话数字人。",
    platformCapLabel: "平台核心能力",
    capabilities: {
      avatar: {
        id: "avatar",
        title: "数字人形象定制",
        subtitle: "超写实逼真 3D 角色与数字分身",
        description:
          "为您的企业品牌定制专属数字人形象。量身打造面部五官轮廓、品牌制服着装、仪态举止以及毫秒级唇形对齐的专属品牌克隆声音。",
        tags: ["超逼真 3D 渲染", "零样本声音克隆", "毫秒级唇形同步", "企业专属制服定制"],
        stat: "端侧实时唇形同步",
        linkUrl: "/products/ai-digital-human/avatar-customization",
        linkText: "探索数字人定制详情",
        overlayBadge: "实时唇形同步引擎",
        overlaySubBadge: "60 FPS 神经网络渲染",
        highlights: [
          { label: "渲染帧率", detail: "端侧本地 60 FPS 4K 高画质实时渲染" },
          { label: "专属声音", detail: "支持 180+ 种全球语言的企业级品牌声音克隆" },
        ],
      },
      document: {
        id: "document",
        title: "文档智能知识库",
        subtitle: "物理隔离本地文档 RAG 引擎",
        description:
          "上传企业标准作业程序 (SOP) 手册、临床医疗指南、商品目录与合规问答。端侧 AI 引擎完全离线建立索引，并基于权威文献生成 100% 来源溯源的精准回答。",
        tags: ["本地 PDF/文档索引", "零云端数据泄露", "毫秒级即时检索", "严苛幻觉抑制机制"],
        stat: "100% 物理隔离安全",
        linkUrl: "/products/ai-digital-human/document-intelligence",
        linkText: "探索文档智能 RAG 详情",
        overlayBadge: "物理隔离文档 RAG 引擎",
        highlights: [
          { label: "数据安全", detail: "所有文档与问答均保留在本地物理工作站，绝不出境" },
          { label: "准确度", detail: "严格对齐并溯源至企业官方审核通过的资料" },
        ],
      },
      languages: {
        id: "languages",
        title: "全球多语言引擎",
        subtitle: "180+ 种全球语言无缝交互",
        description:
          "轻松服务全球国际旅客与海内外客户。平台自动感知来访者所说语种，并在首句话即完成语音与方言切换，无需任何手动触控。",
        tags: ["语种自动识别", "180+ 种全球语言", "地道母语口音", "低延迟端侧 TTS"],
        stat: "180+ 种全球语言",
        linkUrl: "/products/ai-digital-human",
        linkText: "探索多语言引擎详情",
        overlayBadge: "🌐 180+ 种全球语言 + 7 种印度区域语言模型",
        overlaySubBadge: "端侧神经网络语音合成",
        highlights: [
          { label: "语种覆盖", detail: "涵盖欧美主要语系、亚太主流语种及中东主要语言" },
          { label: "响应延迟", detail: "端侧本地秒级流式语音识别与合成切换" },
        ],
      },
    },
  },
  ru: {
    badge: "Программный интеллектуальный слой",
    title: "Интеллектуальный мозг цифровой рабочей силы.",
    subtitle:
      "DIHUAVA — это наша собственная локальная платформа ИИ, управляющая автономными аватарами на сенсорных экранах, 3D голокубах и пространственных дисплеях.",
    platformCapLabel: "Возможности платформы",
    capabilities: {
      avatar: {
        id: "avatar",
        title: "Кастомизация аватаров",
        subtitle: "Фотореалистичные 3D персоны и аватары",
        description:
          "Создавайте цифровых людей в фирменном стиле вашего бренда. Настраивайте черты лица, корпоративную униформу, манеру поведения и клонируйте голос с идеальной синхронизацией губ.",
        tags: ["Фотореалистичный 3D меш", "Клонирование голоса", "Синхронизация губ", "Корпоративная униформа"],
        stat: "Синхронизация губ 60 FPS",
        linkUrl: "/products/ai-digital-human/avatar-customization",
        linkText: "Подробнее о кастомизации",
        overlayBadge: "Движок синхронизации губ в реальном времени",
        overlaySubBadge: "Нейрорендеринг 60 FPS",
        highlights: [
          { label: "Рендеринг", detail: "Локальный рендеринг 4K при 60 FPS на устройстве" },
          { label: "Голос", detail: "Клонирование корпоративного голоса на 180+ языках" },
        ],
      },
      document: {
        id: "document",
        title: "Интеллект документов (RAG)",
        subtitle: "Автономная локальная база знаний RAG",
        description:
          "Загружайте корпоративные регламенты, медицинские протоколы, каталоги и FAQ. Локальный ИИ индексирует файлы офлайн и отвечает с точной ссылкой на первоисточник.",
        tags: ["Локальная индексация PDF", "Без передачи в облако", "Мгновенный поиск", "Защита от галлюцинаций"],
        stat: "100% Автономно",
        linkUrl: "/products/ai-digital-human/document-intelligence",
        linkText: "Подробнее о Document RAG",
        overlayBadge: "Автономный RAG-движок документов",
        highlights: [
          { label: "Безопасность", detail: "Ни один байт данных не покидает локальное устройство" },
          { label: "Точность", detail: "Строгая привязка ответов к утвержденным корпоративным файлам" },
        ],
      },
      languages: {
        id: "languages",
        title: "Мультиязычный движок",
        subtitle: "180+ мировых языков",
        description:
          "Легко общайтесь с международными клиентами и туристами. Платформа мгновенно распознает язык посетителя и переключает диалог на лету без ручного ввода.",
        tags: ["Автоопределение языка", "180+ языков мира", "Нативные акценты", "Быстрый TTS"],
        stat: "180+ Языков офлайн",
        linkUrl: "/products/ai-digital-human",
        linkText: "Подробнее о языковом движке",
        overlayBadge: "🌐 180+ мировых языков + 7 индийских региональных",
        overlaySubBadge: "Нейросинтез речи",
        highlights: [
          { label: "Покрытие", detail: "Основные европейские, азиатские и ближневосточные языки" },
          { label: "Задержка", detail: "Плавное переключение диалектов на устройстве без облака" },
        ],
      },
    },
  },
  es: {
    badge: "Capa de Inteligencia de Software",
    title: "El cerebro detrás de la fuerza laboral digital.",
    subtitle:
      "DIHUAVA es nuestra plataforma patentada de IA local que impulsa avatares autónomos en pantallas táctiles, cabinas holográficas 3D y pantallas espaciales.",
    platformCapLabel: "Capacidad de la Plataforma",
    capabilities: {
      avatar: {
        id: "avatar",
        title: "Personalización de Avatares",
        subtitle: "Personas 3D Fotorrealistas de Alta Fidelidad",
        description:
          "Diseñe humanos digitales adaptados a su marca corporativa. Personalice rasgos faciales, vestuario de uniforme, postura y clone perfiles de voz con sincronización labial milimétrica.",
        tags: ["Malla 3D Fotorrealista", "Clonación de Voz", "Sincronización Labial", "Vestuario Corporativo"],
        stat: "Sincronización Labial 60 FPS",
        linkUrl: "/products/ai-digital-human/avatar-customization",
        linkText: "Explorar Personalización de Avatar",
        overlayBadge: "Motor de sincronización labial en tiempo real",
        overlaySubBadge: "Renderizado neuronal a 60 FPS",
        highlights: [
          { label: "Renderizado", detail: "Renderizado 4K a 60 FPS en hardware local" },
          { label: "Voz", detail: "Clonación de voz corporativa en más de 180 idiomas globales" },
        ],
      },
      document: {
        id: "document",
        title: "Inteligencia Documental (RAG)",
        subtitle: "RAG Local Aislado para Conocimiento Empresarial",
        description:
          "Suba manuales de procedimientos, guías médicas, catálogos y preguntas frecuentes. El motor de IA local indexa los documentos offline y responde con citas 100% verificadas.",
        tags: ["Indexación Local de PDF", "Cero Transmisión a la Nube", "Búsqueda Instantánea", "Sin Alucinaciones"],
        stat: "100% Aislado de la Red",
        linkUrl: "/products/ai-digital-human/document-intelligence",
        linkText: "Explorar Inteligencia Documental",
        overlayBadge: "Motor RAG de Documentos Aislado",
        highlights: [
          { label: "Seguridad", detail: "Cero datos salen de la estación de trabajo física local" },
          { label: "Precisión", detail: "Fundamentación estricta en la documentación corporativa aprobada" },
        ],
      },
      languages: {
        id: "languages",
        title: "Motor Multilingüe",
        subtitle: "Más de 180 Idiomas Globales",
        description:
          "Interactúe con clientes internacionales sin esfuerzo. La plataforma detecta automáticamente el idioma hablado y cambia el diálogo al instante sin necesidad de tocar la pantalla.",
        tags: ["Detección Automática", "180+ Idiomas", "Acentos Nativos", "TTS de Baja Latencia"],
        stat: "180+ Idiomas Offline",
        linkUrl: "/products/ai-digital-human",
        linkText: "Explorar Motor Multilingüe",
        overlayBadge: "🌐 180+ Idiomas Globales + 7 Modelos Regionales de la India",
        overlaySubBadge: "Síntesis Neural de Voz",
        highlights: [
          { label: "Cobertura", detail: "Principales idiomas europeos, asiáticos y de Oriente Medio" },
          { label: "Latencia", detail: "Cambio fluido de dialectos directamente en el dispositivo" },
        ],
      },
    },
  },
  fr: {
    badge: "Couche d'Intelligence Logicielle",
    title: "Le cerveau de la main-d'œuvre humaine digitale.",
    subtitle:
      "DIHUAVA est notre plateforme propriétaire d'IA locale alimentant des avatars autonomes sur bornes tactiles, vitrines holographiques 3D et écrans spatiaux.",
    platformCapLabel: "Capacité de la Plateforme",
    capabilities: {
      avatar: {
        id: "avatar",
        title: "Personnalisation d'Avatar",
        subtitle: "Personas 3D Photoréalistes Haut de Gamme",
        description:
          "Concevez des humains digitaux sur mesure pour votre marque. Personnalisez traits du visage, garde-robe d'entreprise, posture et clonage vocal avec synchronisation labiale en temps réel.",
        tags: ["Maillage 3D Photoréaliste", "Clonage Vocal", "Synchronisation Labiale", "Tenue Professionnelle"],
        stat: "Synchro Labiale 60 FPS",
        linkUrl: "/products/ai-digital-human/avatar-customization",
        linkText: "Découvrir la Personnalisation d'Avatar",
        overlayBadge: "Moteur de synchronisation labiale en temps réel",
        overlaySubBadge: "Rendu neuronal 60 FPS",
        highlights: [
          { label: "Rendu", detail: "Rendu 4K à 60 FPS en direct sur matériel local" },
          { label: "Voix", detail: "Clonage vocal sur mesure dans plus de 180 langues mondiales" },
        ],
      },
      document: {
        id: "document",
        title: "Intelligence Documentaire (RAG)",
        subtitle: "RAG Local Déconnecté pour Base de Données Entreprise",
        description:
          "Téléversez manuels SOP, directives médicales, catalogues produits et FAQ. Le moteur d'IA local indexe les fichiers hors ligne et répond avec citation exacte à 100%.",
        tags: ["Indexation Locale PDF", "Zéro Donnée dans le Cloud", "Recherche Immédiate", "Garde Anti-Hallucination"],
        stat: "100% Déconnecté (Air-Gapped)",
        linkUrl: "/products/ai-digital-human/document-intelligence",
        linkText: "Découvrir l'Intelligence Documentaire",
        overlayBadge: "Moteur RAG de Documents Déconnecté",
        highlights: [
          { label: "Sécurité", detail: "Aucune donnée ne quitte la station de travail physique locale" },
          { label: "Précision", detail: "Ancrage strict sur la documentation validée par l'entreprise" },
        ],
      },
      languages: {
        id: "languages",
        title: "Moteur Multilingue",
        subtitle: "180+ Langues Mondiales",
        description:
          "Accueillez visiteurs et clients internationaux en toute fluidité. La plateforme détecte automatiquement la langue parlée et adapte la conversation sans intervention tactile.",
        tags: ["Détection Automatique", "180+ Langues Mondiales", "Accents Natifs", "TTS Ultra-Réactif"],
        stat: "180+ Langues Hors Ligne",
        linkUrl: "/products/ai-digital-human",
        linkText: "Découvrir le Moteur Multilingue",
        overlayBadge: "🌐 180+ Langues Mondiales + 7 Langues Régionales Indiennes",
        overlaySubBadge: "Synthèse Vocale Neuronale",
        highlights: [
          { label: "Couverture", detail: "Principales langues européennes, asiatiques et moyen-orientales" },
          { label: "Latence", detail: "Basculement fluide des dialectes directement sur l'appareil" },
        ],
      },
    },
  },
};

const TAB_ICONS: Record<string, typeof UserCheck> = {
  avatar: UserCheck,
  document: FileText,
  languages: Globe,
};

export default function DihuavaPlatform() {
  const pathname = usePathname();
  const currentLocale = getLocaleFromPathname(pathname);
  const platData = LOCALIZED_PLATFORM[currentLocale] || LOCALIZED_PLATFORM.en;
  const lPath = (path: string) => getLocalizedPath(path, currentLocale);

  const capabilitiesList: CapabilityItem[] = [
    platData.capabilities.avatar,
    platData.capabilities.document,
    platData.capabilities.languages,
  ];

  const [activeTab, setActiveTab] = useState<string>("avatar");
  const activeCapability = platData.capabilities[activeTab] || capabilitiesList[0];
  const ActiveIcon = TAB_ICONS[activeCapability.id] || UserCheck;

  return (
    <section className="relative overflow-hidden bg-[var(--lp-bg)] px-4 py-20 sm:px-6 md:py-28 text-[var(--lp-ink)]">
      <div className="relative mx-auto max-w-[1200px]">
        {/* SECTION HEADER */}
        <div className="mx-auto max-w-[44rem] text-center mb-16">
          <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-[var(--lp-accent-ink)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--lp-accent)]" />
            {platData.badge}
          </span>
          <h2 className="mt-2 text-balance text-[34px] font-semibold leading-[1.06] tracking-[-0.04em] text-[var(--lp-ink)] sm:text-[44px]">
            {platData.title}
          </h2>
          <p className="mt-4 text-[17px] leading-[1.6] text-[var(--lp-ink-2)]">
            {platData.subtitle}
          </p>
        </div>

        {/* INTERACTIVE CAPABILITIES SHOWCASE */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* TABS SELECTOR (Left 5 Cols) */}
          <div className="flex flex-col gap-3 lg:col-span-5">
            {capabilitiesList.map((cap) => {
              const isActive = cap.id === activeTab;
              const Icon = TAB_ICONS[cap.id] || UserCheck;
              return (
                <button
                  key={cap.id}
                  onClick={() => setActiveTab(cap.id)}
                  className={`group relative flex items-center justify-between rounded-2xl border p-5 text-left transition-all cursor-pointer active:scale-[0.99] ${
                    isActive
                      ? "border-[var(--lp-ink)] bg-[var(--lp-card)] shadow-[var(--lp-shadow-card)]"
                      : "border-[var(--lp-line)] bg-[var(--lp-tile)] hover:bg-[var(--lp-tile-2)]"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <motion.span
                      whileHover={{ scale: 1.1, rotate: 3 }}
                      transition={{ type: "spring", stiffness: 400, damping: 20 }}
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--lp-line)] ${
                        isActive ? "bg-[var(--lp-tile)] text-[var(--lp-accent)]" : "bg-[var(--lp-card)] text-[var(--lp-ink)]"
                      }`}
                    >
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </motion.span>
                    <div>
                      <h3 className="text-base font-bold text-[var(--lp-ink)]">
                        {cap.title}
                      </h3>
                      <p className="text-xs text-[var(--lp-muted)]">{cap.subtitle}</p>
                    </div>
                  </div>

                  <ArrowRight className={`h-4 w-4 transition-transform ${
                    isActive ? "translate-x-1 text-[var(--lp-accent)]" : "text-[var(--lp-muted)] group-hover:translate-x-0.5"
                  }`} />
                </button>
              );
            })}
          </div>

          {/* ACTIVE TAB DISPLAY (Right 7 Cols) */}
          <div className="lg:col-span-7">
            <motion.div
              key={activeCapability.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35 }}
              className="relative overflow-hidden rounded-[28px] border border-[var(--lp-line)] bg-[var(--lp-card)] p-8 sm:p-10 shadow-[var(--lp-shadow-card)]"
            >
              {/* Top Stat Badge */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--lp-line)] pb-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--lp-line)] bg-[var(--lp-tile)] text-[var(--lp-accent)] shadow-xs">
                    <ActiveIcon className="w-6 h-6" strokeWidth={1.75} />
                  </span>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[var(--lp-accent-ink)]">
                      {platData.platformCapLabel}
                    </span>
                    <h3 className="text-2xl font-bold text-[var(--lp-ink)] sm:text-3xl">
                      {activeCapability.title}
                    </h3>
                  </div>
                </div>

                <div className="shrink-0 rounded-full bg-[rgba(255,90,31,0.08)] px-3.5 py-1 text-xs font-semibold text-[var(--lp-accent-ink)]">
                  {activeCapability.stat}
                </div>
              </div>

              {/* Description */}
              <p className="mt-6 text-base leading-7 text-[var(--lp-ink-2)]">
                {activeCapability.description}
              </p>

              {/* Tags */}
              <div className="mt-6 flex flex-wrap gap-2">
                {activeCapability.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--lp-line)] bg-[var(--lp-tile)] px-3.5 py-1.5 text-xs font-medium text-[var(--lp-ink)]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[var(--lp-accent)]" />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>

              {/* Active Tab Pictorial Graphic & Specs Display */}
              <div className="mt-8 relative overflow-hidden rounded-2xl border border-[var(--lp-line)] bg-[#0B1224] p-4 shadow-xl">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0B1224] group">
                  {activeCapability.id === "avatar" && (
                    <div className="relative h-full w-full flex items-center justify-center bg-gradient-to-br from-cyan-950/60 via-black to-slate-950">
                      <Image
                        src="/images/avatars/executive_lady.png"
                        alt={activeCapability.title}
                        fill
                        className="object-contain p-2 filter brightness-105 contrast-105 transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />
                      <div className="absolute top-3 left-3 z-10 rounded-full border border-cyan-400/50 bg-black/80 px-3 py-1 text-[11px] font-semibold text-cyan-300 backdrop-blur-md flex items-center gap-1.5 shadow-lg">
                        <span className="h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
                        <span>{activeCapability.overlayBadge}</span>
                      </div>
                      {activeCapability.overlaySubBadge && (
                        <div className="absolute bottom-3 right-3 z-10 rounded-full border border-emerald-500/40 bg-emerald-950/80 px-3 py-1 text-[11px] font-semibold text-emerald-300 backdrop-blur-md">
                          {activeCapability.overlaySubBadge}
                        </div>
                      )}
                    </div>
                  )}

                  {activeCapability.id === "document" && (
                    <div className="relative h-full w-full flex items-center justify-center bg-neutral-950">
                      <Image
                        src="/products/digital-humans/digital-human-dashboard.jpg"
                        alt={activeCapability.title}
                        fill
                        className="object-contain p-2 transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />
                      <div className="absolute top-3 left-3 z-10 rounded-full border border-cyan-400/50 bg-black/80 px-3 py-1 text-[11px] font-semibold text-cyan-300 backdrop-blur-md flex items-center gap-1.5 shadow-lg">
                        <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                        <span>{activeCapability.overlayBadge}</span>
                      </div>
                    </div>
                  )}

                  {activeCapability.id === "languages" && (
                    <div className="relative h-full w-full p-6 flex flex-col justify-between bg-gradient-to-br from-cyan-950/80 via-black to-blue-950">
                      <div className="flex items-center justify-between z-10">
                        <span className="text-xs text-cyan-300 font-bold uppercase tracking-wider">
                          {activeCapability.overlayBadge}
                        </span>
                        <span className="rounded-full bg-cyan-500/20 px-2.5 py-0.5 text-[10px] font-medium text-cyan-300 border border-cyan-500/30">
                          {activeCapability.overlaySubBadge}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 my-auto z-10">
                        {["English (US/UK)", "Spanish (Español)", "Arabic (العربية)", "Mandarin (中文)", "Hindi (हिंदी)", "Russian (Русский)", "French (Français)", "German (Deutsch)"].map((lang) => (
                          <div key={lang} className="rounded-lg border border-cyan-500/30 bg-black/70 p-2 text-[11px] font-medium text-cyan-200 text-center backdrop-blur-md shadow-md">
                            {lang}
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-gray-400 z-10 border-t border-cyan-500/20 pt-2">
                        <span>Offline Acoustic Models</span>
                        <span className="text-cyan-400 font-semibold">Zero Internet Latency</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Highlights */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-[var(--lp-line)] pt-6">
                {activeCapability.highlights.map((h) => (
                  <div key={h.label} className="rounded-xl bg-[var(--lp-tile)] p-3.5 border border-[var(--lp-line)]">
                    <span className="text-[11px] font-semibold text-[var(--lp-muted)] uppercase tracking-wider block">
                      {h.label}
                    </span>
                    <span className="text-xs font-medium text-[var(--lp-ink)] mt-0.5 block">
                      {h.detail}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex items-center justify-between pt-2">
                <Link
                  href={lPath(activeCapability.linkUrl)}
                  className="group/btn inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--lp-ink)] px-6 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_1px_2px_rgba(17,17,19,0.24)] transition-all hover:bg-[#2A2A2F] active:scale-[0.98] cursor-pointer"
                >
                  <span>{activeCapability.linkText}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
