"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Locale, getLocalizedPath, getLocaleFromPathname } from "@/i18n/config";

interface ProductItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  imageSrc: string;
  images?: string[];
  imageAlt: string;
  badge: string;
  linkHref: string;
  linkText?: string;
  reverseLayout?: boolean;
}

const baseProducts: ProductItem[] = [
  {
    id: "digital-humans",
    number: "01",
    title: "AI Digital Humans",
    subtitle: "Real-Time Multilingual Autonomous Avatars",
    description:
      "Intelligent, empathetic AI avatars designed to communicate naturally with customers across 180+ global languages, retail sales floors, and hospital lobbies with hyper-realistic lip synchronization and custom voice cloning.",
    tags: ["180+ Global Languages", "Voice Reference Cloning", "Low-Latency Vocal Reply", "Empathetic Presence"],
    imageSrc: "/products/digital-humans/digital-human-dashboard.jpg",
    imageAlt: "DIHUAVA AI Digital Human Platform",
    badge: "Autonomous Workforce",
    linkHref: "/products/ai-digital-human",
    linkText: "Explore DIHUAVA AI Digital Human Platform",
  },
  {
    id: "hologram-box",
    number: "02",
    title: "AI Hologram Box",
    subtitle: "3D Volumetric Hardware Enclosure",
    description:
      "Bring intelligent AI Digital Humans into physical environments through life-sized 3D holographic experiences supporting 180+ global languages, interactive voice recognition, and 100% on-device private processing.",
    tags: ["55'', 65'', 75'', 86'' Enclosures", "3D Volumetric Depth", "Air-Gapped Offline AI", "High-Footfall Enclosure"],
    imageSrc: "/products/digital-humans/digital-human-new.png",
    images: [
      "/products/digital-humans/digital-human-new.png",
      "/products/hologram-box/hologram-box-saree.jpg",
    ],
    imageAlt: "3D AI Holographic Display Unit",
    badge: "Life-Sized 3D Hardware",
    linkHref: "/products/holographic-display",
    linkText: "Explore 3D Hologram Display Box",
    reverseLayout: true,
  },
  {
    id: "spatial-display",
    number: "03",
    title: "Spatial Display",
    subtitle: "Glasses-Free 3D Interactive Screen",
    description:
      "Transform digital consultations into immersive volumetric experiences without 3D glasses. Engineered for VIP banking desks, luxury brand showcases, and medical consultation stations.",
    tags: ["32'', 43'', 55'', 65'', 75'', 86'' Sizes", "Glasses-Free 3D", "Executive Desk Unit", "Ultra-High Contrast", "Real-Time Interaction"],
    imageSrc: "/products/spatial-display/spatial-display.png",
    imageAlt: "Glasses-Free 3D Spatial Display",
    badge: "Glasses-Free Volumetric",
    linkHref: "/products/spatial-display",
    linkText: "Explore Glasses-Free 3D Spatial Display",
  },
  {
    id: "virtual-try-on",
    number: "04",
    title: "Virtual Try-On",
    subtitle: "Interactive AI Smart Mirror",
    description:
      "Enable customers to visualize products digitally before making a purchase, creating interactive shopping experiences with product visualization and 180+ global language voice guidance (apparel outfit previewing on active R&D roadmap).",
    tags: ["180+ Global Languages", "AI Smart Mirror", "Product Visualization", "Retail Experience"],
    imageSrc: "/products/virtual-try-on/virtual-try-on.png",
    imageAlt: "Virtual Try-On Smart Mirror Interactive Kiosk (Active R&D)",
    badge: "Interactive Retail (Active R&D)",
    linkHref: "/blog/what-is-virtual-try-on-technology",
    linkText: "Learn About Virtual Try-On Technology",
    reverseLayout: true,
  },
];

const LOCALIZED_PRODUCT_DATA: Record<Locale, Record<string, {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  badge: string;
  linkText: string;
}>> = {
  en: {
    "digital-humans": {
      title: "AI Digital Humans",
      subtitle: "Real-Time Multilingual Autonomous Avatars",
      description: "Intelligent, empathetic AI avatars designed to communicate naturally with customers across 180+ global languages, retail sales floors, and hospital lobbies with hyper-realistic lip synchronization and custom voice cloning.",
      tags: ["180+ Global Languages", "Voice Reference Cloning", "Low-Latency Vocal Reply", "Empathetic Presence"],
      badge: "Autonomous Workforce",
      linkText: "Explore DIHUAVA AI Digital Human Platform",
    },
    "hologram-box": {
      title: "AI Hologram Box",
      subtitle: "3D Volumetric Hardware Enclosure",
      description: "Bring intelligent AI Digital Humans into physical environments through life-sized 3D holographic experiences supporting 180+ global languages, interactive voice recognition, and 100% on-device private processing.",
      tags: ["55'', 65'', 75'', 86'' Enclosures", "3D Volumetric Depth", "Air-Gapped Offline AI", "High-Footfall Enclosure"],
      badge: "Life-Sized 3D Hardware",
      linkText: "Explore 3D Hologram Display Box",
    },
    "spatial-display": {
      title: "Spatial Display",
      subtitle: "Glasses-Free 3D Interactive Screen",
      description: "Transform digital consultations into immersive volumetric experiences without 3D glasses. Engineered for VIP banking desks, luxury brand showcases, and medical consultation stations.",
      tags: ["32'', 43'', 55'', 65'', 75'', 86'' Sizes", "Glasses-Free 3D", "Executive Desk Unit", "Ultra-High Contrast", "Real-Time Interaction"],
      badge: "Glasses-Free Volumetric",
      linkText: "Explore Glasses-Free 3D Spatial Display",
    },
    "virtual-try-on": {
      title: "Virtual Try-On",
      subtitle: "Interactive AI Smart Mirror",
      description: "Enable customers to visualize products digitally before making a purchase, creating interactive shopping experiences with product visualization and 180+ global language voice guidance (apparel outfit previewing on active R&D roadmap).",
      tags: ["180+ Global Languages", "AI Smart Mirror", "Product Visualization", "Retail Experience"],
      badge: "Interactive Retail (Active R&D)",
      linkText: "Learn About Virtual Try-On Technology",
    },
  },
  zh: {
    "digital-humans": {
      title: "AI 数字人平台",
      subtitle: "实时多语言自主交互阿凡达",
      description: "智能且具同理心的 AI 数字人，专为在 180+ 种全球语言、零售商场和医院大堂中与顾客自然沟通而设计，具备超逼真唇形同步和端侧声音克隆能力。",
      tags: ["180+ 种全球语言", "自定义声音克隆", "低延迟语音应答", "同理心交互形态"],
      badge: "自主数字化员工",
      linkText: "探索 DIHUAVA AI 数字人软件平台",
    },
    "hologram-box": {
      title: "3D 全息显示舱",
      subtitle: "立体全息物理硬件展示柜",
      description: "将智能 AI 数字人带入现实物理场景，提供 1:1 等身比例的 3D 全息视觉体验，支持 180+ 种全球语言、语音实时交互和 100% 端侧私有安全运算。",
      tags: ["55、65、75、86 英寸展示柜", "3D 空间体积感", "端侧物理隔离 AI", "高客流耐用机体"],
      badge: "1:1 等身 3D 全息硬件",
      linkText: "探索 3D 全息显示舱",
    },
    "spatial-display": {
      title: "裸眼 3D 空间显示屏",
      subtitle: "无需佩戴眼镜的 3D 交互屏幕",
      description: "无需佩戴任何 3D 眼镜或头显，即可将数字咨询转变为极具沉浸感的立体视觉体验。专为贵宾理财室、奢侈品专柜和医疗咨询台打造。",
      tags: ["32、43、55、65、75、86 英寸", "裸眼 3D 立体显示", "高管办公与柜台", "超高对比度", "实时交互反应"],
      badge: "裸眼 3D 空间交互",
      linkText: "探索裸眼 3D 空间显示屏",
    },
    "virtual-try-on": {
      title: "虚拟试穿 AI 智能魔镜",
      subtitle: "交互式智能购物魔镜",
      description: "让顾客在购买前以数字化形式直观预览产品，通过生动的产品可视化与 180+ 种全球语言语音导购打造未来零售交互体验（服装试穿技术处于主动研发阶段）。",
      tags: ["180+ 种全球语言", "AI 智能魔镜", "产品直观可视化", "未来零售购物体验"],
      badge: "互动零售（主动研发中）",
      linkText: "了解虚拟试穿与智能魔镜技术",
    },
  },
  ru: {
    "digital-humans": {
      title: "ИИ Цифровые Люди",
      subtitle: "Автономные многоязычные аватары в реальном времени",
      description: "Интеллектуальные цифровые сотрудники с высокой точностью синхронизации губ и клонированием голоса на 180+ языках для розничной торговли и медицинских центров.",
      tags: ["180+ мировых языков", "Клонирование голоса", "Низкая задержка ответа", "Эмпатичное общение"],
      badge: "Цифровая рабочая сила",
      linkText: "Изучить платформу DIHUAVA",
    },
    "hologram-box": {
      title: "AI Голографический Бокс",
      subtitle: "Объемный аппаратный комплекс 3D",
      description: "Переносите цифровых людей в реальный мир с эффектом присутствия 1:1 в натуральную величину: поддержка 180+ языков, распознавание голоса и 100% локальная обработка.",
      tags: ["Корпуса 55'', 65'', 75'', 86''", "Объемная 3D глубина", "Локальный изолированный ИИ", "Для высокой проходимости"],
      badge: "Полноростовое 3D оборудование",
      linkText: "Изучить 3D Голографический Бокс",
    },
    "spatial-display": {
      title: "Пространственный Дисплей",
      subtitle: "Безочковый интерактивный экран 3D",
      description: "Превращайте консультации в объемный иммерсивный опыт без 3D-очков. Разработано для VIP-зон банков, бутиков и медицинских кабинетов.",
      tags: ["Размеры 32'', 43'', 55'', 65'', 75'', 86''", "3D без очков", "Для рабочих столов и стоек", "Ультравысокий контраст", "Взаимодействие в реальном времени"],
      badge: "Безочковая объемная визуализация",
      linkText: "Изучить 3D пространственный дисплей",
    },
    "virtual-try-on": {
      title: "Virtual Try-On",
      subtitle: "Интерактивное ИИ-зеркало",
      description: "Позвольте покупателям виртуально оценивать товары перед покупкой с поддержкой голосовых подсказок на 180+ языках (примерка одежды находится на этапе активных R&D разработок).",
      tags: ["180+ мировых языков", "Умное ИИ-зеркало", "Визуализация товаров", "Опыт в ритейле"],
      badge: "Интерактивный ритейл (R&D)",
      linkText: "Узнать о технологии Virtual Try-On",
    },
  },
  es: {
    "digital-humans": {
      title: "Humanos Digitales con IA",
      subtitle: "Avatares autónomos multilingües en tiempo real",
      description: "Avatares inteligentes diseñados para interactuar naturalmente con los clientes en más de 180 idiomas, con sincronización labial hiperrealista y clonación de voz personalizada.",
      tags: ["Más de 180 idiomas", "Clonación de voz", "Respuesta de baja latencia", "Presencia empática"],
      badge: "Fuerza laboral autónoma",
      linkText: "Explorar plataforma DIHUAVA",
    },
    "hologram-box": {
      title: "Cabina Holográfica con IA",
      subtitle: "Caja de hardware volumétrico 3D",
      description: "Lleve humanos digitales inteligentes a entornos físicos con experiencias holográficas 3D a escala 1:1, reconocimiento de voz y procesamiento 100% privado en el dispositivo.",
      tags: ["Vitrinas de 55'', 65'', 75'' y 86''", "Profundidad volumétrica 3D", "IA local sin conexión", "Gabinete de alta resistencia"],
      badge: "Hardware 3D a escala real",
      linkText: "Explorar cabina holográfica 3D",
    },
    "spatial-display": {
      title: "Pantalla Espacial 3D",
      subtitle: "Pantalla interactiva 3D sin gafas",
      description: "Transforme consultas comerciales en experiencias volumétricas inmersivas sin necesidad de gafas 3D. Diseñada para escritorios bancarios VIP, tiendas de lujo y consultas médicas.",
      tags: ["Tamaños 32'', 43'', 55'', 65'', 75'' y 86''", "3D sin gafas", "Unidad de escritorio ejecutivo", "Contraste ultra alto", "Interacción en tiempo real"],
      badge: "Volumétrico sin gafas",
      linkText: "Explorar pantalla espacial 3D",
    },
    "virtual-try-on": {
      title: "Probador Virtual",
      subtitle: "Espejo inteligente interactivo con IA",
      description: "Permita que los clientes visualicen productos digitalmente antes de comprar, creando experiencias de compra interactivas con guía por voz en más de 180 idiomas (módulo de ropa en I+D activo).",
      tags: ["Más de 180 idiomas", "Espejo inteligente con IA", "Visualización de productos", "Experiencia de compra"],
      badge: "Comercio interactivo (I+D activo)",
      linkText: "Conocer la tecnología de probador virtual",
    },
  },
  fr: {
    "digital-humans": {
      title: "Humains Virtuels IA",
      subtitle: "Avatars autonomes multilingues en temps réel",
      description: "Des avatars intelligents et empathiques conçus pour dialoguer naturellement avec vos clients en plus de 180 langues, avec synchronisation labiale ultra-précise et clonage vocal.",
      tags: ["180+ langues mondiales", "Clonage de voix de marque", "Réponse vocale instantanée", "Présence empathique"],
      badge: "Personnel numérique autonome",
      linkText: "Découvrir la plateforme DIHUAVA",
    },
    "hologram-box": {
      title: "Boîtier Holographique IA",
      subtitle: "Enceinte matérielle volumétrique 3D",
      description: "Donnez vie à vos humains virtuels dans le monde réel grâce à des affichages holographiques 3D à l'échelle 1:1, avec reconnaissance vocale et traitement 100% privé sur l'appareil.",
      tags: ["Formats 55'', 65'', 75'', 86''", "Profondeur volumétrique 3D", "IA locale hors-ligne", "Enceinte pour lieux publics"],
      badge: "Matériel 3D grandeur nature",
      linkText: "Découvrir le boîtier holographique 3D",
    },
    "spatial-display": {
      title: "Écran Spatial 3D",
      subtitle: "Écran interactif 3D sans lunettes",
      description: "Transformez vos échanges numériques en une expérience volumétrique saisissante sans lunettes 3D. Conçu pour les comptoirs VIP bancaires, le luxe et les stations de santé.",
      tags: ["Tailles 32'', 43'', 55'', 65'', 75'', 86''", "3D sans lunettes", "Format bureau de direction", "Contraste ultra-élevé", "Interaction instantanée"],
      badge: "Volumétrique sans lunettes",
      linkText: "Découvrir l'écran spatial 3D",
    },
    "virtual-try-on": {
      title: "Essayage Virtuel",
      subtitle: "Miroir connecté interactif avec IA",
      description: "Permettez à vos clients de visualiser les produits avant l'achat grâce à une immersion interactive et une assistance vocale en 180+ langues (essayage de tenues en R&D active).",
      tags: ["180+ langues mondiales", "Miroir connecté IA", "Visualisation de produits", "Expérience boutique"],
      badge: "Retail interactif (R&D active)",
      linkText: "En savoir plus sur l'essayage virtuel",
    },
  },
};

export default function ProductShowcase() {
  const [hologramIndex, setHologramIndex] = useState(0);
  const pathname = usePathname();
  const currentLocale: Locale = getLocaleFromPathname(pathname);
  const lPath = (path: string) => getLocalizedPath(path, currentLocale);
  const locData = LOCALIZED_PRODUCT_DATA[currentLocale] || LOCALIZED_PRODUCT_DATA.en;

  useEffect(() => {
    const timer = setInterval(() => {
      setHologramIndex((prev) => (prev + 1) % 2);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden bg-[var(--lp-bg)] px-4 py-20 sm:px-6 md:py-28 text-[var(--lp-ink)]">
      <div className="relative mx-auto max-w-[1200px]">
        <div className="divide-y divide-[var(--lp-line)]">
          {baseProducts.map((product) => {
            const locItem = locData[product.id];
            const title = locItem?.title || product.title;
            const subtitle = locItem?.subtitle || product.subtitle;
            const description = locItem?.description || product.description;
            const tags = locItem?.tags || product.tags;
            const badge = locItem?.badge || product.badge;
            const linkText = locItem?.linkText || product.linkText;
            const activeImg = product.images ? product.images[hologramIndex] : product.imageSrc;

            return (
              <div key={product.id} className="py-20 first:pt-0 last:pb-0">
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className={`grid gap-12 lg:grid-cols-2 lg:items-center ${
                    product.reverseLayout ? "lg:grid-flow-dense" : ""
                  }`}
                >
                  {/* HARDWARE PREVIEW CONTAINER */}
                  <div className={`group relative ${product.reverseLayout ? "lg:col-start-2" : ""}`}>
                    <div className="relative overflow-hidden rounded-[28px] border border-[var(--lp-line)] bg-[var(--lp-tile)] p-3 shadow-[var(--lp-shadow-card)]">
                      <div className={`relative w-full overflow-hidden rounded-2xl bg-[#0B1224] ${
                        product.id === "digital-humans" ? "aspect-[16/11]" : product.id === "virtual-try-on" ? "aspect-square max-w-[480px] mx-auto" : "aspect-[3/4] max-w-[440px] mx-auto"
                      }`}>
                        {/* Live Status Badge */}
                        <div className="absolute top-4 left-4 z-20 flex items-center gap-2 rounded-full border border-[var(--lp-line)] bg-white/90 px-3.5 py-1.5 backdrop-blur-md shadow-xs">
                          <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--lp-accent)] opacity-75" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--lp-accent)]" />
                          </span>
                          <span className="text-[11px] font-semibold tracking-wider text-[var(--lp-ink)] uppercase">
                            {badge}
                          </span>
                        </div>

                        <Image
                          src={activeImg}
                          alt={product.imageAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className={
                            product.id === "spatial-display" || product.id === "digital-humans" || product.id === "hologram-box"
                              ? "object-contain bg-[#0B1224] p-3 transition-transform duration-700 group-hover:scale-105"
                              : "object-contain bg-[#0B1224] p-3 transition-transform duration-700 group-hover:scale-105"
                          }
                        />
                      </div>
                    </div>
                  </div>

                  {/* PRODUCT DETAILS */}
                  <div className={product.reverseLayout ? "lg:col-start-1" : ""}>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold tracking-wider text-[var(--lp-accent)]">
                        {product.number}
                      </span>
                      <span className="rounded-full border border-[var(--lp-line)] bg-[var(--lp-tile)] px-3 py-1 text-[11px] font-medium tracking-wide text-[var(--lp-muted)]">
                        {subtitle}
                      </span>
                    </div>

                    <h2 className="mt-4 text-3xl font-bold tracking-tight text-[var(--lp-ink)] sm:text-4xl">
                      {title}
                    </h2>

                    <p className="mt-4 text-base leading-7 text-[var(--lp-ink-2)] sm:text-lg">
                      {description}
                    </p>

                    {/* Feature tags */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--lp-line)] bg-[var(--lp-card)] px-3.5 py-1.5 text-xs font-medium text-[var(--lp-ink)] shadow-2xs"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-[var(--lp-accent)]" />
                          <span>{tag}</span>
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 flex items-center gap-4">
                      <Link
                        href={lPath(product.linkHref)}
                        className="group/link inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--lp-ink)] px-6 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_1px_2px_rgba(17,17,19,0.24)] transition-all hover:bg-[#2A2A2F] active:scale-[0.98] cursor-pointer"
                      >
                        <span>{linkText}</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
