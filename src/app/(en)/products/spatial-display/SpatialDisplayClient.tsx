"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Maximize,
  Eye,
  Target,
  Zap,
  ShoppingBag,
  Building2,
  Stethoscope,
  GraduationCap,
  Castle,
  HelpCircle,
  CheckCircle2,
  Monitor,
  Sparkles,
  Layers,
  ShieldCheck,
  ArrowRight,
  Download,
  Plus,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { getDictionary } from "@/i18n/getDictionary";
import { Locale, getLocaleFromPathname, getLocalizedPath } from "@/i18n/config";

const spatialFeatures = [
  {
    title: "Ultra-Slim 6 cm Profile & 4K Ultra HD",
    description:
      "Engineered with an ultra-thin 6 cm depth profile featuring a high-precision 4K Ultra HD touch screen panel for true volumetric spatial depth.",
    icon: Maximize,
    badge: "6 cm Ultra-Slim 4K",
  },
  {
    title: "Volumetric 3D Visuals",
    description:
      "Advanced lenticular light-field spatial optics enabling natural 3D depth perception without requiring specialized wearables or headsets.",
    icon: Eye,
    badge: "3D Spatial Optics",
  },
  {
    title: "Real-Time Optical Eye Tracking",
    description:
      "High-speed precision camera sensors continuously track viewer eye position, dynamically rendering perspective shifts for crisp, stereoscopic 3D clarity from any angle.",
    icon: Target,
    badge: "Eye Tracking AI",
  },
  {
    title: "DIHUAVA AI Integration",
    description:
      "Seamlessly connects with the DIHUAVA platform to deliver interactive AI Digital Humans, conversational experiences, and 3D content in true spatial depth.",
    icon: Zap,
    badge: "Interactive Avatars",
  },
];

const definitionPoints = [
  {
    title: "Immersive Visual Display",
    description:
      "Delivers realistic 3D volumetric visual depth perception directly to viewer eyes without requiring specialized glasses or AR/VR headsets.",
    icon: Eye,
  },
  {
    title: "3D & Spatial Presentation",
    description:
      "Presents products, architectural models, and graphics with true spatial depth, turning 2D visual media into engaging stereoscopic assets.",
    icon: Layers,
  },
  {
    title: "Interactive Experience",
    description:
      "Combines a responsive multi-touch glass panel with real-time optical eye-tracking sensors to adapt perspective as viewers move.",
    icon: Target,
  },
  {
    title: "AI Digital Human Integration",
    description:
      "Serves as an immersive physical stage for DIHUAVA AI Digital Human avatars to converse with visitors in real-time.",
    icon: Zap,
  },
  {
    title: "Enterprise & Visitor Engagement",
    description:
      "Engineered for high-traffic physical customer environments to transform passive signage into active engagement touchpoints.",
    icon: Building2,
  },
];

const spatialIndustries = [
  {
    title: "Retail & Shopping",
    category: "Commercial Showcase",
    description:
      "Interactive product visualization, guided shopping experiences, and 3D luxury product demonstrations.",
    link: "/industries/retail",
    icon: ShoppingBag,
  },
  {
    title: "Corporate & Enterprise",
    category: "Lobby & Reception",
    description:
      "Interactive reception desks, building directory assistance, executive presentations, and visitor onboarding.",
    link: "/industries/corporate",
    icon: Building2,
  },
  {
    title: "Healthcare & Clinics",
    category: "Patient Guidance",
    description:
      "Patient information assistance, hospital department wayfinding, and interactive medical education.",
    link: "/industries/healthcare",
    icon: Stethoscope,
  },
  {
    title: "Education & Training",
    category: "Interactive Learning",
    description:
      "STEM learning demonstrations, complex 3D model exploration, and immersive training environments.",
    link: "/industries/education",
    icon: GraduationCap,
  },
  {
    title: "Hospitality & Tourism",
    category: "Visitor Services",
    description:
      "Hotel concierge assistance, regional destination exploration, and interactive cultural storytelling.",
    link: "/industries/tourism",
    icon: Castle,
  },
  {
    title: "Museums & Public Spaces",
    category: "Exhibition Docent",
    description:
      "Interactive exhibit storytelling, public information kiosks, and high-impact visitor engagement.",
    link: "/industries/tourism",
    icon: HelpCircle,
  },
];

const businessValues = [
  {
    title: "Attract Foot Traffic & Visitor Attention",
    description:
      "Captures visual attention in busy retail stores, trade shows, and lobbies using glasses-free 3D spatial visual impact.",
    icon: Sparkles,
  },
  {
    title: "Present Complex Products Visually",
    description:
      "Showcases intricate 3D product designs, internal component breakdowns, and architectural layouts in volumetric detail.",
    icon: Layers,
  },
  {
    title: "Explain Information Interactively",
    description:
      "Replaces static display screens with touch-responsive and voice-guided conversational information delivery.",
    icon: Zap,
  },
  {
    title: "Elevate Visitor Engagement",
    description:
      "Creates memorable physical interactions that increase visitor dwell time and strengthen brand confidence.",
    icon: CheckCircle2,
  },
  {
    title: "Connect AI Digital Humans to Physical Spaces",
    description:
      "Provides a physical volumetric stage for DIHUAVA AI Digital Humans to greet visitors, answer questions, and guide customers.",
    icon: Monitor,
  },
];

const comparisonData = [
  {
    feature: "Visual Depth & Presentation",
    conventional: "Flat 2D image output; single focal plane view",
    spatial: "Volumetric 3D spatial depth perception without specialized glasses",
  },
  {
    feature: "Viewer Interaction",
    conventional: "Passive viewing or basic 2D touch menu navigation",
    spatial: "Multi-touch glass surface paired with real-time optical eye-tracking perspective shifts",
  },
  {
    feature: "AI Avatar Integration",
    conventional: "Standard 2D flat video avatar overlay",
    spatial: "Immersive 3D visual stage rendering for lifelike DIHUAVA AI Digital Humans",
  },
  {
    feature: "Deployment Environments",
    conventional: "Standard digital signage, broadcast screens, and basic video loops",
    spatial: "High-impact retail showcases, corporate lobbies, healthcare guidance, and exhibition centers",
  },
  {
    feature: "Perspective Adaptation",
    conventional: "Static viewing angle; visual perspective distorts off-center",
    spatial: "Dynamic eye-tracking sensor adjusts 3D perspective to match viewer position",
  },
];

const spatialSpecs = [
  { label: "Available Sizes", value: '32-inch, 43-inch, 55-inch, 65-inch, 75-inch, 86-inch' },
  { label: "Profile Thickness", value: "Ultra-Slim 6 cm Body Thickness" },
  { label: "Display & Touch Panel", value: "Spatial Display Touch Screen with 4K Ultra HD Resolution" },
  { label: "3D Display Technology", value: "Light-Field Spatial Optical Panel" },
  { label: "Optical Tracking Sensor", value: "High-Speed Real-Time Optical Eye & Motion Camera" },
  { label: "AI Software Compatibility", value: "DIHUAVA AI Platform (Runs 100% offline on-device by default)" },
  { label: "3D Asset Compatibility", value: "DIHUAVA 3D Avatars, OBJ/FBX 3D Models, Real-Time Unity/Unreal Engine" },
  { label: "Documentation", value: "Spatial Display Data Sheet, Product Specifications PDF" },
];

const faqsList = [
  {
    q: "What is a Spatial Display?",
    a: "Spatial Display is a glasses-free 3D display technology that uses spatial optical techniques to present immersive visual depth directly to viewers without requiring 3D glasses or headsets. HS Global AI's Spatial Display seamlessly integrates with DIHUAVA AI Digital Humans for interactive customer and enterprise experiences.",
  },
  {
    q: "Is the Spatial Display completely glasses-free?",
    a: "Yes. Spatial Display features lenticular light-field optical technology paired with real-time optical eye tracking to deliver natural stereoscopic 3D depth perception directly to viewer eyes without specialized eyewear or AR/VR headsets.",
  },
  {
    q: "What sizes are available for commercial deployment?",
    a: "Spatial Display is available in six confirmed screen sizes: 32-inch, 43-inch, 55-inch, 65-inch, 75-inch, and 86-inch 4K Ultra HD touch panels.",
  },
  {
    q: "How does the DIHUAVA AI software integrate with Spatial Display?",
    a: "Spatial Display acts as the physical 3D volumetric display hardware layer, while DIHUAVA serves as the AI software intelligence layer. DIHUAVA powers real-time AI Digital Human avatars, speech recognition, local document RAG, and multilingual conversations on the Spatial Display screen.",
  },
  {
    q: "What is the key difference between Spatial Display and an AI Hologram Box?",
    a: "Spatial Display is an ultra-slim 6 cm glasses-free 3D display screen panel using light-field spatial optics. The AI Hologram Box is a 3D glass enclosure showcase designed for life-size 1:1 holographic avatar presentations. Both hardware platforms connect to the DIHUAVA AI software engine.",
  },
  {
    q: "Where can Spatial Display be deployed in enterprise settings?",
    a: "Spatial Display is purpose-built for high-traffic commercial environments including retail luxury showcases, corporate lobbies, hospital wayfinding, educational facilities, hospitality concierge desks, museums, and public exhibitions.",
  },
  {
    q: "How do commercial pricing and quotes work for 3D Spatial Displays?",
    a: "Commercial quotes depend on the selected 4K panel size (32-inch, 43-inch, 55-inch, 65-inch, 75-inch, or 86-inch), wall-mount or freestanding kiosk configuration, and optional DIHUAVA offline AI software licensing. Contact HS Global AI for a project-specific quote or download the Spatial Display datasheet from the Download Center.",
  },
  {
    q: "How do I choose between 32-inch, 43-inch, 55-inch, 65-inch, 75-inch, and 86-inch Spatial Display sizes?",
    a: "The 32-inch and 43-inch panels fit countertops, concierge desks, and luxury display cases; the 55-inch and 65-inch sizes suit retail aisles, clinic reception zones, and interactive kiosks; and the 75-inch and 86-inch 4K touch panels deliver large-format spatial visibility for showrooms, lobbies, and exhibitions.",
  },
];

const LOCALIZED_SPATIAL_FAQS: Record<Locale, { q: string; a: string }[]> = {
  en: faqsList,
  zh: [
    {
      q: "什么是裸眼 3D 空间显示屏 (Spatial Display)？",
      a: "Spatial Display 是一种裸眼 3D 显示技术，利用空间光场光学技术直接向观众呈现逼真的体积视觉深度，无需佩戴 3D 眼镜或头显。HS Global AI 的空间显示屏无缝连接 DIHUAVA AI 数字人平台，带来沉浸式交互体验。",
    },
    {
      q: "空间显示屏真的完全不需要佩戴 3D 眼镜吗？",
      a: "是的。空间显示屏采用柱状透镜光场光学面板，结合高精度实时人眼追踪传感器，直接向观众双眼呈现自然的立体 3D 深度感，完全摆脱任何特殊眼镜或 AR/VR 头显设备。",
    },
    {
      q: "商业部署支持哪些显示屏尺寸？",
      a: "空间显示屏提供 6 种标准商用尺寸：32 英寸、43 英寸、55 英寸、65 英寸、75 英寸和 86 英寸 4K Ultra HD 高清触控屏。",
    },
    {
      q: "DIHUAVA AI 软件如何与空间显示屏协同工作？",
      a: "空间显示屏作为物理硬件载体提供 3D 体积视觉呈现，而 DIHUAVA 作为软件智能大脑，在屏幕上实时运行 AI 数字人交互、语音识别、本地文档 RAG 检索以及多语言对话。",
    },
    {
      q: "空间显示屏与 3D 全息显示柜有什么主要区别？",
      a: "空间显示屏是 6 cm 超薄裸眼 3D 光场屏幕面板，适合壁挂或立式展屏；而全息显示柜 (Hologram Box) 是真人 1:1 比例的全息玻璃舱体。两款硬件均无缝搭载 DIHUAVA 端侧 AI 软件引擎。",
    },
    {
      q: "空间显示屏适合部署在哪些企业级场景？",
      a: "空间显示屏专为高客流商业环境打造，包括奢侈品零售展厅、企业总部大堂、医院智能导医、教学实训室、高端酒店礼宾前台、博物馆与公共展厅。",
    },
  ],
  ru: [
    {
      q: "Что такое Spatial Display (пространственный дисплей)?",
      a: "Spatial Display — это технология 3D-экрана без очков, использующая световую оптику для создания объемной глубины без гарнитур. Дисплей безупречно интегрируется с платформой цифровых людей DIHUAVA.",
    },
    {
      q: "Действительно ли очки не требуются?",
      a: "Да. Технология светового поля в сочетании с высокоскоростным оптическим трекингом взгляда направляет стереоскопическое изображение прямо в глаза зрителя без 3D-очков или шлемов.",
    },
    {
      q: "Какие размеры доступны для заказа?",
      a: "Spatial Display доступен в 6 диагоналях: 32\", 43\", 55\", 65\", 75\" и 86\" с сенсорной панелью 4K Ultra HD.",
    },
    {
      q: "Как ПО DIHUAVA работает со Spatial Display?",
      a: "Дисплей служит физическим оптическим носителем, а DIHUAVA — интеллектуальным ядром, обеспечивающим диалог с цифровым человеком, распознавание речи, локальный RAG и синхронизацию губ.",
    },
    {
      q: "В чем разница между Spatial Display и 3D Голокубом?",
      a: "Spatial Display — это ультратонкий экран 6 см для настенного или стоечного монтажа, а Голокуб — это объемный стеклянный бокс в человеческий рост 1:1. Оба устройства работают на движке DIHUAVA.",
    },
    {
      q: "Где применяется Spatial Display в бизнесе?",
      a: "Идеально подходит для ритейла, автосалонов, лобби корпораций, навигации в клиниках, образовательных центров и интерактивных музеев.",
    },
  ],
  es: [
    {
      q: "¿Qué es una Pantalla Espacial (Spatial Display)?",
      a: "Spatial Display es una tecnología de pantalla 3D sin gafas que utiliza óptica de campo de luz para presentar profundidad visual volumétrica sin gafas ni visores. Se integra a la perfección con los humanos digitales de DIHUAVA.",
    },
    {
      q: "¿Es una pantalla verdaderamente sin gafas?",
      a: "Sí. Combina óptica de campo de luz lenticular y seguimiento ocular en tiempo real para proyectar una visión estereoscópica 3D natural directamente a los ojos del espectador sin necesidad de visores.",
    },
    {
      q: "¿Qué tamaños están disponibles?",
      a: "Está disponible en seis tamaños comerciales: paneles táctiles 4K Ultra HD de 32, 43, 55, 65, 75 y 86 pulgadas.",
    },
    {
      q: "¿Cómo se integra el software DIHUAVA con Spatial Display?",
      a: "Spatial Display proporciona el soporte visual 3D físico, mientras que DIHUAVA actúa como el cerebro de IA para el avatar conversacional, reconocimiento de voz, RAG local y traducción multilingüe.",
    },
    {
      q: "¿Cuál es la diferencia entre Spatial Display y la Caja Holográfica?",
      a: "Spatial Display es una pantalla plana 3D ultradelgada de 6 cm, mientras que la Caja Holográfica es una cabina de cristal para avatares a escala 1:1 de cuerpo entero. Ambas plataformas utilizan el motor DIHUAVA.",
    },
    {
      q: "¿Dónde se puede desplegar en entornos corporativos?",
      a: "En escaparates de comercio minorista, recepciones corporativas, orientación hospitalaria, aulas interactivas, conserjerías de hoteles y exposiciones públicas.",
    },
  ],
  fr: [
    {
      q: "Qu'est-ce qu'un Écran Spatial (Spatial Display) ?",
      a: "Spatial Display est une technologie d'affichage 3D sans lunettes utilisant l'optique de champ de lumière pour offrir une profondeur visuelle volumétrique saisissante. Elle s'associe nativement aux humains digitaux DIHUAVA.",
    },
    {
      q: "L'écran fonctionne-t-il réellement sans lunettes ?",
      a: "Oui. Il associe des microlentilles optiques et un capteur de suivi oculaire en temps réel pour délivrer une perception 3D stéréoscopique naturelle directement aux yeux des spectateurs, sans casque ni lunettes.",
    },
    {
      q: "Quelles sont les dimensions disponibles pour le déploiement ?",
      a: "Spatial Display est disponible en 6 formats : écrans tactiles 4K Ultra HD de 32, 43, 55, 65, 75 et 86 pouces.",
    },
    {
      q: "Comment le logiciel DIHUAVA s'intègre-t-il à l'Écran Spatial ?",
      a: "L'Écran Spatial constitue la couche matérielle volumétrique 3D, tandis que DIHUAVA fournit l'intelligence IA : avatars interactifs, reconnaissance vocale, RAG de documents locaux et dialogues multilingues.",
    },
    {
      q: "Quelle différence entre l'Écran Spatial et la Boîte Holographique ?",
      a: "L'Écran Spatial est un panneau 3D ultra-fin de 6 cm, tandis que la Boîte Holographique est une vitrine en verre pour avatars grandeur nature 1:1. Les deux s'appuient sur le moteur DIHUAVA.",
    },
    {
      q: "Où peut-il être déployé en entreprise ?",
      a: "Boutiques et retail de prestige, halls d'entreprises, accueil hospitalier, musées, universités et salons d'exposition à fort passage.",
    },
  ],
};

export default function SpatialDisplayClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const pathname = usePathname();
  const currentLocale = getLocaleFromPathname(pathname);
  const dict = getDictionary(currentLocale);
  const sPage = (dict as any).spatialPage || {};
  const lPath = (path: string) => getLocalizedPath(path, currentLocale);

  const localizedSpecs = sPage.specs || spatialSpecs;
  const localizedDefPoints = sPage.definitionPoints || sPage.defPoints || definitionPoints;
  const localizedFeatures = (sPage.features || spatialFeatures).map((feat: any, idx: number) => ({
    ...spatialFeatures[idx],
    title: feat.title,
    description: feat.description,
    badge: feat.badge,
  }));
  const localizedIndustries = (sPage.industries || spatialIndustries).map((ind: any, idx: number) => ({
    ...spatialIndustries[idx],
    title: ind.title,
    category: ind.category,
    description: ind.description,
  }));
  const localizedBusinessValues = (sPage.businessValues || businessValues).map((val: any, idx: number) => ({
    ...businessValues[idx],
    title: val.title,
    description: val.description,
  }));
  const localizedComparison = sPage.comparisonRows || comparisonData;
  const localizedFaqs = LOCALIZED_SPATIAL_FAQS[currentLocale] || faqsList;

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
        name: sPage.breadcrumbProducts || "Products",
        item: `https://www.hsglobalai.com${lPath("/products")}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: sPage.breadcrumbCurrent || "Spatial Display",
        item: `https://www.hsglobalai.com${lPath("/products/spatial-display")}`,
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[var(--lp-bg)] text-[var(--lp-ink)] selection:bg-[var(--lp-accent)] selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Header />

      {/* HERO SECTION: SWIPECRAFT LIGHT AESTHETIC */}
      <section className="relative bg-white px-4 pt-32 pb-16 sm:px-6 md:pt-40 md:pb-24 border-b border-[var(--lp-line)]">
        <div className="mx-auto max-w-[1200px]">
          {/* Breadcrumb Navigation */}
          <div className="flex items-center gap-2 text-xs text-[var(--lp-muted)] mb-6">
            <Link href={lPath("/products")} className="hover:text-[var(--lp-ink)] transition-colors">
              {sPage.breadcrumbProducts || "Products"}
            </Link>
            <span>/</span>
            <span className="text-[var(--lp-ink)] font-semibold">{sPage.breadcrumbCurrent || "Spatial Display"}</span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="grid gap-12 lg:grid-cols-12 lg:items-center"
          >
            {/* Left Content */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--lp-line)] bg-[var(--lp-tile)] px-3.5 py-1.5 mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--lp-accent)] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--lp-accent)]" />
                </span>
                <span className="text-[12px] font-semibold uppercase tracking-wider text-[var(--lp-ink-2)]">
                  {sPage.heroBadge || "Naked-Eye 3D AI Display"}
                </span>
              </div>

              <h1 className="text-balance text-[40px] font-semibold leading-[1.04] tracking-[-0.04em] text-[var(--lp-ink)] sm:text-[54px] lg:text-[64px]">
                {sPage.heroTitle || "Spatial Display "}{" "}
                <span className="text-[var(--lp-muted)]">
                  {sPage.heroTitleHighlight || "(3D Volumetric)"}
                </span>
              </h1>

              <p className="mt-5 text-[16px] leading-[1.65] text-[var(--lp-ink-2)] sm:text-[18px] max-w-2xl">
                {sPage.heroDescription || "Naked-eye 3D spatial AI displays delivering glasses-free immersive visual experiences and real-time interactive avatars for high-impact commercial environments."}
                {sPage.heroInlineDesc1 || " Featuring an ultra-slim "}
                <strong>{sPage.heroInlineThick || "6 cm body thickness"}</strong>
                {sPage.heroInlineDesc2 || " and "}
                <strong>{sPage.heroInlinePanel || "4K Ultra HD touch screen panel"}</strong>
                {sPage.heroInlineDesc3 || ", available in "}
                <strong>{sPage.heroInlineSizes || '32", 43", 55", 65", 75", and 86"'}</strong>
                {sPage.heroInlineDesc4 || " display sizes. Also explore our life-size "}
                <Link href={lPath("/products/holographic-display")} className="text-[var(--lp-accent)] hover:underline font-semibold transition-colors">
                  {sPage.heroHologramLinkText || "AI Hologram Box enclosures"}
                </Link>
                .
              </p>

              {/* Size Selector Pills */}
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[var(--lp-muted)] mr-1">
                  Available Sizes:
                </span>
                {['32"', '43"', '55"', '65"', '75"', '86" (4K Touch)'].map((sz) => (
                  <span
                    key={sz}
                    className="rounded-full border border-[var(--lp-line)] bg-[var(--lp-card)] px-3 py-1 text-xs font-semibold text-[var(--lp-ink)] shadow-2xs"
                  >
                    {sz}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-col sm:flex-row items-center gap-3">
                <Link
                  href={lPath("/contact")}
                  className="group inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[var(--lp-ink)] px-6 text-sm sm:text-[15px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_1px_2px_rgba(17,17,19,0.24)] transition-all hover:bg-[#2A2A2F] active:scale-[0.98] cursor-pointer"
                >
                  <span>{(sPage.ctaPrimaryBtn || "Book Spatial Display Demo").replace(/→/g, "").trim()}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <a
                  href="/downloads/86_Inch_Spatial_Display_Data_Sheet.pdf"
                  download="86_Inch_Spatial_Display_Data_Sheet.pdf"
                  className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[var(--lp-line)] bg-white px-6 text-sm sm:text-[15px] font-semibold text-[var(--lp-ink)] shadow-xs transition-all hover:bg-[var(--lp-tile)] active:scale-[0.98] cursor-pointer"
                >
                  <Download className="h-4 w-4 text-[var(--lp-accent)]" />
                  <span>{sPage.ctaSecondaryBtn || "Download Spatial Datasheet (PDF)"}</span>
                </a>
              </div>
            </div>

            {/* Right Visual Image Showcase */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[400px] overflow-hidden rounded-[32px] border border-[var(--lp-line)] bg-[var(--lp-tile)] p-3.5 shadow-[var(--lp-shadow-card)]">
                <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-[#0F172A] border border-[var(--lp-line)] shadow-lg">
                  <Image
                    src="/products/spatial-display/spatial-display.png"
                    alt={sPage.imageAlt || "AI Spatial Display Volumetric Screen Showcase"}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-contain bg-[#0F172A] p-3"
                  />

                  <div className="pointer-events-none absolute top-3.5 left-3.5 z-10 flex items-center gap-2 rounded-full border border-white/20 bg-black/75 px-3.5 py-1.5 backdrop-blur-md">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--lp-accent)] opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--lp-accent)]" />
                    </span>
                    <span className="text-[11px] font-medium tracking-wider text-white uppercase">
                      {sPage.heroPillProfile || '6 cm Profile • 32"–86"'}
                    </span>
                  </div>
                </div>

                <div className="mt-3 rounded-2xl border border-[var(--lp-line)] bg-white p-3.5 shadow-2xs">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[var(--lp-ink)] font-semibold">{sPage.heroOverlayThickness || "6 CM PROFILE"}</span>
                    <span className="text-[var(--lp-accent-ink)] font-bold">4K ULTRA HD</span>
                  </div>
                  <p className="mt-1 text-xs leading-snug text-[var(--lp-muted)]">
                    {sPage.heroOverlayCaption || "Spatial Display Touch Screen with 4K Ultra HD volumetric depth perception"}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* KEY HARDWARE HIGHLIGHT SECTION */}
      <section className="relative overflow-hidden bg-[var(--lp-tile)] px-6 py-20 border-b border-[var(--lp-line)]">
        <div className="relative mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--lp-line)] bg-[var(--lp-card)] px-4 py-1.5 mb-6 shadow-2xs">
            <span className="text-xs font-bold tracking-widest text-[var(--lp-ink)] uppercase">
              {(sPage.hardwareHighlightBadge || "Confirmed Hardware Specifications").replace(/★/g, "").trim()}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--lp-ink)] mt-2 mb-4">
            {sPage.hardwareHighlightHeading || "6 cm Ultra-Slim 4K Naked-Eye 3D Display Specifications"}
          </h2>

          <div className="flex items-center justify-center gap-4 sm:gap-8 my-4">
            <div className="flex-1 max-w-[120px] sm:max-w-[220px] h-[2px] bg-[var(--lp-line)]" />
            <div className="text-6xl sm:text-8xl md:text-9xl font-bold tracking-tight text-[var(--lp-ink)] font-sans">
              6 cm
            </div>
            <div className="flex-1 max-w-[120px] sm:max-w-[220px] h-[2px] bg-[var(--lp-line)]" />
          </div>

          <h3 className="mt-6 text-2xl sm:text-4xl font-semibold tracking-tight text-[var(--lp-ink)] leading-tight">
            {sPage.hardwareHighlightTitle1 || "Spatial Display Touch Screen"}{" "}
            <span className="text-[var(--lp-accent)]">
              {sPage.hardwareHighlightTitle2 || "With 4K Ultra HD"}
            </span>
          </h3>

          <p className="mt-5 mx-auto max-w-2xl text-base sm:text-lg leading-8 text-[var(--lp-ink-2)]">
            {sPage.hardwareHighlightDesc || "Experience the fusion of high-precision touch sensitivity and lenticular light-field 3D optics. Ultra-slim profile allows seamless recessed architectural wall mounting or standalone floor kiosk deployment."}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <div className="rounded-2xl border border-[var(--lp-line)] bg-[var(--lp-card)] px-6 py-3.5 shadow-2xs">
              <p className="text-xs text-[var(--lp-muted)] uppercase">{sPage.cardProfileLabel || "Body Profile"}</p>
              <p className="text-xl font-bold text-[var(--lp-ink)] mt-0.5">{sPage.cardProfileVal || "6 cm Depth"}</p>
            </div>
            <div className="rounded-2xl border border-[var(--lp-line)] bg-[var(--lp-card)] px-6 py-3.5 shadow-2xs">
              <p className="text-xs text-[var(--lp-muted)] uppercase">{sPage.cardSizesLabel || "Available Sizes"}</p>
              <p className="text-xl font-bold text-[var(--lp-ink)] mt-0.5">{sPage.cardSizesVal || '32", 43", 55", 65", 75", 86"'}</p>
            </div>
            <div className="rounded-2xl border border-[var(--lp-line)] bg-[var(--lp-card)] px-6 py-3.5 shadow-2xs">
              <p className="text-xs text-[var(--lp-muted)] uppercase">{sPage.cardPanelLabel || "Interactive Panel"}</p>
              <p className="text-xl font-bold text-[var(--lp-accent)] mt-0.5">{sPage.cardPanelVal || "4K Touch Screen"}</p>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT DEFINITION SECTION — WHAT IS SPATIAL DISPLAY? */}
      <section className="relative overflow-hidden px-6 py-24 border-b border-[var(--lp-line)]">
        <div className="relative mx-auto max-w-[1200px]">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-[0.2em] text-[var(--lp-accent)] uppercase">
              {sPage.defSectionBadge || "Product Definition"}
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--lp-ink)] sm:text-5xl">
              {sPage.defSectionTitle || "What is Spatial Display?"}
            </h2>
            <p className="mt-4 text-base leading-8 text-[var(--lp-ink-2)]">
              {sPage.defSectionDesc || "Spatial Display is a glasses-free 3D display technology that uses spatial optical techniques to present immersive visual depth directly to viewers without requiring 3D glasses or headsets. HS Global AI's Spatial Display can integrate with DIHUAVA AI Digital Humans for interactive customer and enterprise experiences."}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {localizedDefPoints.map((pt: any, idx: number) => {
              const IconComp = definitionPoints[idx]?.icon || Eye;
              return (
                <motion.div
                  key={pt.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="rounded-[24px] border border-[var(--lp-line)] bg-[var(--lp-card)] p-7 shadow-xs hover:shadow-md transition-shadow"
                >
                  <motion.span
                    whileHover={{ scale: 1.1, rotate: 3 }}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--lp-line)] bg-[var(--lp-tile)] text-[var(--lp-ink)] mb-5 shadow-2xs"
                  >
                    <IconComp className="w-5 h-5 text-[var(--lp-ink)]" />
                  </motion.span>
                  <h3 className="text-lg font-bold text-[var(--lp-ink)] mb-2">{pt.title}</h3>
                  <p className="text-sm leading-relaxed text-[var(--lp-ink-2)]">{pt.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DIHUAVA AI INTEGRATION SECTION */}
      <section className="relative overflow-hidden bg-[var(--lp-tile)] px-6 py-24 border-b border-[var(--lp-line)]">
        <div className="relative mx-auto max-w-[1200px]">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            {/* Left Box */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--lp-line)] bg-[var(--lp-card)] px-3.5 py-1.5 mb-6 shadow-2xs">
                <ShieldCheck className="w-4 h-4 text-[var(--lp-accent)]" />
                <span className="text-xs font-bold tracking-wider text-[var(--lp-ink)] uppercase">
                  {sPage.partnershipBadge || "Hardware & Software Synergy"}
                </span>
              </div>

              <h2 className="text-3xl font-semibold tracking-tight text-[var(--lp-ink)] sm:text-5xl leading-tight">
                {sPage.partnershipTitlePrefix || "Integrating Spatial Display with "}{" "}
                <span className="text-[var(--lp-muted)]">
                  {sPage.partnershipTitleHighlight || "DIHUAVA AI Digital Humans"}
                </span>
              </h2>

              <p className="mt-6 text-base leading-8 text-[var(--lp-ink-2)] sm:text-lg">
                {sPage.partnershipDesc1 || "While Spatial Display serves as the physical naked-eye 3D screen, DIHUAVA provides the cognitive AI layer: real-time avatar synthesis, directional speech understanding, and on-premise knowledge retrieval."}
              </p>

              <div className="mt-6 rounded-2xl border border-[var(--lp-line)] bg-[var(--lp-card)] p-5 shadow-xs">
                <span className="text-xs font-bold text-[var(--lp-accent)] uppercase tracking-wider block mb-1">
                  {sPage.canonicalArchBadge || "Canonical AI Architecture"}
                </span>
                <p className="text-sm font-semibold text-[var(--lp-ink)] leading-relaxed">
                  {sPage.canonicalArchQuote || "The Spatial Display screen functions as the physical stage, while the DIHUAVA platform acts as the AI intelligence engine powering customer conversations."}
                </p>
              </div>

              <p className="mt-6 text-sm text-[var(--lp-ink-2)] leading-relaxed">
                {sPage.partnershipDesc2 || "This modular architecture ensures enterprise clients can update avatar personalities, fine-tune domain knowledge bases, and add new capabilities without replacing physical display assets."}
              </p>

              <div className="mt-8">
                <Link
                  href={lPath("/products/ai-digital-human")}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[var(--lp-ink)] hover:text-[var(--lp-accent)] transition-colors"
                >
                  <span>{sPage.learnDihuavaLink || "Learn how DIHUAVA powers interactive 3D digital humans"}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Card */}
            <div className="lg:col-span-5">
              <div className="rounded-[28px] border border-[var(--lp-line)] bg-[var(--lp-card)] p-8 shadow-[var(--lp-shadow-card)]">
                <h3 className="text-lg font-bold text-[var(--lp-ink)] mb-6 border-b border-[var(--lp-line)] pb-4">
                  {sPage.sysArchCardTitle || "System Architecture Division"}
                </h3>

                <div className="space-y-6">
                  <div className="rounded-2xl border border-[var(--lp-line)] bg-[var(--lp-tile)] p-5">
                    <span className="text-xs font-bold text-[var(--lp-accent)] uppercase">
                      {sPage.physLayerBadge || "Physical Layer (Hardware)"}
                    </span>
                    <h4 className="text-lg font-bold text-[var(--lp-ink)] mt-1">{sPage.physLayerName || "Spatial Display"}</h4>
                    <ul className="mt-2 text-xs text-[var(--lp-ink-2)] space-y-1.5">
                      {(sPage.physBullets || ["• 6 cm Ultra-Slim Body Thickness", "• 32\", 43\", 55\", 65\", 75\", 86\" 4K Touch Panels", "• Light-Field Spatial Optics", "• Real-Time Eye Tracking Sensors"]).map((b: string, i: number) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-[var(--lp-line)] bg-[var(--lp-tile)] p-5">
                    <span className="text-xs font-bold text-[var(--lp-ink)] uppercase">
                      {sPage.intelLayerBadge || "Intelligence Layer (Software)"}
                    </span>
                    <h4 className="text-lg font-bold text-[var(--lp-ink)] mt-1">{sPage.intelLayerName || "DIHUAVA Platform"}</h4>
                    <ul className="mt-2 text-xs text-[var(--lp-ink-2)] space-y-1.5">
                      {(sPage.intelBullets || ["• AI Digital Human Avatars", "• On-Device Speech & Local RAG", "• 180+ Global Languages", "• 100% Offline GPU Processing"]).map((b: string, i: number) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SPATIAL FEATURES */}
      <section className="relative overflow-hidden px-6 py-24 border-b border-[var(--lp-line)]">
        <div className="mx-auto max-w-[1200px]">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--lp-accent)]">
              {sPage.featuresTitle || sPage.techOverviewBadge || "Technology Overview"}
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--lp-ink)] md:text-5xl">
              {sPage.techOverviewHeading || "Next-generation spatial visuals for real-world spaces."}
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {localizedFeatures.map((feature: any) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="group relative flex flex-col justify-between rounded-[28px] border border-[var(--lp-line)] bg-[var(--lp-card)] p-8 shadow-xs hover:shadow-md transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <motion.span
                      whileHover={{ scale: 1.1, rotate: 3 }}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--lp-line)] bg-[var(--lp-tile)] text-[var(--lp-ink)] shadow-2xs"
                    >
                      <feature.icon className="w-5 h-5 text-[var(--lp-ink)]" strokeWidth={1.75} />
                    </motion.span>
                    <span className="rounded-full border border-[var(--lp-line)] bg-[var(--lp-tile)] px-3 py-1 text-xs font-semibold text-[var(--lp-ink-2)]">
                      {feature.badge}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[var(--lp-ink)] group-hover:text-[var(--lp-accent)] transition-colors">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--lp-ink-2)]">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SPATIAL DISPLAY INDUSTRY APPLICATIONS */}
      <section className="relative overflow-hidden bg-[var(--lp-tile)] px-6 py-24 border-b border-[var(--lp-line)]">
        <div className="mx-auto max-w-[1200px]">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-[0.2em] text-[var(--lp-accent)] uppercase">
              {sPage.targetDeploymentsBadge || "Target Deployments"}
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--lp-ink)] sm:text-5xl">
              {sPage.targetDeploymentsTitle || "Spatial Display Across Commercial Sectors"}
            </h2>
            <p className="mt-4 text-base text-[var(--lp-ink-2)]">
              {sPage.targetDeploymentsSubtitle || "Tailored volumetric solutions engineered for high-traffic physical customer touchpoints."}
            </p>
            {currentLocale === "en" && (
              <p className="mt-3 text-sm text-[var(--lp-ink-2)]">
                Also deployed across{" "}
                <Link
                  href={lPath("/industries/banking")}
                  className="font-semibold text-[var(--lp-ink)] underline decoration-[var(--lp-line)] underline-offset-4 hover:text-[var(--lp-accent)] transition-colors"
                >
                  banking and financial services branches
                </Link>
                , paired with{" "}
                <Link
                  href={lPath("/products/ai-digital-human/ai-product-catalog")}
                  className="font-semibold text-[var(--lp-ink)] underline decoration-[var(--lp-line)] underline-offset-4 hover:text-[var(--lp-accent)] transition-colors"
                >
                  DIHUAVA AI Product Catalog software
                </Link>{" "}
                and{" "}
                <Link
                  href={lPath("/blog/what-is-virtual-try-on-technology")}
                  className="font-semibold text-[var(--lp-ink)] underline decoration-[var(--lp-line)] underline-offset-4 hover:text-[var(--lp-accent)] transition-colors"
                >
                  interactive virtual try-on retail experiences
                </Link>
                .
              </p>
            )}
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {localizedIndustries.map((ind: any, idx: number) => {
              const IndIcon = ind.icon || Building2;
              return (
                <motion.div
                  key={ind.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="group flex flex-col justify-between rounded-[24px] border border-[var(--lp-line)] bg-[var(--lp-card)] p-7 shadow-xs hover:shadow-md transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <motion.span
                        whileHover={{ scale: 1.1, rotate: 3 }}
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--lp-line)] bg-[var(--lp-tile)] text-[var(--lp-ink)] shadow-2xs"
                      >
                        <IndIcon className="w-5 h-5 text-[var(--lp-ink)]" />
                      </motion.span>
                      <span className="rounded-full border border-[var(--lp-line)] bg-[var(--lp-tile)] px-3 py-1 text-[11px] font-semibold tracking-wide text-[var(--lp-ink-2)]">
                        {ind.category}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[var(--lp-ink)] group-hover:text-[var(--lp-accent)] transition-colors mb-2">
                      {ind.title}
                    </h3>

                    <p className="text-xs leading-relaxed text-[var(--lp-ink-2)] mb-6">
                      {ind.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[var(--lp-line)]">
                    <Link
                      href={lPath(ind.link)}
                      className="inline-flex items-center gap-2 text-xs font-bold text-[var(--lp-ink)] hover:text-[var(--lp-accent)] transition-colors uppercase tracking-wider"
                    >
                      <span>{sPage.exploreIndustryBtn || "Explore Solution"}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BUSINESS PROBLEM / VALUE SECTION */}
      <section className="relative overflow-hidden px-6 py-24 border-b border-[var(--lp-line)]">
        <div className="mx-auto max-w-[1200px]">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-[0.2em] text-[var(--lp-accent)] uppercase">
              {sPage.valueSectionBadge || "Commercial Intent & Value"}
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--lp-ink)] sm:text-5xl">
              {sPage.valueSectionTitle || "What Business Problems Does Spatial Display Solve?"}
            </h2>
            <p className="mt-4 text-base text-[var(--lp-ink-2)]">
              {sPage.valueSectionSubtitle || "Transforming passive screens into high-converting volumetric customer experiences."}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {localizedBusinessValues.map((val: any, idx: number) => {
              const ValIcon = val.icon || Sparkles;
              return (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="rounded-[24px] border border-[var(--lp-line)] bg-[var(--lp-card)] p-7 shadow-xs hover:shadow-md transition-shadow"
                >
                  <motion.span
                    whileHover={{ scale: 1.1, rotate: 3 }}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--lp-line)] bg-[var(--lp-tile)] text-[var(--lp-ink)] mb-5 shadow-2xs"
                  >
                    <ValIcon className="w-5 h-5 text-[var(--lp-ink)]" />
                  </motion.span>
                  <h3 className="text-lg font-bold text-[var(--lp-ink)] mb-2">{val.title}</h3>
                  <p className="text-sm leading-relaxed text-[var(--lp-ink-2)]">{val.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SPATIAL DISPLAY VS CONVENTIONAL DISPLAY COMPARISON TABLE */}
      <section className="relative overflow-hidden bg-[var(--lp-tile)] px-6 py-24 border-b border-[var(--lp-line)]">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <span className="text-xs font-bold tracking-[0.2em] text-[var(--lp-accent)] uppercase">
              {sPage.compSectionBadge || "Technology Comparison"}
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--lp-ink)] sm:text-5xl">
              {sPage.compSectionTitle || "Spatial Display vs. Conventional Display"}
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-base leading-[1.7] text-[var(--lp-ink-2)]">
              {sPage.compSectionSubtitle || "Why leading enterprises are transitioning from flat signage to volumetric naked-eye 3D."}
            </p>
          </div>

          <div className="overflow-hidden rounded-[28px] border border-[var(--lp-line)] bg-[var(--lp-card)] shadow-xs">
            <div className="grid grid-cols-12 bg-[var(--lp-tile)] px-6 py-4 border-b border-[var(--lp-line)] text-xs font-bold uppercase tracking-wider text-[var(--lp-ink)]">
              <div className="col-span-4 sm:col-span-3">{sPage.tableHeaderCategory || "Feature Category"}</div>
              <div className="col-span-4 sm:col-span-4 text-[var(--lp-muted)]">{sPage.tableHeaderConventional || "Conventional 2D Display"}</div>
              <div className="col-span-4 sm:col-span-5 text-[var(--lp-accent)]">{sPage.tableHeaderSpatial || "Spatial Display (3D)"}</div>
            </div>

            <div className="divide-y divide-[var(--lp-line)]">
              {localizedComparison.map((row: any, idx: number) => (
                <div
                  key={row.feature}
                  className={`grid grid-cols-12 px-6 py-5 text-sm ${
                    idx % 2 === 0 ? "bg-[var(--lp-card)]" : "bg-[var(--lp-tile)]/40"
                  }`}
                >
                  <div className="col-span-12 sm:col-span-3 font-semibold text-[var(--lp-ink)] mb-2 sm:mb-0">
                    {row.feature}
                  </div>
                  <div className="col-span-12 sm:col-span-4 text-[var(--lp-muted)] pr-4 mb-2 sm:mb-0">
                    {row.conventional}
                  </div>
                  <div className="col-span-12 sm:col-span-5 font-semibold text-[var(--lp-ink)]">
                    {row.spatial}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SPATIAL DISPLAY VS AI HOLOGRAM BOX COMPARISON SECTION */}
      <section className="relative overflow-hidden px-6 py-24 border-b border-[var(--lp-line)]">
        <div className="mx-auto max-w-[1200px]">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-[0.2em] text-[var(--lp-accent)] uppercase">
              Form Factor &amp; Platform Architecture
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--lp-ink)] sm:text-5xl">
              Spatial Display vs. AI Hologram Box
            </h2>
            <p className="mt-4 text-base text-[var(--lp-ink-2)]">
              Understand the distinct physical form factors and how the DIHUAVA AI software platform powers interactive experiences across both hardware displays.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Spatial Display Card */}
            <div className="rounded-[28px] border border-[var(--lp-line)] bg-[var(--lp-card)] p-8 shadow-xs flex flex-col justify-between">
              <div>
                <span className="rounded-full border border-[var(--lp-line)] bg-[var(--lp-tile)] px-3.5 py-1 text-xs font-bold text-[var(--lp-ink)] uppercase">
                  Hardware • 3D Screen Panel
                </span>
                <h3 className="mt-6 text-2xl font-bold text-[var(--lp-ink)]">Spatial Display</h3>
                <p className="mt-3 text-sm text-[var(--lp-ink-2)] leading-relaxed">
                  Ultra-slim 6 cm depth display screen panel using lenticular light-field spatial optics and real-time optical eye tracking to deliver glasses-free 3D stereoscopic depth perception and immersive visual experiences.
                </p>
                <ul className="mt-6 space-y-2.5 text-xs text-[var(--lp-ink-2)]">
                  <li className="flex items-center gap-2 text-[var(--lp-ink)]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Glasses-Free / Naked-Eye 3D
                  </li>
                  <li className="flex items-center gap-2 text-[var(--lp-ink)]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Ultra-Slim 6 cm Display Panel
                  </li>
                  <li className="flex items-center gap-2 text-[var(--lp-ink)]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Spatial Light-Field Optical Tech
                  </li>
                  <li className="flex items-center gap-2 text-[var(--lp-ink)]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    32", 43", 55", 65", 75", 86" Touch Panels
                  </li>
                </ul>
              </div>
              <div className="mt-8 pt-4 border-t border-[var(--lp-line)]">
                <span className="text-xs text-[var(--lp-accent)] font-semibold">Primary Role: Volumetric 3D Visual Stage</span>
              </div>
            </div>

            {/* AI Hologram Box Card */}
            <div className="rounded-[28px] border border-[var(--lp-line)] bg-[var(--lp-card)] p-8 shadow-xs flex flex-col justify-between">
              <div>
                <span className="rounded-full border border-[var(--lp-line)] bg-[var(--lp-tile)] px-3.5 py-1 text-xs font-bold text-[var(--lp-ink)] uppercase">
                  Hardware • Holographic Enclosure
                </span>
                <h3 className="mt-6 text-2xl font-bold text-[var(--lp-ink)]">AI Hologram Box</h3>
                <p className="mt-3 text-sm text-[var(--lp-ink-2)] leading-relaxed">
                  3D holographic display showcase enclosure in a glass cabinet form factor, delivering life-size 1:1 holographic presentation for interactive avatar engagement.
                </p>
                <ul className="mt-6 space-y-2.5 text-xs text-[var(--lp-ink-2)]">
                  <li className="flex items-center gap-2 text-[var(--lp-ink)]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    3D Holographic Showcase Enclosure
                  </li>
                  <li className="flex items-center gap-2 text-[var(--lp-ink)]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Box / Glass Cabinet Form Factor
                  </li>
                  <li className="flex items-center gap-2 text-[var(--lp-ink)]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Life-Size Holographic Presentation
                  </li>
                  <li className="flex items-center gap-2 text-[var(--lp-ink)]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    55", 65", 75", 86" Glass Enclosures
                  </li>
                </ul>
              </div>
              <div className="mt-8 pt-4 border-t border-[var(--lp-line)]">
                <Link href={lPath("/products/holographic-display")} className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--lp-ink)] hover:text-[var(--lp-accent)] transition-colors">
                  <span>Explore AI Hologram Box</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* DIHUAVA Software Card */}
            <div className="rounded-[28px] border border-[var(--lp-line)] bg-[var(--lp-card)] p-8 shadow-xs flex flex-col justify-between">
              <div>
                <span className="rounded-full border border-[var(--lp-line)] bg-[var(--lp-tile)] px-3.5 py-1 text-xs font-bold text-[var(--lp-ink)] uppercase">
                  Software • AI Intelligence Layer
                </span>
                <h3 className="mt-6 text-2xl font-bold text-[var(--lp-ink)]">DIHUAVA Platform</h3>
                <p className="mt-3 text-sm text-[var(--lp-ink-2)] leading-relaxed">
                  Enterprise AI Digital Human software platform serving as the intelligence layer powering interactive avatars, local speech recognition, 180+ global languages, and document RAG across hardware.
                </p>
                <ul className="mt-6 space-y-2.5 text-xs text-[var(--lp-ink-2)]">
                  <li className="flex items-center gap-2 text-[var(--lp-ink)]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    AI Digital Human Avatars
                  </li>
                  <li className="flex items-center gap-2 text-[var(--lp-ink)]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Intelligence &amp; Software Layer
                  </li>
                  <li className="flex items-center gap-2 text-[var(--lp-ink)]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    100% Offline Edge GPU RAG
                  </li>
                  <li className="flex items-center gap-2 text-[var(--lp-ink)]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    Powers Supported Hardware
                  </li>
                </ul>
              </div>
              <div className="mt-8 pt-4 border-t border-[var(--lp-line)]">
                <Link href={lPath("/products/ai-digital-human")} className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--lp-ink)] hover:text-[var(--lp-accent)] transition-colors">
                  <span>Explore DIHUAVA offline AI digital human software</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNICAL SPECIFICATIONS TABLE */}
      <section className="relative overflow-hidden bg-[var(--lp-tile)] px-6 py-24 border-b border-[var(--lp-line)]">
        <div className="mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--lp-accent)]">
              {sPage.specsTitle || sPage.specsSectionBadge || "Technical Specifications"}
            </span>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--lp-ink)] sm:text-4xl">
              {sPage.specsSectionTitle || "Spatial Display Specifications"}
            </h2>
          </div>

          <div className="overflow-hidden rounded-[24px] border border-[var(--lp-line)] bg-[var(--lp-card)] shadow-xs">
            <div className="divide-y divide-[var(--lp-line)]">
              {localizedSpecs.map((spec: any, i: number) => (
                <div
                  key={spec.label}
                  className={`grid grid-cols-1 gap-2 px-6 py-4.5 sm:grid-cols-3 sm:gap-4 ${
                    i % 2 === 0 ? "bg-[var(--lp-card)]" : "bg-[var(--lp-tile)]/40"
                  }`}
                >
                  <span className="text-sm font-semibold text-[var(--lp-ink)]">
                    {spec.label}
                  </span>
                  <span className="text-sm text-[var(--lp-ink-2)] sm:col-span-2">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS SECTION */}
      <section className="relative overflow-hidden px-6 py-24 border-b border-[var(--lp-line)]">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <span className="text-xs font-bold tracking-[0.2em] text-[var(--lp-accent)] uppercase">
              {sPage.faqBadge || "Frequently Asked Questions"}
            </span>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--lp-ink)] sm:text-5xl">
              {sPage.faqTitle || "Glasses-Free 3D Spatial Display FAQs & Procurement Guide"}
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-base leading-[1.7] text-[var(--lp-ink-2)]">
              {sPage.faqDescription ||
                "Essential answers regarding Spatial Display technology, glasses-free 3D optics, available sizes, and DIHUAVA AI integration."}
            </p>
          </div>

          <div className="space-y-4">
            {localizedFaqs.map((faq: any, index: number) => {
              const isOpen = openFaq === index;
              const questionId = `spatial-faq-question-${index}`;
              const answerId = `spatial-faq-answer-${index}`;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-[var(--lp-line)] bg-[var(--lp-card)] overflow-hidden transition-all shadow-xs"
                >
                  <button
                    type="button"
                    id={questionId}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between p-6 text-left cursor-pointer"
                  >
                    <span className="text-base font-semibold text-[var(--lp-ink)] pr-4">
                      {faq.q}
                    </span>
                    <motion.div
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--lp-tile)] text-[var(--lp-ink)]"
                    >
                      <Plus className="h-4 w-4" />
                    </motion.div>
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
                      <div className="px-6 pb-6 pt-0 text-sm leading-relaxed text-[var(--lp-ink-2)]">
                        {faq.a}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTA
        title={sPage.ctaTitle || "Bring 3D Spatial Displays"}
        highlightTitle={sPage.ctaHighlight || "To Your Customer Environment"}
        description={sPage.ctaDesc}
        primaryButtonText={sPage.ctaPrimaryText || sPage.ctaPrimary || "Book a Demo"}
        secondaryButtonText={sPage.ctaSecondaryText || sPage.ctaSecondary || "Download Datasheets (PDF)"}
        secondaryButtonHref={lPath("/contact/download-center")}
      />
      <Footer />
    </main>
  );
}
