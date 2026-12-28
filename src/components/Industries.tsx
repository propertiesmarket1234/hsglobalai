"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import {
  ShoppingBag,
  HeartPulse,
  Landmark,
  Shield,
  Sparkles,
  GraduationCap,
  ArrowRight,
} from "lucide-react";
import { Locale, getLocaleFromPathname, getLocalizedPath } from "@/i18n/config";

interface IndustryCardData {
  id: string;
  label: string;
  title: string;
  description: string;
  specPill: string;
  imageSrc: string;
  imageAlt: string;
  icon: typeof ShoppingBag;
  href: string;
}

const LOCALIZED_INDUSTRIES: Record<
  Locale,
  {
    badge: string;
    title: string;
    allIndustries: string;
    explore: string;
    cards: Record<
      string,
      { label: string; title: string; description: string; specPill: string; imageAlt: string }
    >;
  }
> = {
  en: {
    badge: "Industry Deployments",
    title: "Built for physical environments where presence builds trust.",
    allIndustries: "All 6 Industries",
    explore: "Explore",
    cards: {
      retail: {
        label: "Retail & Advertising",
        title: "24/7 store concierge & catalog stylist",
        description:
          "Guide shoppers through collections, sizes, and product pairings with synchronized on-screen media.",
        specPill: "CSV Catalog RAG · Multilingual",
        imageAlt: "Retail & Advertising Spatial Display AI Assistant",
      },
      healthcare: {
        label: "Healthcare & Hospital Navigation",
        title: "Compassionate reception & wayfinding",
        description:
          "Direct patients across clinics, answer department questions locally, and bridge 180+ spoken languages.",
        specPill: "Local Privacy · 180+ Langs",
        imageAlt: "Healthcare & Hospital Navigation AI Digital Human Assistant",
      },
      banking: {
        label: "Banking & Financial Services",
        title: "Private branch concierge & policy guide",
        description:
          "Explain financial products, branch workflows, and onboarding requirements inside air-gapped branches.",
        specPill: "Air-Gapped Branch Hardware",
        imageAlt: "Banking & Financial Services 3D Hologram Kiosk Assistant",
      },
      corporate: {
        label: "Corporate Services & HR",
        title: "Air-gapped enterprise & facility host",
        description:
          "Run reception, visitor safety briefings, and manual search completely offline on dedicated GPU stations.",
        specPill: "100% On-Device · Zero Cloud",
        imageAlt: "Corporate Services & HR AI Digital Human Hologram",
      },
      tourism: {
        label: "Tourism & Exhibitions",
        title: "Life-sized holographic docent & guide",
        description:
          "Engage international crowds across exhibitions and cultural venues with multilingual storytelling.",
        specPill: "55\"–86\" Volumetric Hologram",
        imageAlt: "Tourism & Exhibitions 3D Holographic Digital Human Presenter",
      },
      education: {
        label: "Education & Training",
        title: "Interactive campus & lab mentor",
        description:
          "Deliver admissions support, campus maps, and course advisory across university hubs continuously.",
        specPill: "24/7 Campus Knowledge Hub",
        imageAlt: "Education & Training Interactive Digital Human Assistant",
      },
    },
  },
  zh: {
    badge: "行业落地应用",
    title: "专为实体物理环境打造，以沉浸式身临其境构筑信任。",
    allIndustries: "查看全部6大行业",
    explore: "查看详情",
    cards: {
      retail: {
        label: "零售与广告展厅",
        title: "24/7 全天候门店导购与专属造型顾问",
        description:
          "通过屏幕同步画册与多媒体，引导顾客浏览系列款式、尺码匹配与专属穿搭组合。",
        specPill: "CSV商品目录RAG · 多语言支持",
        imageAlt: "零售与广告展厅空间屏 AI 交互助理",
      },
      healthcare: {
        label: "医疗服务与就医导诊",
        title: "温情导医问诊与就医导航指引",
        description:
          "在院区内指引科室路线，在本地端侧解答就医疑问，无障碍沟通180+种全球语言。",
        specPill: "本地隐私驻留 · 180+种语言",
        imageAlt: "医疗健康与医院智能导诊数字人助手",
      },
      banking: {
        label: "金融与银行营业厅",
        title: "专属营业网点大堂助理与业务政策向导",
        description:
          "在物理隔离的安全网点内解读金融产品、办理流程与开户入驻合规要求。",
        specPill: "物理隔离网点专属硬件",
        imageAlt: "银行与金融服务 3D 全息交互大堂助理",
      },
      corporate: {
        label: "企业行政与人力资源服务",
        title: "离线物理隔离的企业前台与园区迎宾接待",
        description:
          "在独立端侧GPU工作站上完全离线运行访客接待、入厂安全宣讲与制度文档查询。",
        specPill: "100% 端侧计算 · 零云端依赖",
        imageAlt: "企业服务与人力资源 AI 数字人全息迎宾系统",
      },
      tourism: {
        label: "文旅景区与会展博览",
        title: "等身真人体积全息讲解员与文旅导游",
        description:
          "在大型会展与文旅场馆中以多语言生动讲解，吸引并服务来自全球的参观人群。",
        specPill: "55至86寸立体体积全息",
        imageAlt: "文旅与展览 3D 全息互动数字人讲解员",
      },
      education: {
        label: "高等教育与专业培训",
        title: "互动式智慧校园向导与实训助教",
        description:
          "在高校各校区与中心大厅不间断提供招生咨询、校区导览与专业选课建议。",
        specPill: "24/7 校园全知服务中枢",
        imageAlt: "教育培训互动式 AI 数字人助教",
      },
    },
  },
  ru: {
    badge: "Отраслевые внедрения",
    title: "Создано для физических пространств, где живое присутствие рождает доверие.",
    allIndustries: "Все 6 отраслей",
    explore: "Подробнее",
    cards: {
      retail: {
        label: "Ритейл и реклама",
        title: "Круглосуточный консультант и стилист каталога",
        description:
          "Помощь покупателям в выборе коллекций, подборе размеров и стильных сочетаний с синхронным медиа-контентом.",
        specPill: "RAG по CSV-каталогу · Мультиязычность",
        imageAlt: "ИИ-ассистент пространственного дисплея для ритейла и рекламы",
      },
      healthcare: {
        label: "Здравоохранение и навигация",
        title: "Заботливая регистрация и маршрутизация пациентов",
        description:
          "Маршрутизация пациентов по отделениям, локальные ответы на вопросы и поддержка 180+ языков общения.",
        specPill: "Локальная конфиденциальность · 180+ языков",
        imageAlt: "ИИ цифровой человек для навигации в больницах и клиниках",
      },
      banking: {
        label: "Банки и финансовые услуги",
        title: "Персональный консультант отделения и проводник по тарифам",
        description:
          "Разъяснение финансовых продуктов, процессов филиала и требований к онбордингу в изолированных отделениях.",
        specPill: "Изолированное аппаратное обеспечение",
        imageAlt: "3D голографический киоск-ассистент для банковских отделений",
      },
      corporate: {
        label: "Корпоративные сервисы и HR",
        title: "Локальный хост для корпоративных центров и предприятий",
        description:
          "Прием посетителей, инструктажи по технике безопасности и поиск регламентов полностью оффлайн на выделенных GPU-станциях.",
        specPill: "100% на устройстве · Без облака",
        imageAlt: "Голографический ИИ-ассистент для корпоративных сервисов",
      },
      tourism: {
        label: "Туризм и выставки",
        title: "Голографический экскурсовод и гид в натуральную величину",
        description:
          "Привлечение международной аудитории на выставках и культурных объектах с помощью многоязычного интерактивного рассказа.",
        specPill: "Объемная голограмма 55\"–86\"",
        imageAlt: "3D голографический ведущий цифровой человек для туризма и выставок",
      },
      education: {
        label: "Образование и тренинги",
        title: "Интерактивный наставник для кампусов и лабораторий",
        description:
          "Круглосуточная поддержка абитуриентов, карты кампуса и консультации по учебным курсам в университетских центрах.",
        specPill: "Центр знаний кампуса 24/7",
        imageAlt: "Интерактивный цифровой ассистент для сферы образования",
      },
    },
  },
  es: {
    badge: "Implementaciones en industrias",
    title: "Diseñado para entornos físicos donde la presencia genera confianza.",
    allIndustries: "Las 6 industrias",
    explore: "Explorar",
    cards: {
      retail: {
        label: "Comercio minorista y publicidad",
        title: "Conserje de tienda 24/7 y estilista de catálogo",
        description:
          "Guíe a los compradores a través de colecciones, tallas y combinaciones de productos con contenido multimedia sincronizado.",
        specPill: "RAG de catálogo CSV · Multilingüe",
        imageAlt: "Asistente de IA en pantalla espacial para comercio y publicidad",
      },
      healthcare: {
        label: "Salud y navegación hospitalaria",
        title: "Recepción empática y orientación de rutas",
        description:
          "Guíe a los pacientes por las clínicas, responda preguntas de departamentos localmente y supere barreras en más de 180 idiomas.",
        specPill: "Privacidad local · 180+ idiomas",
        imageAlt: "Asistente humano digital de IA para salud y navegación hospitalaria",
      },
      banking: {
        label: "Servicios bancarios y financieros",
        title: "Conserje privado de sucursal y guía de políticas",
        description:
          "Explique productos financieros, trámites de sucursal y requisitos de incorporación en sucursales aisladas.",
        specPill: "Hardware aislado para sucursales",
        imageAlt: "Quiosco holográfico 3D asistente para bancos y finanzas",
      },
      corporate: {
        label: "Servicios corporativos y RRHH",
        title: "Anfitrión corporativo e instalaciones aislado de la red",
        description:
          "Gestione recepción, sesiones de seguridad de visitantes y búsqueda de manuales de forma offline en estaciones GPU dedicadas.",
        specPill: "100% en dispositivo · Cero nube",
        imageAlt: "Holograma humano digital de IA para servicios corporativos y RRHH",
      },
      tourism: {
        label: "Turismo y exposiciones",
        title: "Docente y guía holográfico a tamaño real",
        description:
          "Atraiga a visitantes internacionales en exposiciones y espacios culturales con narraciones en múltiples idiomas.",
        specPill: "Holograma volumétrico de 55\" a 86\"",
        imageAlt: "Presentador humano digital holográfico 3D para turismo y ferias",
      },
      education: {
        label: "Educación y capacitación",
        title: "Mentor interactivo para campus y laboratorios",
        description:
          "Brinde asistencia de admisiones, mapas del campus y asesoría de cursos en centros universitarios continuamente.",
        specPill: "Centro de conocimiento del campus 24/7",
        imageAlt: "Asistente humano digital interactivo para educación y formación",
      },
    },
  },
  fr: {
    badge: "Déploiements sectoriels",
    title: "Conçu pour les espaces physiques où la présence inspire confiance.",
    allIndustries: "Les 6 secteurs",
    explore: "Explorer",
    cards: {
      retail: {
        label: "Commerce et affichage publicitaire",
        title: "Concierge de boutique 24/7 et styliste de catalogue",
        description:
          "Guidez les clients à travers les collections, les tailles et les suggestions de tenues avec des médias synchronisés à l'écran.",
        specPill: "RAG de catalogue CSV · Multilingue",
        imageAlt: "Assistant IA sur écran spatial pour le commerce et la publicité",
      },
      healthcare: {
        label: "Santé et orientation hospitalière",
        title: "Accueil bienveillant et orientation des patients",
        description:
          "Orientez les patients dans les services, répondez aux questions localement et levez la barrière de plus de 180 langues.",
        specPill: "Confidentialité locale · 180+ langues",
        imageAlt: "Humain digital IA pour l'orientation et l'accueil hospitalier",
      },
      banking: {
        label: "Banque et services financiers",
        title: "Concierge d'agence privée et guide des offres",
        description:
          "Présentez les produits financiers, les procédures d'agence et les étapes d'adhésion au sein d'agences sécurisées.",
        specPill: "Matériel sécurisé hors ligne en agence",
        imageAlt: "Borne holographique 3D d'accueil pour la banque et la finance",
      },
      corporate: {
        label: "Services d'entreprise et RH",
        title: "Hôte d'entreprise et d'infrastructures hors ligne",
        description:
          "Gérez l'accueil, les consignes de sécurité des visiteurs et la consultation de documents hors ligne sur stations GPU dédiées.",
        specPill: "100% sur appareil · Zéro cloud",
        imageAlt: "Hologramme humain digital IA pour l'accueil d'entreprise et RH",
      },
      tourism: {
        label: "Tourisme et expositions",
        title: "Guide et conférencier holographique grandeur nature",
        description:
          "Captivez un public international lors d'expositions et dans les sites culturels grâce à une narration multilingue.",
        specPill: "Hologramme volumétrique 55\"–86\"",
        imageAlt: "Présentateur humain digital holographique 3D pour salons et musées",
      },
      education: {
        label: "Éducation et formation",
        title: "Mentor interactif pour campus et laboratoires",
        description:
          "Fournissez des renseignements sur les admissions, des plans de campus et des conseils d'orientation dans les pôles universitaires.",
        specPill: "Pôle de connaissances du campus 24/7",
        imageAlt: "Assistant humain digital interactif pour l'enseignement",
      },
    },
  },
};

const BASE_INDUSTRY_CARDS = [
  {
    id: "retail",
    imageSrc: "/images/industries/retail_display_v3.jpg",
    icon: ShoppingBag,
    href: "/industries/retail",
  },
  {
    id: "healthcare",
    imageSrc: "/images/industries/healthcare_display_v3.jpg",
    icon: HeartPulse,
    href: "/industries/healthcare",
  },
  {
    id: "banking",
    imageSrc: "/images/industries/banking_display_v3.jpg",
    icon: Landmark,
    href: "/industries/banking",
  },
  {
    id: "corporate",
    imageSrc: "/images/industries/corporate_display_v3.jpg",
    icon: Shield,
    href: "/industries/corporate",
  },
  {
    id: "tourism",
    imageSrc: "/images/industries/tourism_display_v3.jpg",
    icon: Sparkles,
    href: "/industries/tourism",
  },
  {
    id: "education",
    imageSrc: "/images/industries/education_display_v3.jpg",
    icon: GraduationCap,
    href: "/industries/education",
  },
];

export default function Industries() {
  const pathname = usePathname();
  const currentLocale = getLocaleFromPathname(pathname);
  const loc = LOCALIZED_INDUSTRIES[currentLocale] || LOCALIZED_INDUSTRIES.en;
  const shouldReduceMotion = useReducedMotion();

  const lPath = (path: string) => getLocalizedPath(path, currentLocale);

  const industryCards: IndustryCardData[] = BASE_INDUSTRY_CARDS.map((base) => {
    const cardLoc = loc.cards[base.id] || LOCALIZED_INDUSTRIES.en.cards[base.id];
    return {
      id: base.id,
      label: cardLoc.label,
      title: cardLoc.title,
      description: cardLoc.description,
      specPill: cardLoc.specPill,
      imageSrc: base.imageSrc,
      imageAlt: cardLoc.imageAlt,
      icon: base.icon,
      href: base.href,
    };
  });

  return (
    <section
      id="domains"
      className="relative overflow-hidden py-16 sm:py-24 bg-[var(--lp-tile)] border-b border-[var(--lp-line)] scroll-mt-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--lp-card)] border border-[var(--lp-line)] shadow-xs mb-3.5">
              <span className="w-2 h-2 rounded-full bg-[var(--lp-accent)]" />
              <span className="text-[11px] font-semibold tracking-wider text-[var(--lp-muted)] uppercase">
                {loc.badge}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[var(--lp-ink)] leading-[1.12]">
              {loc.title}
            </h2>
          </div>

          <Link
            href={lPath("/industries")}
            className="group inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full border border-[var(--lp-line)] bg-white px-5 text-xs sm:text-sm font-semibold text-[var(--lp-ink)] shadow-xs hover:bg-[var(--lp-card)] hover:border-[var(--lp-line-strong)] transition-all self-start md:self-auto"
          >
            <span>{loc.allIndustries}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* VISUAL 6-CARD INDUSTRY GRID WITH REFINED SPATIAL HIGHLIGHTS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industryCards.map((card) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.id}
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col justify-between overflow-hidden rounded-[24px] bg-[var(--lp-card)] p-4 sm:p-5 border border-[var(--lp-line)] shadow-[var(--lp-shadow-card)] transition-all duration-300 hover:border-[var(--lp-accent)]/30 hover:shadow-[0_12px_32px_-8px_rgba(255,90,31,0.08),0_1px_2px_rgba(17,17,19,0.06)]"
              >
                <div>
                  {/* AUTHENTIC HARDWARE FRAME WITH AMBIENT GLASS ACCENTS */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#0B1224] border border-white/10 transition-colors group-hover:border-cyan-500/25">
                    <Image
                      src={card.imageSrc}
                      alt={card.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain p-2 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/75 px-3 py-1 backdrop-blur-md">
                      <Icon className="h-3.5 w-3.5 text-[var(--lp-accent)]" />
                      <span className="text-[11px] font-semibold text-white">
                        {card.label}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-4 text-lg sm:text-[19px] font-semibold tracking-tight text-[var(--lp-ink)] leading-snug min-h-[3rem] sm:min-h-[3.25rem]">
                    {card.title}
                  </h3>

                  <p className="mt-2 text-xs sm:text-[13.5px] leading-relaxed text-[var(--lp-ink-2)] line-clamp-2">
                    {card.description}
                  </p>
                </div>

                <div className="mt-4 pt-3.5 border-t border-[var(--lp-line)] flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium text-[var(--lp-muted)] truncate">
                    {card.specPill}
                  </span>
                  <Link
                    href={lPath(card.href)}
                    className="group/link inline-flex items-center gap-1 text-xs font-semibold text-[var(--lp-ink)] hover:text-[var(--lp-accent)] transition-colors shrink-0"
                  >
                    <span>{loc.explore}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
