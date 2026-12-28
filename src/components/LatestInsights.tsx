"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Clock, Calendar } from "lucide-react";
import { usePathname } from "next/navigation";
import { getDictionary } from "@/i18n/getDictionary";
import { Locale, getLocaleFromPathname, getLocalizedPath } from "@/i18n/config";
import { blogPosts } from "@/data/blogPosts";

interface LocalizedArticle {
  title: string;
  category: string;
  readTime: string;
  snippet: string;
  tag: string;
}

export const LOCALIZED_ARTICLES: Record<Locale, Record<string, LocalizedArticle>> = {
  en: {
    "1": {
      title: "AI Business Automation: How Digital Humans Streamline Enterprise Operations",
      category: "Business Automation",
      readTime: "8 min read",
      snippet: "How companies are leveraging local AI digital human avatars to automate workflow bottlenecks, streamline customer onboarding, and eliminate staffing overhead.",
      tag: "Automation",
    },
    "2": {
      title: "Edge AI vs. Cloud AI: Choosing the Right Infrastructure for Your Business",
      category: "Enterprise Infrastructure",
      readTime: "10 min read",
      snippet: "An executive architectural guide comparing low latency, security, bandwidth consumption, and total cost of ownership between cloud-hosted AI APIs and local Edge AI processing.",
      tag: "Edge AI",
    },
    "3": {
      title: "AI for Business: Enhancing Customer Engagement and Support",
      category: "Customer Experience",
      readTime: "7 min read",
      snippet: "How interactive 3D digital humans provide human-like customer engagement, personalized product recommendations, and instant query resolution in physical spaces.",
      tag: "Customer Support",
    },
    "4": {
      title: "AI Product Catalogue: The Future of Smart Selling & Interactive Displays",
      category: "Smart Retail",
      readTime: "9 min read",
      snippet: "Transforming static retail displays into interactive digital product showcases driven by 3D holographic avatars that recommend products in real-time.",
      tag: "Smart Retail",
    },
    "5": {
      title: "Multilingual AI: Breaking Language Barriers in Global Business",
      category: "Voice AI",
      readTime: "7 min read",
      snippet: "Serving international customers with 180+ global languages, voice cloning, and automatic accent recognition using neural speech synthesis on edge hardware.",
      tag: "Multilingual",
    },
    "6": {
      title: "How AI in Retail is Transforming Customer Experience with Digital Human Avatars",
      category: "Smart Retail",
      readTime: "8 min read",
      snippet: "See how in-store AI digital human avatars and 3D hologram kiosks guide shoppers, answer product questions, and elevate physical retail experiences.",
      tag: "Retail Transformation",
    },
    "7": {
      title: "Why 100% Offline AI is the Future of Enterprise Technology",
      category: "Security & Privacy",
      readTime: "9 min read",
      snippet: "Exploring how strict privacy regulations, corporate compliance mandates, and air-gapped security policies are driving enterprise adoption of on-device AI.",
      tag: "Air-Gapped",
    },
    "8": {
      title: "What is a Digital Human Avatar? How AI Avatars Are Transforming Business",
      category: "Digital Humans",
      readTime: "11 min read",
      snippet: "A complete technical guide to digital human technology, neural rendering, multi-modal LLMs, 3D spatial displays, and enterprise deployment.",
      tag: "Digital Humans",
    },
    "9": {
      title: "AI Patient Triage: How AI Digital Humans Can Support Healthcare Intake & Guidance",
      category: "Healthcare AI",
      readTime: "9 min read",
      snippet: "Learn how AI Digital Humans can support healthcare patient intake, guidance, navigation, multilingual assistance, and privacy-focused on-device interactions.",
      tag: "Healthcare AI",
    },
    "10": {
      title: "What Is Virtual Try-On Technology? How AI Is Transforming Interactive Retail",
      category: "Retail AI",
      readTime: "9 min read",
      snippet: "Learn how Virtual Try-On technology uses AI and computer vision to create interactive retail product experiences across smart mirrors and digital kiosks.",
      tag: "Virtual Try-On",
    },
    "11": {
      title: "How to Manage AI Digital Human & Hologram Deployments Across Multiple Locations",
      category: "Enterprise AI",
      readTime: "10 min read",
      snippet: "A comprehensive enterprise guide on managing multi-location AI Digital Human, Hologram Box, and Spatial Display fleets across retail, banking, healthcare, and hospitality with centralized governance and offline AI processing.",
      tag: "Fleet Management",
    },
  },
  zh: {
    "1": {
      title: "AI 商业自动化：数字人如何精简并重塑企业运营流程",
      category: "商业自动化",
      readTime: "阅读时长 8 分钟",
      snippet: "深入探讨企业如何借助端侧 AI 交互数字人化解前台接待瓶颈，加速客户办理，并显著降低轮班与人力成本支出。",
      tag: "商业自动化",
    },
    "2": {
      title: "端侧边缘 AI vs 云端 AI：企业如何选择最适宜的基础架构",
      category: "企业基础架构",
      readTime: "阅读时长 10 分钟",
      snippet: "深入对比云端托管 AI 与端侧本地运行在响应延迟、数据安全、带宽消耗及全生命周期总拥有成本（TCO）上的核心差异。",
      tag: "端侧边缘 AI",
    },
    "3": {
      title: "商业 AI：全面升级客户交互与现场前台接待体验",
      category: "客户体验",
      readTime: "阅读时长 7 分钟",
      snippet: "剖析交互式 3D 数字人如何在实体场所提供富有同理心的个性化导购推荐与秒级疑问解答，消除顾客排队等待。",
      tag: "客户体验",
    },
    "4": {
      title: "AI 智能商品目录：交互式数字化陈列与智能导购的未来",
      category: "智慧零售",
      readTime: "阅读时长 9 分钟",
      snippet: "告别传统死板的静态展板，借助 3D 全息数字人打造能够实时对话、精准推荐商品的沉浸式交互零售橱窗。",
      tag: "智慧零售",
    },
    "5": {
      title: "多语言 AI：打破全球商业跨国沟通与语言隔阂",
      category: "语音 AI",
      readTime: "阅读时长 7 分钟",
      snippet: "借助端侧神经网络语音合成，以 180+ 种全球语言、原生口音自适应与声音克隆能力服务国际旅客与多元客群。",
      tag: "多语言交互",
    },
    "6": {
      title: "零售业 AI 转型：数字人阿凡达如何重构顾客店内消费体验",
      category: "智慧零售",
      readTime: "阅读时长 8 分钟",
      snippet: "了解门店 AI 数字人导购与 3D 全息交互展舱如何引导顾客购物、实时解答商品疑问，并全面提升实体零售消费体验。",
      tag: "智慧零售",
    },
    "7": {
      title: "为何 100% 离线端侧 AI 是企业级技术的未来与必然趋势",
      category: "安全与隐私",
      readTime: "阅读时长 9 分钟",
      snippet: "深入剖析严格的数据主权合规、防泄密审计制度与物理隔离要求如何推动大型机构全面拥抱纯本地端侧 AI。",
      tag: "物理隔离安全",
    },
    "8": {
      title: "什么是数字人阿凡达？AI 虚拟人如何全方位赋能企业服务",
      category: "数字人技术",
      readTime: "阅读时长 11 分钟",
      snippet: "全面解析数字人底层技术：神经网络实时渲染、多模态端侧大语言模型、3D 空间立体显示及企业级落地实操指南。",
      tag: "数字人技术",
    },
    "9": {
      title: "AI 智能导医分诊：数字人如何赋能医院就医接待与科室指引",
      category: "医疗健康 AI",
      readTime: "阅读时长 9 分钟",
      snippet: "探索 AI 虚拟数字人如何在医疗场景下承担就医预检、多语种挂号指引与病患路线导航，全程保障端侧隐私安全。",
      tag: "智慧医疗",
    },
    "10": {
      title: "什么是虚拟试衣技术？AI 与计算机视觉如何颠覆互动零售体验",
      category: "智慧零售 AI",
      readTime: "阅读时长 9 分钟",
      snippet: "解析虚拟试穿试戴技术如何融合计算机视觉与生成式 AI，在智能试衣镜与交互展屏上打造沉浸式即时试穿体验。",
      tag: "虚拟试衣",
    },
    "11": {
      title: "如何跨多网点与多门诊统一管理 AI 数字人及全息设备集群",
      category: "企业级 AI",
      readTime: "阅读时长 10 分钟",
      snippet: "大型零售、银行与医院机构跨地域机队管理的权威指南：中心化配置管控与分布式端侧纯离线运算的完美结合。",
      tag: "设备机队管理",
    },
  },
  ru: {
    "1": {
      title: "Автоматизация бизнеса с помощью ИИ: как цифровые люди оптимизируют процессы",
      category: "Автоматизация бизнеса",
      readTime: "8 мин чтения",
      snippet: "Как компании используют локальных ИИ цифровых людей для устранения очередей, ускорения приема клиентов и снижения затрат на персонал.",
      tag: "Автоматизация",
    },
    "2": {
      title: "Edge AI против Cloud AI: выбор оптимальной инфраструктуры для бизнеса",
      category: "Корпоративная инфраструктура",
      readTime: "10 мин чтения",
      snippet: "Руководство для руководителей: сравнение задержек, безопасности, сетевого трафика и совокупной стоимости владения (TCO).",
      tag: "Edge AI",
    },
    "3": {
      title: "ИИ для бизнеса: повышение вовлеченности и поддержки клиентов",
      category: "Клиентский опыт",
      readTime: "7 мин чтения",
      snippet: "Как интерактивные 3D цифровые люди обеспечивают живое вовлечение, персональные рекомендации и мгновенные ответы на объектах.",
      tag: "Поддержка клиентов",
    },
    "4": {
      title: "ИИ-каталог товаров: будущее умных продаж и интерактивных витрин",
      category: "Умный ритейл",
      readTime: "9 мин чтения",
      snippet: "Превращение статичных витрин в интерактивные демонстрации с 3D голографическими аватарами, рекомендующими товары на лету.",
      tag: "Умный ритейл",
    },
    "5": {
      title: "Мультиязычный ИИ: преодоление языковых барьеров в международном бизнесе",
      category: "Голосовой ИИ",
      readTime: "7 мин чтения",
      snippet: "Обслуживание иностранных гостей на 180+ языках с клонированием голоса и распознаванием акцентов на локальном оборудовании.",
      tag: "Мультиязычность",
    },
    "6": {
      title: "Как ИИ в ритейле преобразует опыт покупателей с помощью цифровых людей",
      category: "Умный ритейл",
      readTime: "8 мин чтения",
      snippet: "Узнайте, как цифровые ИИ-аватары и 3D-голографические киоски помогают покупателям в зале, отвечают на вопросы о товарах и улучшают опыт в ритейле.",
      tag: "Трансформация ритейла",
    },
    "7": {
      title: "Почему 100% автономный ИИ — будущее корпоративных технологий",
      category: "Безопасность и приватность",
      readTime: "9 мин чтения",
      snippet: "Как строгие регламенты защиты данных и политики сетевой изоляции стимулируют переход предприятий на автономный ИИ.",
      tag: "Автономный ИИ",
    },
    "8": {
      title: "Что такое цифровой человек? Как ИИ-аватары меняют корпоративный бизнес",
      category: "Цифровые люди",
      readTime: "11 мин чтения",
      snippet: "Полное техническое руководство по нейрорендерингу, мультимодальным LLM, 3D пространственным экранам и внедрению в бизнес.",
      tag: "Цифровые люди",
    },
    "9": {
      title: "ИИ-триаж пациентов: как цифровые аватары помогают в приеме и маршрутизации",
      category: "ИИ в медицине",
      readTime: "9 мин чтения",
      snippet: "Как цифровые аватары HS Global AI помогают клиникам в первичном приеме, навигации по отделениям и мультиязычной поддержке пациентов.",
      tag: "Медицина",
    },
    "10": {
      title: "Что такое технология виртуальной примерки? Как ИИ трансформирует ритейл",
      category: "ИИ в ритейле",
      readTime: "9 мин чтения",
      snippet: "Узнайте, как технологии виртуальной примерки и компьютерного зрения создают интерактивный покупательский опыт на смарт-зеркалах и киосках.",
      tag: "Виртуальная примерка",
    },
    "11": {
      title: "Управление сетью цифровых людей и голограмм в сотнях локаций",
      category: "Корпоративный ИИ",
      readTime: "10 мин чтения",
      snippet: "Руководство по управлению сетью устройств в ритейле, банках и клиниках: централизованный контроль и локальная автономность.",
      tag: "Управление сетью",
    },
  },
  es: {
    "1": {
      title: "Automatización de negocios con IA: cómo los humanos digitales optimizan operaciones",
      category: "Automatización empresarial",
      readTime: "8 min de lectura",
      snippet: "Cómo las empresas aprovechan los avatares digitales de IA local para resolver cuellos de botella en la atención y reducir costes de personal.",
      tag: "Automatización",
    },
    "2": {
      title: "IA en el dispositivo vs. IA en la nube: elegir la infraestructura adecuada para su empresa",
      category: "Infraestructura empresarial",
      readTime: "10 min de lectura",
      snippet: "Guía arquitectónica ejecutiva comparando latencia, seguridad, consumo de ancho de banda y coste total de propiedad (TCO).",
      tag: "IA local",
    },
    "3": {
      title: "IA para empresas: mejora de la interacción y soporte al cliente",
      category: "Experiencia del cliente",
      readTime: "7 min de lectura",
      snippet: "Cómo los humanos digitales 3D proporcionan interacción humana, recomendaciones personalizadas y resolución inmediata de consultas.",
      tag: "Soporte al cliente",
    },
    "4": {
      title: "Catálogo de productos con IA: el futuro de las ventas inteligentes y vitrinas interactivas",
      category: "Retail inteligente",
      readTime: "9 min de lectura",
      snippet: "Transforme exhibidores estáticos en escaparates interactivos guiados por avatares holográficos 3D que asesoran en tiempo real.",
      tag: "Retail inteligente",
    },
    "5": {
      title: "IA multilingüe: rompiendo las barreras del idioma en los negocios globales",
      category: "IA de voz",
      readTime: "7 min de lectura",
      snippet: "Atienda a clientes internacionales en más de 180 idiomas con clonación de voz y reconocimiento de acento en hardware local.",
      tag: "Multilingüe",
    },
    "6": {
      title: "Cómo la IA en el retail transforma la experiencia del cliente con avatares digitales",
      category: "Retail inteligente",
      readTime: "8 min de lectura",
      snippet: "Descubra cómo los avatares de humanos digitales con IA y los quioscos holográficos 3D orientan a los compradores, resuelven dudas de productos y elevan la experiencia en tiendas físicas.",
      tag: "Transformación del retail",
    },
    "7": {
      title: "Por qué la IA 100% local es el futuro de la tecnología empresarial",
      category: "Seguridad y privacidad",
      readTime: "9 min de lectura",
      snippet: "Descubra cómo las leyes de privacidad y las políticas de seguridad aislada impulsan la adopción empresarial de la IA en el dispositivo.",
      tag: "IA aislada",
    },
    "8": {
      title: "¿Qué es un avatar de humano digital? Cómo los avatares con IA transforman los negocios",
      category: "Humanos digitales",
      readTime: "11 min de lectura",
      snippet: "Guía técnica completa sobre renderizado neuronal, LLM multimodales, pantallas espaciales 3D y despliegue empresarial.",
      tag: "Humanos digitales",
    },
    "9": {
      title: "Triaje de pacientes con IA: cómo los humanos digitales apoyan la orientación médica",
      category: "IA en salud",
      readTime: "9 min de lectura",
      snippet: "Descubra cómo los humanos digitales de IA facilitan el ingreso de pacientes, la navegación por clínicas y la asistencia multilingüe con total privacidad.",
      tag: "Salud e IA",
    },
    "10": {
      title: "¿Qué es la tecnología de probador virtual? Cómo la IA transforma el comercio minorista",
      category: "IA en comercio",
      readTime: "9 min de lectura",
      snippet: "Aprenda cómo el probador virtual utiliza visión artificial e IA para crear experiencias interactivas de producto en espejos inteligentes y quioscos.",
      tag: "Probador virtual",
    },
    "11": {
      title: "Cómo gestionar flotas de humanos digitales y hologramas en múltiples ubicaciones",
      category: "IA empresarial",
      readTime: "10 min de lectura",
      snippet: "Guía completa para coordinar terminales en retail, banca y salud con gobernanza centralizada y procesamiento local fuera de línea.",
      tag: "Gestión de flotas",
    },
  },
  fr: {
    "1": {
      title: "Automatisation métier par l'IA : comment les humains digitaux optimisent les opérations",
      category: "Automatisation d'entreprise",
      readTime: "8 min de lecture",
      snippet: "Comment les entreprises déploient des avatars d'IA locale pour fluidifier les flux de visiteurs, accélérer l'accueil et réduire les coûts opérationnels.",
      tag: "Automatisation",
    },
    "2": {
      title: "IA Embarquée vs IA Cloud : choisir l'infrastructure adaptée à votre entreprise",
      category: "Infrastructure d'entreprise",
      readTime: "10 min de lecture",
      snippet: "Guide architectural exécutif comparant latence, souveraineté des données, bande passante et coût total de possession (TCO).",
      tag: "IA embarquée",
    },
    "3": {
      title: "L'IA pour l'entreprise : réinventer l'engagement et le support client",
      category: "Expérience client",
      readTime: "7 min de lecture",
      snippet: "Comment les humains virtuels 3D offrent un accueil chaleureux, des conseils personnalisés et des réponses instantanées dans vos points de vente.",
      tag: "Support client",
    },
    "4": {
      title: "Catalogue de produits IA : l'avenir des ventes intelligentes et présentoirs interactifs",
      category: "Retail intelligent",
      readTime: "9 min de lecture",
      snippet: "Transformez les présentoirs statiques en vitrines interactives pilotées par des avatars holographiques 3D conseillant en direct.",
      tag: "Retail intelligent",
    },
    "5": {
      title: "IA Multilingue : briser les barrières linguistiques dans le commerce international",
      category: "IA vocale",
      readTime: "7 min de lecture",
      snippet: "Accueillez vos clients internationaux dans plus de 180 langues avec clonage vocal et synthèse neuronale sur matériel dédié.",
      tag: "Multilingue",
    },
    "6": {
      title: "Comment l'IA dans le retail transforme l'expérience client avec les humains virtuels",
      category: "Retail intelligent",
      readTime: "8 min de lecture",
      snippet: "Découvrez comment les avatars d'humains virtuels IA et les bornes holographiques 3D guident les clients, répondent aux questions sur les produits et enrichissent l'expérience en point de vente.",
      tag: "Transformation retail",
    },
    "7": {
      title: "Pourquoi l'IA 100% hors-ligne est l'avenir des technologies d'entreprise",
      category: "Sécurité & Confidentialité",
      readTime: "9 min de lecture",
      snippet: "Comment les exigences de conformité et les politiques de sécurité strictes favorisent l'adoption massive de l'IA locale sur site.",
      tag: "Sécurité locale",
    },
    "8": {
      title: "Qu'est-ce qu'un avatar d'humain virtuel ? Comment l'IA révolutionne les entreprises",
      category: "Humains virtuels",
      readTime: "11 min de lecture",
      snippet: "Guide technique complet sur le rendu neuronal, les LLM multimodaux, les écrans spatiaux 3D et le déploiement professionnel.",
      tag: "Humains virtuels",
    },
    "9": {
      title: "Triage patient par l'IA : comment les humains digitaux soutiennent l'accueil médical",
      category: "IA pour la santé",
      readTime: "9 min de lecture",
      snippet: "Découvrez comment les humains digitaux facilitent l'admission des patients, l'orientation dans les services et l'assistance multilingue sécurisée.",
      tag: "Santé & IA",
    },
    "10": {
      title: "Qu'est-ce que la technologie d'essayage virtuel ? Comment l'IA révolutionne le retail",
      category: "IA pour le commerce",
      readTime: "9 min de lecture",
      snippet: "Découvrez comment l'essayage virtuel associe vision par ordinateur et IA pour réinventer l'expérience d'achat sur miroirs connectés et bornes.",
      tag: "Essayage virtuel",
    },
    "11": {
      title: "Gérer un parc d'humains virtuels et d'hologrammes sur de multiples sites",
      category: "IA d'entreprise",
      readTime: "10 min de lecture",
      snippet: "Guide de gestion centralisée pour flottes d'avatars et bornes holographiques dans le retail, la banque et la santé en mode autonome.",
      tag: "Gestion de parc",
    },
  },
};

const LOCALIZED_EXHIBITIONS: Record<Locale, {
  stripTitle: string;
  stripSubtitle: string;
  stripBtn: string;
  readArticle: string;
  highlights: { src: string; title: string; caption: string }[];
}> = {
  en: {
    stripTitle: "Live Trade Exhibitions & Hardware Showcases",
    stripSubtitle: "Hands-on demonstrations from LED China 2026 & ISLE China 2026",
    stripBtn: "Explore Events Gallery",
    readArticle: "Read Article",
    highlights: [
      { src: "/images/events/led-china-2026.jpg", title: "LED China 2026", caption: "Life-Size Hologram Box Booth" },
      { src: "/images/events/led-china-demo-1.jpg", title: "Live Avatar Q&A", caption: "Interactive Voice Showcase" },
      { src: "/images/events/led-china-demo-2.jpg", title: "Enterprise Delegations", caption: "On-Device Edge Demos" },
      { src: "/images/events/isle-china-2026.jpg", title: "ISLE China 2026", caption: "Retail & Spatial Display" },
    ],
  },
  zh: {
    stripTitle: "全球展会现场与硬件实机演示",
    stripSubtitle: "LED China 2026 与 ISLE China 2026 展会现场实机体验",
    stripBtn: "浏览展会全景回顾",
    readArticle: "阅读全文",
    highlights: [
      { src: "/images/events/led-china-2026.jpg", title: "LED China 2026 展会", caption: "真人比例全息舱展位" },
      { src: "/images/events/led-china-demo-1.jpg", title: "现场数字人实时对话", caption: "离线语音交互实测" },
      { src: "/images/events/led-china-demo-2.jpg", title: "企业代表团深度交流", caption: "端侧边缘算力演示" },
      { src: "/images/events/isle-china-2026.jpg", title: "ISLE China 2026 展会", caption: "智慧零售与空间屏方案" },
    ],
  },
  ru: {
    stripTitle: "Мировые выставки и демонстрация оборудования",
    stripSubtitle: "Живые демонстрации на выставках LED China 2026 и ISLE China 2026",
    stripBtn: "Галерея выставок",
    readArticle: "Читать статью",
    highlights: [
      { src: "/images/events/led-china-2026.jpg", title: "LED China 2026", caption: "Стенд с 3D Голокубом в полный рост" },
      { src: "/images/events/led-china-demo-1.jpg", title: "Живой диалог с аватаром", caption: "Интерактивная голосовая демонстрация" },
      { src: "/images/events/led-china-demo-2.jpg", title: "Корпоративные делегации", caption: "Демонстрация автономного ИИ" },
      { src: "/images/events/isle-china-2026.jpg", title: "ISLE China 2026", caption: "Ритейл и пространственные экраны" },
    ],
  },
  es: {
    stripTitle: "Exposiciones Comerciales y Demostraciones en Vivo",
    stripSubtitle: "Demostraciones prácticas en LED China 2026 e ISLE China 2026",
    stripBtn: "Ver Galería de Eventos",
    readArticle: "Leer Artículo",
    highlights: [
      { src: "/images/events/led-china-2026.jpg", title: "LED China 2026", caption: "Stand de Caja Holográfica de Tamaño Real" },
      { src: "/images/events/led-china-demo-1.jpg", title: "Preguntas y Respuestas con Avatar", caption: "Demostración de Voz Interactiva" },
      { src: "/images/events/led-china-demo-2.jpg", title: "Delegaciones Empresariales", caption: "Demostraciones Locales en Dispositivo" },
      { src: "/images/events/isle-china-2026.jpg", title: "ISLE China 2026", caption: "Retail y Pantallas Espaciales" },
    ],
  },
  fr: {
    stripTitle: "Salons Professionnels et Démonstrations en Direct",
    stripSubtitle: "Démonstrations pratiques à LED China 2026 et ISLE China 2026",
    stripBtn: "Voir la Galerie d'Événements",
    readArticle: "Lire l'Article",
    highlights: [
      { src: "/images/events/led-china-2026.jpg", title: "LED China 2026", caption: "Stand Boîte Holographique Grandeur Nature" },
      { src: "/images/events/led-china-demo-1.jpg", title: "Q&R avec Avatar en Direct", caption: "Démonstration Vocale Interactive" },
      { src: "/images/events/led-china-demo-2.jpg", title: "Délégations d'Entreprise", caption: "Démos IA sur Appareil" },
      { src: "/images/events/isle-china-2026.jpg", title: "ISLE China 2026", caption: "Commerce et Écrans Spatiaux" },
    ],
  },
};

export default function LatestInsights() {
  const pathname = usePathname();
  const currentLocale = getLocaleFromPathname(pathname);
  const dict = getDictionary(currentLocale);
  const ins = dict.home.latestInsights;
  const locEx = LOCALIZED_EXHIBITIONS[currentLocale] || LOCALIZED_EXHIBITIONS.en;
  const shouldReduceMotion = useReducedMotion();

  const lPath = (path: string) => getLocalizedPath(path, currentLocale);

  // Sync with the blog hub's canonical featured article selection (IDs 1, 9, 10)
  const featuredCandidates = blogPosts.filter((post) => post.featured);
  const latestPosts = (featuredCandidates.length > 0 ? featuredCandidates : blogPosts).slice(0, 3);

  return (
    <section
      id="latest-insights"
      className="relative bg-[var(--lp-bg)] px-4 py-16 sm:px-6 md:py-24 text-[var(--lp-ink)] border-b border-[var(--lp-line)] scroll-mt-20"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold uppercase tracking-wider text-[var(--lp-accent-ink)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--lp-accent)]" />
              {ins.badge}
            </span>
            <h2 className="mt-2.5 text-balance text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-tight text-[var(--lp-ink)]">
              {ins.titlePrefix}{" "}
              <span className="text-[var(--lp-muted)] font-medium">{ins.titleHighlight}</span>
            </h2>
          </div>

          <Link
            href={lPath("/blog")}
            className="group inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--lp-ink)] px-5 text-xs sm:text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#2A2A2F] active:scale-[0.98] self-start md:self-auto"
          >
            <span>{ins.exploreAll || "Explore All"}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 3 Distinct Featured Articles Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {latestPosts.map((post) => {
            const artLoc =
              (LOCALIZED_ARTICLES[currentLocale] && LOCALIZED_ARTICLES[currentLocale][post.id]) ||
              LOCALIZED_ARTICLES.en[post.id] || {
                category: post.category,
                readTime: post.readTime,
                title: post.title,
                snippet: post.snippet,
                tag: post.tags[0] || post.category,
              };

            return (
              <div key={post.id}>
                <Link
                  href={lPath(`/blog/${post.slug}`)}
                  className="group flex h-full flex-col justify-between overflow-hidden rounded-[24px] border border-[var(--lp-line)] bg-[var(--lp-card)] p-4 sm:p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--lp-shadow-card)]"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--lp-line)] bg-[var(--lp-tile)]">
                      <Image
                        src={post.bannerImage}
                        alt={artLoc.title}
                        fill
                        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[13.5px] sm:text-[14px]">
                      <span className="rounded-full border border-[var(--lp-line)] bg-[var(--lp-tile)] px-3 py-1 font-semibold text-[var(--lp-ink)] leading-[1.35] whitespace-nowrap">
                        {artLoc.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[var(--lp-muted)] font-medium leading-[1.35] whitespace-nowrap shrink-0">
                        <Clock className="w-3.5 h-3.5 shrink-0" />
                        {artLoc.readTime}
                      </span>
                    </div>

                    <h3 className="mt-3.5 text-[17px] font-semibold tracking-tight leading-[1.32] text-[var(--lp-ink)] group-hover:text-[var(--lp-accent)] transition-colors line-clamp-2">
                      {artLoc.title}
                    </h3>

                    <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.6] text-[var(--lp-ink-2)] line-clamp-3">
                      {artLoc.snippet}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[var(--lp-line)] flex items-center justify-between gap-3 text-[13.5px] sm:text-[14px]">
                    <span className="text-[var(--lp-muted)] font-medium whitespace-nowrap truncate">
                      #{artLoc.tag}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[var(--lp-ink)] group-hover:text-[var(--lp-accent)] transition-colors whitespace-nowrap shrink-0">
                      <span>{ins.readArticle || locEx.readArticle}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>

        {/* GLOBAL EXHIBITIONS & LIVE DEPLOYMENT PHOTOGRAPHY STRIP */}
        <div className="mt-12 sm:mt-14 rounded-[26px] border border-[var(--lp-line)] bg-[var(--lp-tile)] p-4 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--lp-card)] border border-[var(--lp-line)]">
                <Calendar className="h-4 w-4 text-[var(--lp-accent)]" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-[var(--lp-ink)]">
                  {locEx.stripTitle}
                </h3>
                <p className="mt-0.5 text-[14px] sm:text-[14.5px] text-[var(--lp-muted)] leading-[1.5]">
                  {locEx.stripSubtitle}
                </p>
              </div>
            </div>

            <Link
              href={lPath("/events")}
              className="group inline-flex h-8.5 items-center gap-1.5 px-4 rounded-full border border-[var(--lp-line)] bg-white text-[13.5px] font-semibold text-[var(--lp-ink)] hover:border-[var(--lp-accent)] hover:text-[var(--lp-accent)] transition-all self-start sm:self-auto shrink-0"
            >
              <span>{locEx.stripBtn}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {locEx.highlights.map((item) => (
              <Link
                key={item.src}
                href={lPath("/events")}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--lp-line)] bg-neutral-900"
              >
                <Image
                  src={item.src}
                  alt={`${item.title} — ${item.caption}`}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-3">
                  <p className="text-[13.5px] sm:text-[14px] font-semibold text-white leading-[1.35]">{item.title}</p>
                  <p className="text-[13px] sm:text-[13.5px] text-white/85 leading-[1.4] line-clamp-1">{item.caption}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
