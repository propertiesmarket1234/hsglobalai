import type { Metadata } from "next";
import {
  getLocalizedAlternates,
  getOpenGraphLocale,
  isValidNonDefaultLocale,
  type NonDefaultLocale,
} from "./config";

type PageKey =
  | "home"
  | "about"
  | "blog"
  | "contact"
  | "downloadCenter"
  | "events"
  | "faq"
  | "industries"
  | "refundPolicy";

interface PageText {
  /** Without the brand name, which localizePageMetadata adds. */
  title: string;
  description: string;
}

const PAGE_PATHS: Record<PageKey, string> = {
  home: "/",
  about: "/about",
  blog: "/blog",
  contact: "/contact",
  downloadCenter: "/contact/download-center",
  events: "/events",
  faq: "/faq",
  industries: "/industries",
  refundPolicy: "/refund-policy",
};

const PAGE_TEXT: Record<NonDefaultLocale, Record<PageKey, PageText>> = {
  es: {
    home: {
      title: "Humanos Digitales IA y Hologramas para Empresas",
      description:
        "Implemente Humanos Digitales IA DIHUAVA 100% sin conexión, cajas holográficas 3D y pantallas espaciales sin gafas para atender a sus clientes. Reserve una demo.",
    },
    about: {
      title: "Sobre Nosotros | Humanos Digitales IA",
      description:
        "Conozca HS GLOBAL SG PTE LTD: innovación en Humanos Digitales IA, procesamiento neuronal en el dispositivo y pantallas espaciales 3D para empresas de todo el mundo.",
    },
    blog: {
      title: "Artículos y Recursos sobre IA",
      description:
        "Lea análisis técnicos, casos de uso empresariales y guías sectoriales sobre Humanos Digitales IA, LLM en el dispositivo, pantallas holográficas 3D e IA espacial.",
    },
    contact: {
      title: "Contacte con Ventas y Reserve una Demo",
      description:
        "Reserve una demo en vivo de los Humanos Digitales IA sin conexión DIHUAVA, las cajas holográficas 3D y las pantallas espaciales. Solicite precios para empresas.",
    },
    downloadCenter: {
      title: "Centro de Descargas y Fichas Técnicas",
      description:
        "Acceda a fichas técnicas, especificaciones de producto y documentación empresarial de los Humanos Digitales IA DIHUAVA y las cajas holográficas 3D.",
    },
    events: {
      title: "Exposiciones de Hologramas IA y Eventos",
      description:
        "Vea las cajas holográficas 3D y los Humanos Digitales IA de HS Global AI en ferias, exposiciones y activaciones de marca. Reserve una demostración para su evento.",
    },
    faq: {
      title: "Preguntas Frecuentes: Humanos Digitales IA",
      description:
        "Respuestas sobre los Humanos Digitales IA DIHUAVA, las cajas holográficas 3D, los requisitos de hardware, la privacidad de los datos y la integración.",
    },
    industries: {
      title: "Humanos Digitales IA por Sector",
      description:
        "Descubra soluciones de Humanos Digitales IA y cajas holográficas para banca, comercio, salud, servicios corporativos, turismo y educación.",
    },
    refundPolicy: {
      title: "Política de Reembolso",
      description:
        "Política de reembolso de HS GLOBAL SG PTE LTD para los paquetes de créditos de avatar DIHUAVA: validez de 30 días, devolución automática por generaciones fallidas y facturación.",
    },
  },
  fr: {
    home: {
      title: "Humains Virtuels IA et Hologrammes d'Entreprise",
      description:
        "Déployez les Humains Virtuels IA DIHUAVA 100% hors ligne, des boîtes holographiques 3D et des écrans spatiaux sans lunettes pour vos clients. Réservez une démo.",
    },
    about: {
      title: "À Propos | Humains Virtuels IA d'Entreprise",
      description:
        "Découvrez HS GLOBAL SG PTE LTD : innovation en Humains Virtuels IA, traitement neuronal sur l'appareil et écrans spatiaux 3D pour les entreprises du monde entier.",
    },
    blog: {
      title: "Analyses et Ressources sur l'IA",
      description:
        "Analyses techniques, études de cas et guides sectoriels sur les Humains Virtuels IA, les LLM sur l'appareil, les écrans holographiques 3D et l'IA spatiale.",
    },
    contact: {
      title: "Contacter les Ventes et Réserver une Démo",
      description:
        "Réservez une démo en direct des Humains Virtuels IA hors ligne DIHUAVA, des boîtes holographiques 3D et des écrans spatiaux. Demandez un tarif entreprise.",
    },
    downloadCenter: {
      title: "Téléchargements et Fiches Techniques",
      description:
        "Accédez aux fiches techniques, aux spécifications produit et à la documentation des Humains Virtuels IA DIHUAVA et des boîtes holographiques 3D.",
    },
    events: {
      title: "Salons et Événements Hologrammes IA",
      description:
        "Découvrez les boîtes holographiques 3D et les Humains Virtuels IA de HS Global AI sur les salons, expositions et événements de marque. Réservez une démonstration.",
    },
    faq: {
      title: "FAQ : Humains Virtuels IA et Hologrammes",
      description:
        "Réponses sur les Humains Virtuels IA DIHUAVA, les boîtes holographiques 3D, la configuration matérielle requise, la confidentialité des données et l'intégration.",
    },
    industries: {
      title: "Humains Virtuels IA par Secteur",
      description:
        "Découvrez nos solutions d'Humains Virtuels IA et de boîtes holographiques pour la banque, le commerce, la santé, les entreprises, le tourisme et l'éducation.",
    },
    refundPolicy: {
      title: "Politique de Remboursement",
      description:
        "Politique de remboursement de HS GLOBAL SG PTE LTD pour les packs de crédits d'avatar DIHUAVA : validité de 30 jours, recrédit automatique en cas d'échec et facturation.",
    },
  },
  ru: {
    home: {
      title: "Цифровые люди с ИИ и голограммы для бизнеса",
      description:
        "Цифровые люди DIHUAVA с ИИ, работающие на 100% офлайн, 3D-голографические кубы и пространственные дисплеи без очков для работы с клиентами. Закажите демо.",
    },
    about: {
      title: "О компании | Цифровые люди с ИИ",
      description:
        "Узнайте о HS GLOBAL SG PTE LTD: цифровые люди с ИИ, нейросетевая обработка на устройстве и пространственные 3D-дисплеи для компаний по всему миру.",
    },
    blog: {
      title: "Статьи и материалы об ИИ",
      description:
        "Технические обзоры, примеры внедрения и отраслевые руководства о цифровых людях с ИИ, локальных LLM, 3D-голографических дисплеях и пространственном ИИ.",
    },
    contact: {
      title: "Связаться с нами и заказать демо",
      description:
        "Закажите живую демонстрацию офлайн цифровых людей DIHUAVA, 3D-голографических кубов и пространственных дисплеев. Запросите цены для бизнеса.",
    },
    downloadCenter: {
      title: "Центр загрузок и технические описания",
      description:
        "Технические описания, спецификации продуктов и документация для бизнеса по цифровым людям DIHUAVA с ИИ и 3D-голографическим кубам.",
    },
    events: {
      title: "Выставки ИИ-голограмм и мероприятия",
      description:
        "3D-голографические кубы и цифровые люди HS Global AI на международных выставках и бренд-мероприятиях. Закажите голографическую демонстрацию для своего события.",
    },
    faq: {
      title: "Вопросы о цифровых людях и голограммах",
      description:
        "Ответы на частые вопросы о цифровых людях DIHUAVA с ИИ, 3D-голографических кубах, требованиях к оборудованию, конфиденциальности данных и интеграции.",
    },
    industries: {
      title: "Цифровые люди с ИИ по отраслям",
      description:
        "Решения с цифровыми людьми и голографическими кубами для банков, розничной торговли, здравоохранения, корпоративных услуг, туризма и образования.",
    },
    refundPolicy: {
      title: "Политика возврата средств",
      description:
        "Политика возврата HS GLOBAL SG PTE LTD для пакетов кредитов на аватары DIHUAVA: срок действия 30 дней, автоматический возврат кредитов при сбое генерации и условия оплаты.",
    },
  },
  zh: {
    home: {
      title: "企业级 AI 数字人与 3D 全息解决方案",
      description:
        "部署 100% 离线运行的 DIHUAVA AI 数字人、3D 全息舱与裸眼 3D 空间显示屏，提升企业客户互动体验。立即预约演示。",
    },
    about: {
      title: "关于我们 | 企业级 AI 数字人",
      description:
        "了解 HS GLOBAL SG PTE LTD：专注于 AI 数字人、端侧神经网络处理与 3D 空间显示硬件创新，服务全球企业客户。",
    },
    blog: {
      title: "AI 洞察与资源",
      description:
        "阅读关于 AI 数字人、端侧大语言模型、3D 全息显示与空间 AI 的技术洞察、企业案例与行业指南。",
    },
    contact: {
      title: "联系销售并预约现场演示",
      description:
        "预约 DIHUAVA 离线 AI 数字人、3D 全息舱与空间显示屏的现场演示，并获取企业报价。",
    },
    downloadCenter: {
      title: "下载中心与产品规格表",
      description:
        "获取 DIHUAVA AI 数字人与 3D 全息舱的技术规格表、产品说明与企业文档。",
    },
    events: {
      title: "AI 全息展会与现场活动",
      description:
        "在全球展会、展览与品牌活动中体验 HS Global AI 的 3D 全息舱与 AI 数字人。欢迎预约活动全息展示。",
    },
    faq: {
      title: "AI 数字人与全息舱常见问题",
      description:
        "解答关于 DIHUAVA AI 数字人、3D 全息舱规格、端侧硬件要求、数据隐私与系统集成的常见问题。",
    },
    industries: {
      title: "AI 数字人行业解决方案",
      description:
        "了解面向银行、零售、医疗、企业服务、文旅与教育行业的 AI 数字人与全息舱解决方案。",
    },
    refundPolicy: {
      title: "退款政策",
      description:
        "HS GLOBAL SG PTE LTD 关于 DIHUAVA 数字人点数包的退款政策：点数 30 天有效、生成失败自动返还及账单条款。",
    },
  },
};

/** Builds a translated page's metadata from the English page's, replacing its title, description, URL and locale. */
export function localizePageMetadata(
  baseMetadata: Metadata,
  page: PageKey,
  lang: string
): Metadata {
  const path = PAGE_PATHS[page];
  const url = `https://www.hsglobalai.com/${lang}${path === "/" ? "" : path}`;
  const shared = {
    ...baseMetadata,
    alternates: getLocalizedAlternates(path, lang),
    openGraph: { ...baseMetadata.openGraph, url, locale: getOpenGraphLocale(lang) },
  };

  if (!isValidNonDefaultLocale(lang)) return shared;

  const { title, description } = PAGE_TEXT[lang][page];
  // The home page leads with the brand; every other page ends with it.
  const fullTitle = page === "home" ? `HS Global AI | ${title}` : `${title} | HS Global AI`;

  return {
    ...shared,
    title: { absolute: fullTitle },
    description,
    openGraph: { ...shared.openGraph, title: fullTitle, description },
    twitter: { ...baseMetadata.twitter, title: fullTitle, description },
  };
}
