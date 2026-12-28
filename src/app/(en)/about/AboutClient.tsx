"use client";

import Header from "@/components/Header";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import {
  Target,
  Eye,
  ShieldCheck,
  User,
  Globe2,
  Tv,
  Sparkles,
  BarChart2,
  Zap,
  Lock,
  Rocket,
  MapPin,
  Building2,
  ArrowRight,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { Locale, getLocaleFromPathname } from "@/i18n/config";

interface AboutLocaleData {
  heroBadge: string;
  heroTitle: string;
  heroTitleHighlight: string;
  heroDescription: string;
  globalHqBadge: string;
  indiaBadge: string;
  chinaBadge: string;
  foundationBadge: string;
  foundationHeading: string;
  foundationSub: string;
  mission: { title: string; tagline: string; description: string; badge: string };
  vision: { title: string; tagline: string; description: string; badge: string };
  values: { title: string; tagline: string; description: string; badge: string };
  pillarsBadge: string;
  pillarsHeading: string;
  pillarsSub: string;
  pillars: { title: string; description: string }[];
  approachBadge: string;
  approachHeading: string;
  approachSub: string;
  approachItems: { number: string; title: string; description: string }[];
  industriesBadge: string;
  industriesHeading: string;
  industries: { name: string; count: string }[];
}

const LOCALIZED_ABOUT: Record<Locale, AboutLocaleData> = {
  en: {
    heroBadge: "About HS Global AI — The Digital Human Company",
    heroTitle: "Building the future of ",
    heroTitleHighlight: "physical AI engagement.",
    heroDescription:
      "HS Global AI develops enterprise-grade Digital Human AI, voice intelligence, and 3D holographic display hardware engineered to connect digital intelligence with physical spaces.",
    globalHqBadge: "Global HQ: Singapore (Paya Lebar Square)",
    indiaBadge: "India Engineering: Vijayawada (AP)",
    chinaBadge: "China Hardware Lab: Shenzhen (Bao'an)",
    foundationBadge: "Our Core Foundation",
    foundationHeading: "Mission, Vision & Ethical Principles",
    foundationSub: "How we build sustainable, trustworthy, and high-impact enterprise AI.",
    mission: {
      title: "Our Mission",
      tagline: "Empowering Human-AI Presence",
      description:
        "To deploy lifelike, empathetic AI digital humans that resolve routine visitor needs immediately in physical environments, supporting front-line teams with continuous 24/7 coverage.",
      badge: "Corporate Mission",
    },
    vision: {
      title: "Our Vision",
      tagline: "Autonomous Front-Line Workforce",
      description:
        "To become the world's most trusted provider of on-premise physical AI avatars and 3D volumetric displays, bridging digital intelligence with physical stores, clinics, and government facilities.",
      badge: "Global Vision",
    },
    values: {
      title: "Our Core Values",
      tagline: "Ethical & Air-Gapped AI",
      description:
        "Engineered on strict data privacy, local on-device GPU processing, and transparent customer assistance. We believe enterprise AI must operate safely without exposing private citizen data to third-party clouds.",
      badge: "Ethics & Air-Gap",
    },
    pillarsBadge: "Strategic Advantage",
    pillarsHeading: "Why Enterprise Leaders Choose HS Global AI",
    pillarsSub: "Eight reasons leading retail chains, hospitals, and high-security institutions partner with us.",
    pillars: [
      {
        title: "Autonomous Digital Humans",
        description: "Deploy photorealistic avatars that engage visitors naturally with lip synchronization, eye-contact sensing, and compassionate dialogue.",
      },
      {
        title: "180+ Global Languages",
        description: "Communicate fluently across 180+ international languages and regional dialects with instant auto-switching and natural accents.",
      },
      {
        title: "3D Volumetric Hardware",
        description: "Enclose digital human assistants in life-sized 55'', 65'', 75'', and 86'' holographic cabinets and glasses-free executive spatial displays.",
      },
      {
        title: "Low-Latency Spoken Dialogue",
        description: "Responsive speech pipeline delivers natural vocal responses under 200ms, eliminating awkward conversational pauses.",
      },
      {
        title: "Air-Gapped On-Device Processing",
        description: "100% private local GPU edge workstation hosting. Zero customer audio or facial biometrics ever leave your facility.",
      },
      {
        title: "Domain-Grounded Intelligence",
        description: "Index store catalogs, hospital clinical triage protocols, and corporate SOP manuals with strict zero-hallucination guardrails.",
      },
      {
        title: "Scalable Front-Desk Offloading",
        description: "Offload repetitive visitor greetings, product lookups, and directional inquiries across shifts with an always-attentive digital assistant.",
      },
      {
        title: "Continuous Platform Evolution",
        description: "Continuous upgrades to facial mesh deformation, speech models, and spatial display controllers from our Singapore and India labs.",
      },
    ],
    approachBadge: "Our Architecture Approach",
    approachHeading: "Intelligent by design. Practical by nature.",
    approachSub: "We engineer AI for the realities of physical spaces: crowd noise, fluctuating footfall, offline reliability, and absolute privacy compliance.",
    approachItems: [
      {
        number: "01",
        title: "Air-Gapped by Design",
        description: "Engineered to run entirely on local GPU workstations without cloud dependencies, ensuring complete local data residency and zero external audio transmission.",
      },
      {
        number: "02",
        title: "Designed for Physical Footfall",
        description: "Built specifically for the acoustics, lighting conditions, and visitor dynamics of busy retail stores, hospital lobbies, and public exhibitions.",
      },
      {
        number: "03",
        title: "Zero Wait-Time Customer Care",
        description: "Eliminates front-desk bottlenecks and queue frustration with immediate vocal greeting and instant product or department wayfinding.",
      },
      {
        number: "04",
        title: "Enterprise Turnkey Deployment",
        description: "From hardware enclosure delivery to custom avatar branding and localized document indexing, our engineers deliver ready-to-run systems.",
      },
    ],
    industriesBadge: "Target Deployments",
    industriesHeading: "Industries We Serve",
    industries: [
      { name: "Retail & Luxury Flagships", count: "Smart Store Concierge & Inventory Guides" },
      { name: "Hospitals & Medical Centers", count: "Patient Intake & Compassionate Wayfinding" },
      { name: "Banking & Wealth Management", count: "Holographic Branch Bankers & Account Advisory" },
      { name: "Defence & High-Security Sites", count: "100% Air-Gapped Visitor Briefing Assistants" },
      { name: "Events, Expos & Museums", count: "Multilingual Hologram Docents & Keynote Presenters" },
      { name: "Corporate Headquarters", count: "Front-Desk Digital Receptionists & Badge Issuance" },
    ],
  },
  zh: {
    heroBadge: "关于 HS Global AI — 数字人智能科技领航者",
    heroTitle: "构建实体交互的 ",
    heroTitleHighlight: "未来图景。",
    heroDescription:
      "HS Global AI 研发企业级 AI 数字人、语音智能与 3D 全息显示硬件，致力于连接数字智能与实体物理空间，打造端侧私有化部署的数字化劳动力。",
    globalHqBadge: "全球总部：新加坡 (Paya Lebar Square)",
    indiaBadge: "印度工程中心：维杰亚瓦达 (Vijayawada)",
    chinaBadge: "中国硬件实验室：深圳 (宝安)",
    foundationBadge: "核心基石",
    foundationHeading: "使命、愿景与伦理原则",
    foundationSub: "我们如何构建可持续、值得信赖且具高商业价值的企业级 AI。",
    mission: {
      title: "我们的使命",
      tagline: "赋能人机共存与交互",
      description:
        "在实体环境中部署逼真、富有共情力的 AI 数字人，即时解决访客日常需求，为一线团队提供 24/7 全天候支持与迎宾服务。",
      badge: "企业使命",
    },
    vision: {
      title: "我们的愿景",
      tagline: "自主运营的一线数字化劳动力",
      description:
        "成为全球最受信赖的端侧 AI 数字人与 3D 容积全息显示提供商，将数字智能深度融入实体零售、医院与公共机构。",
      badge: "全球愿景",
    },
    values: {
      title: "核心价值观",
      tagline: "严谨负责的物理隔离 AI",
      description:
        "建立在严格数据隐私、端侧 GPU 本地推理和透明服务的基础上。企业级 AI 绝不能将客户机密数据暴露给第三方公有云。",
      badge: "伦理与安全",
    },
    pillarsBadge: "战略优势",
    pillarsHeading: "为何企业领袖选择 HS Global AI",
    pillarsSub: "领先零售集团、三甲医院与高安全级别机构与我们合作的八大核心理由。",
    pillars: [
      {
        title: "自主交互数字人",
        description: "部署逼真超写实阿凡达，具备自然唇形同步、视线对齐感知与生动共情对话能力。",
      },
      {
        title: "180+ 全球语言交流",
        description: "流利支持 180+ 种全球语言与区域方言，具备毫秒级首句自动语种识别与母语发音切换。",
      },
      {
        title: "3D 立体全息硬件",
        description: "搭载于 55、65、75 及 86 寸等身真人体积全息仓与高精度裸眼 3D 空间交互大屏。",
      },
      {
        title: "小于 200ms 极速语音响应",
        description: "高效端侧语音处理管道，消除对话卡顿延迟，实现如同面对面的实时口语交互。",
      },
      {
        title: "物理隔离端侧计算",
        description: "100% 本地 GPU 工作站闭环处理。零访客语音音频或生物特征数据流出企业物理网点。",
      },
      {
        title: "严谨领域知识对齐",
        description: "严格基于上传的商品目录、医疗分诊规程与企业制度文件作答，彻底消除 AI 幻觉。",
      },
      {
        title: "前台工作量显著分流",
        description: "高效分流重复性问询、查价与导览工作，大幅降低人员轮班压力与服务排队瓶颈。",
      },
      {
        title: "软硬件持续迭代升级",
        description: "由新加坡与印度研发实验室持续推动面部网格形变、语音大模型与光学显示控制器升级。",
      },
    ],
    approachBadge: "系统架构理念",
    approachHeading: "智能天成，笃行致远。",
    approachSub: "专为实体物理环境的现实挑战而生：环境杂音、客流波动、离线稳定运行与绝对隐私合规。",
    approachItems: [
      {
        number: "01",
        title: "原生物理隔离设计",
        description: "完全在本地端侧 GPU 工作站运行，无需公网云端依赖，确保数据 100% 本地驻留与安全性。",
      },
      {
        number: "02",
        title: "专为实体客流环境优化",
        description: "针对喧嚣零售门店、医院大厅与展馆的复杂采光、环境混响与多人群动线量身打造。",
      },
      {
        number: "03",
        title: "零等待极速客户服务",
        description: "通过主动视线捕捉与即时语音问答，化解高峰期排队拥堵，瞬间指引商品或服务路线。",
      },
      {
        number: "04",
        title: "企业交钥匙式交付",
        description: "从高规格硬件外壳制造到专属阿凡达定制及本地知识库索引，工程师提供即插即用完整交付。",
      },
    ],
    industriesBadge: "落地行业领域",
    industriesHeading: "我们所服务的核心行业",
    industries: [
      { name: "高端零售与奢品旗舰店", count: "智能大堂导购与库存穿搭向导" },
      { name: "综合医院与医疗中心", count: "门诊患者分诊与温情就医路线指引" },
      { name: "银行与财富管理中心", count: "全息大堂理财助理与业务合规答疑" },
      { name: "国防安防与高保密园区", count: "100% 物理隔离离线访客安检宣讲" },
      { name: "文旅会展博览与博物馆", count: "多语言全息讲解员与主旨演讲虚拟主持" },
      { name: "大型企业总部大楼", count: "数字化前台接待与自动化访客发卡" },
    ],
  },
  ru: {
    heroBadge: "О компании HS Global AI — Создатели Цифровых Людей",
    heroTitle: "Создавая будущее ",
    heroTitleHighlight: "физического взаимодействия с ИИ.",
    heroDescription:
      "HS Global AI разрабатывает корпоративных цифровых людей, голосовой интеллект и 3D-голографические дисплеи для связи цифровых данных с физическим пространством.",
    globalHqBadge: "Штаб-квартира: Сингапур (Paya Lebar Square)",
    indiaBadge: "Инженерный центр: Индия (Виджаявада)",
    chinaBadge: "Аппаратная лаборатория: Китай (Шэньчжэнь)",
    foundationBadge: "Фундамент компании",
    foundationHeading: "Миссия, видение и принципы",
    foundationSub: "Как мы создаем надежный, безопасный и полезный корпоративный ИИ.",
    mission: {
      title: "Наша миссия",
      tagline: "Объединяя людей и искусственный интеллект",
      description:
        "Внедрять фотореалистичных, эмпатичных цифровых людей, которые моментально решают запросы посетителей в физических пространствах 24/7.",
      badge: "Миссия",
    },
    vision: {
      title: "Наше видение",
      tagline: "Автономные цифровые сотрудники",
      description:
        "Быть ведущим мировым поставщиком автономных физических аватаров и 3D-голографических дисплеев для ритейла, больниц и госструктур.",
      badge: "Видение",
    },
    values: {
      title: "Ценности",
      tagline: "Этичный и изолированный ИИ",
      description:
        "Абсолютная конфиденциальность данных, локальная обработка на GPU и прозрачность. Мы не передаем данные посетителей в сторонние облака.",
      badge: "Безопасность",
    },
    pillarsBadge: "Преимущества",
    pillarsHeading: "Почему лидеры выбирают HS Global AI",
    pillarsSub: "Восемь ключевых причин сотрудничества с нами крупнейших сетей, больниц и закрытых объектов.",
    pillars: [
      {
        title: "Автономные цифровые люди",
        description: "Фотореалистичные аватары с естественной синхронизацией губ и живой мимикой.",
      },
      {
        title: "180+ языков мира",
        description: "Свободное общение на международных и региональных языках с мгновенным автоопределением речи.",
      },
      {
        title: "3D-голографическое оборудование",
        description: "Голографические кабинеты 55'', 65'', 75'', 86'' и пространственные 4K-дисплеи.",
      },
      {
        title: "Ответ голосом < 200 мс",
        description: "Мгновенный голосовой ответ без неловких пауз и задержек облачных сетей.",
      },
      {
        title: "100% оффлайн-обработка на GPU",
        description: "Полная изоляция от внешнего интернета. Ни один байт аудио не покидает здание.",
      },
      {
        title: "Строго достоверные данные",
        description: "Ответы опираются исключительно на загруженные каталоги и регламенты без галлюцинаций.",
      },
      {
        title: "Разгрузка персонала ресепшн",
        description: "Автоматизация рутинных справок, навигации и каталогов без усталости сотрудников.",
      },
      {
        title: "Непрерывные инновации",
        description: "Постоянное совершенствование анимации и речевых моделей нашими лабораториями.",
      },
    ],
    approachBadge: "Архитектурный подход",
    approachHeading: "Разумный подход. Надежность в деталях.",
    approachSub: "Создано для шумных залов, переменного освещения и строгой конфиденциальности.",
    approachItems: [
      {
        number: "01",
        title: "Полная автономность",
        description: "Работает полностью на локальных GPU без облачной инфраструктуры.",
      },
      {
        number: "02",
        title: "Для реального потока людей",
        description: "Специально адаптировано под акустику и динамику торговых залов и вестибюлей.",
      },
      {
        number: "03",
        title: "Обслуживание без очередей",
        description: "Мгновенное голосовое приветствие и точная маршрутизация посетителей.",
      },
      {
        number: "04",
        title: "Решение под ключ",
        description: "От поставки дисплеев до настройки аватара и локальной базы знаний.",
      },
    ],
    industriesBadge: "Сферы применения",
    industriesHeading: "Отрасли, которые мы обслуживаем",
    industries: [
      { name: "Ритейл и флагманские бутики", count: "Умный консультант и навигация по каталогу" },
      { name: "Больницы и медицинские центры", count: "Прием пациентов и вежливая маршрутизация" },
      { name: "Банки и управление активами", count: "Голографический консультант отделения" },
      { name: "Охраняемые объекты и безопасность", count: "Изолированный инструктаж посетителей" },
      { name: "Музеи, выставки и конференции", count: "Многоязычный голографический экскурсовод" },
      { name: "Корпоративные штаб-квартиры", count: "Цифровой секретарь и регистрация гостей" },
    ],
  },
  es: {
    heroBadge: "Acerca de HS Global AI — La Compañía de Humanos Digitales",
    heroTitle: "Construyendo el futuro de la ",
    heroTitleHighlight: "interacción física con IA.",
    heroDescription:
      "HS Global AI desarrolla humanos digitales empresariales, inteligencia de voz y hardware holográfico 3D diseñados para conectar el mundo digital con los espacios físicos.",
    globalHqBadge: "Sede Global: Singapur (Paya Lebar Square)",
    indiaBadge: "Ingeniería: India (Vijayawada)",
    chinaBadge: "Laboratorio Hardware: China (Shenzhen)",
    foundationBadge: "Nuestros Fundamentos",
    foundationHeading: "Misión, Visión y Principios Éticos",
    foundationSub: "Cómo desarrollamos una IA empresarial sostenible, confiable y de alto impacto.",
    mission: {
      title: "Nuestra Misión",
      tagline: "Potenciando la presencia humana con IA",
      description:
        "Desplegar humanos digitales empáticos y realistas que resuelvan necesidades de visitantes al instante en entornos físicos 24/7.",
      badge: "Misión Corporativa",
    },
    vision: {
      title: "Nuestra Visión",
      tagline: "Fuerza laboral autónoma en recepción",
      description:
        "Ser el líder mundial en avatares de IA en hardware local y pantallas volumétricas 3D para tiendas, clínicas y edificios públicos.",
      badge: "Visión Global",
    },
    values: {
      title: "Valores Fundamentales",
      tagline: "IA Ética y Aislada de la Red",
      description:
        "Privacidad rigurosa de datos, procesamiento local en GPU y servicio transparente. La IA no debe enviar datos privados a la nube.",
      badge: "Ética y Privacidad",
    },
    pillarsBadge: "Ventaja Estratégica",
    pillarsHeading: "Por qué los líderes empresariales eligen HS Global AI",
    pillarsSub: "Ocho razones por las que las principales cadenas y hospitales se asocian con nosotros.",
    pillars: [
      {
        title: "Humanos Digitales Autónomos",
        description: "Avatares fotorrealistas con sincronización labial y conversación empática natural.",
      },
      {
        title: "Más de 180 Idiomas Globales",
        description: "Comunicación fluida en 180+ idiomas con detección y cambio automático al instante.",
      },
      {
        title: "Hardware Volumétrico 3D",
        description: "Cabinas holográficas a tamaño real de 55'', 65'', 75'' y 86'' y pantallas espaciales.",
      },
      {
        title: "Respuesta de Voz Sub-200ms",
        description: "Interacción instantánea que elimina silencios incómodos y esperas de red.",
      },
      {
        title: "Procesamiento Local en GPU",
        description: "100% privado en estaciones de trabajo locales sin salida de datos a la nube.",
      },
      {
        title: "Precisión Basada en Documentos",
        description: "Respuestas ancladas en catálogos y protocolos internos sin alucinaciones.",
      },
      {
        title: "Descarga de Tareas en Recepción",
        description: "Automatización de consultas y orientación constante para aliviar al personal.",
      },
      {
        title: "Innovación Continua",
        description: "Mejoras periódicas en modelos de lenguaje, mallas faciales y controladores ópticos.",
      },
    ],
    approachBadge: "Enfoque Arquitectónico",
    approachHeading: "Inteligente por diseño. Práctico por naturaleza.",
    approachSub: "Diseñado para los desafíos reales: ruido ambiental, cambios de luz y máxima privacidad.",
    approachItems: [
      {
        number: "01",
        title: "Aislado por Diseño",
        description: "Funciona completamente en GPU locales sin ninguna dependencia de la nube.",
      },
      {
        number: "02",
        title: "Para Entornos con Tráfico Real",
        description: "Optimizado para la acústica y dinámica de tiendas, hospitales y ferias.",
      },
      {
        number: "03",
        title: "Atención al Cliente Sin Esperas",
        description: "Saludo inmediato por voz y orientación rápida de productos o servicios.",
      },
      {
        number: "04",
        title: "Solución Llave en Mano",
        description: "Desde el hardware hasta el avatar corporativo y la base de conocimiento local.",
      },
    ],
    industriesBadge: "Sectores Clave",
    industriesHeading: "Industrias que Atendemos",
    industries: [
      { name: "Comercio Minorista y Lujo", count: "Conserje inteligente y guía de catálogo" },
      { name: "Hospitales y Centros Médicos", count: "Admisión de pacientes y orientación médica" },
      { name: "Banca y Gestión Financiera", count: "Banquero holográfico en sucursales" },
      { name: "Instalaciones de Alta Seguridad", count: "Briefings de seguridad 100% offline" },
      { name: "Eventos, Ferias y Museos", count: "Guía holográfico multilingüe y presentador" },
      { name: "Sedes Corporativas", count: "Recepción digital y gestión de credenciales" },
    ],
  },
  fr: {
    heroBadge: "À propos de HS Global AI — L'Entreprise des Humains Digitaux",
    heroTitle: "Bâtir l'avenir de l'accueil ",
    heroTitleHighlight: "physique par l'IA.",
    heroDescription:
      "HS Global AI conçoit des humains digitaux professionnels, une intelligence vocale et des écrans holographiques 3D reliant l'intelligence numérique aux espaces physiques.",
    globalHqBadge: "Siège Mondial : Singapour (Paya Lebar Square)",
    indiaBadge: "Ingénierie : Inde (Vijayawada)",
    chinaBadge: "Lab Matériel : Chine (Shenzhen)",
    foundationBadge: "Nos Fondements",
    foundationHeading: "Mission, Vision & Principes Éthiques",
    foundationSub: "Comment nous bâtissons une IA d'entreprise pérenne, fiable et performante.",
    mission: {
      title: "Notre Mission",
      tagline: "Développer la présence humaine grâce à l'IA",
      description:
        "Déployer des humains virtuels empathiques et réalistes qui répondent aux besoins des visiteurs 24/7 dans les espaces physiques.",
      badge: "Mission d'Entreprise",
    },
    vision: {
      title: "Notre Vision",
      tagline: "Une main-d'œuvre digitale autonome en première ligne",
      description:
        "Devenir le leader mondial des avatars physiques en local et des écrans volumétriques 3D pour les commerces, les hôpitaux et les sites publics.",
      badge: "Vision Mondiale",
    },
    values: {
      title: "Valeurs Fondamentales",
      tagline: "IA Éthique et Hors Ligne",
      description:
        "Protection rigoureuse des données, traitement local sur GPU et transparence. L'IA d'entreprise ne doit pas transmettre les données privées au cloud.",
      badge: "Éthique & Sécurité",
    },
    pillarsBadge: "Avantages Stratégiques",
    pillarsHeading: "Pourquoi les dirigeants choisissent HS Global AI",
    pillarsSub: "Huit raisons majeures pour lesquelles les grands groupes et hôpitaux collaborent avec nous.",
    pillars: [
      {
        title: "Humains Digitaux Autonomes",
        description: "Avatars photoréalistes avec synchronisation labiale et dialogue empathique naturel.",
      },
      {
        title: "Plus de 180 Langues Mondiales",
        description: "Communication fluide dans 180+ langues avec détection et bascule instantanées.",
      },
      {
        title: "Équipements Volumétriques 3D",
        description: "Caissons holographiques 55'', 65'', 75'', 86'' grandeur nature et écrans spatiaux.",
      },
      {
        title: "Réponse Vocale en Moins de 200ms",
        description: "Interactions vocales naturelles sans latence réseau ni temps de pause gênant.",
      },
      {
        title: "Traitement Local sur GPU",
        description: "100% privé sur stations de travail locales sans transfert de voix vers le cloud.",
      },
      {
        title: "Précision Documentaire Stricte",
        description: "Restitution fidèle basée sur vos catalogues et protocoles, sans hallucination.",
      },
      {
        title: "Délestage des Équipes d'Accueil",
        description: "Prise en charge continue des questions fréquentes et du guidage des visiteurs.",
      },
      {
        title: "Évolution Continue de la Plateforme",
        description: "Mises à niveau régulières des animations faciales, modèles vocaux et optiques 3D.",
      },
    ],
    approachBadge: "Notre Approche Architecturale",
    approachHeading: "Intelligent par conception. Pratique par essence.",
    approachSub: "Conçu pour les défis réels : bruit ambiant, flux de visiteurs et conformité absolue.",
    approachItems: [
      {
        number: "01",
        title: "Isolé du Réseau par Conception",
        description: "Fonctionne entièrement sur stations GPU locales sans dépendance au cloud.",
      },
      {
        number: "02",
        title: "Adapté au Flux Physique Réel",
        description: "Optimisé pour l'acoustique et la luminosité des boutiques et halls d'accueil.",
      },
      {
        number: "03",
        title: "Accueil Sans Attente",
        description: "Prise en charge vocale instantanée et orientation fluide des visiteurs.",
      },
      {
        number: "04",
        title: "Déploiement Clé en Main",
        description: "Du matériel physique à l'avatar personnalisé et la base documentaire locale.",
      },
    ],
    industriesBadge: "Secteurs Cibles",
    industriesHeading: "Industries que Nous Servons",
    industries: [
      { name: "Commerce et Boutiques de Luxe", count: "Concierge intelligent et guide de catalogue" },
      { name: "Hôpitaux et Pôles Médicaux", count: "Accueil patient et orientation bienveillante" },
      { name: "Banque et Gestion de Fortune", count: "Conseiller holographique en agence" },
      { name: "Sites Sensibles et Défense", count: "Consignes de sécurité 100% hors ligne" },
      { name: "Salons, Expos et Musées", count: "Guide holographique multilingue et conférencier" },
      { name: "Sièges Sociaux d'Entreprises", count: "Réceptionniste digital et badges visiteurs" },
    ],
  },
};

const PILLAR_ICONS = [User, Globe2, Tv, Zap, Lock, Sparkles, BarChart2, Rocket];
const FOUNDATION_ICONS = [Target, Eye, ShieldCheck];

export default function AboutClient() {
  const pathname = usePathname();
  const currentLocale = getLocaleFromPathname(pathname);
  const a = LOCALIZED_ABOUT[currentLocale] || LOCALIZED_ABOUT.en;

  const missionVisionList = [
    { ...a.mission, icon: FOUNDATION_ICONS[0] },
    { ...a.vision, icon: FOUNDATION_ICONS[1] },
    { ...a.values, icon: FOUNDATION_ICONS[2] },
  ];

  return (
    <main className="min-h-screen overflow-x-clip bg-[var(--lp-bg)] text-[var(--lp-ink)] selection:bg-[var(--lp-accent)] selection:text-white">
      <Header />

      {/* HERO SECTION */}
      <section className="relative px-4 pt-28 pb-12 sm:px-6 md:pt-36 md:pb-16 border-b border-[var(--lp-line)]">
        <div className="mx-auto max-w-[1200px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Category Tag */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--lp-line)] bg-[var(--lp-tile)] px-3.5 py-1.5 mb-6">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--lp-accent)] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--lp-accent)]" />
              </span>
              <span className="text-[12px] font-semibold uppercase tracking-wider text-[var(--lp-ink-2)]">
                {a.heroBadge}
              </span>
            </div>

            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <h1 className="text-balance text-[40px] font-semibold leading-[1.04] tracking-[-0.04em] text-[var(--lp-ink)] sm:text-[54px] lg:text-[64px]">
                  {a.heroTitle}
                  <span className="text-[var(--lp-muted)]">
                    {a.heroTitleHighlight}
                  </span>
                </h1>
              </div>

              <div className="lg:col-span-5 lg:pb-2">
                <p className="text-[16px] leading-[1.65] text-[var(--lp-ink-2)] sm:text-[18px]">
                  {a.heroDescription}
                </p>

                {/* GLOBAL OFFICES */}
                <div className="mt-6 flex flex-wrap gap-2 text-xs font-medium text-[var(--lp-ink)]">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=60+Paya+Lebar+Road,+%2307-54,+Paya+Lebar+Square,+Singapore+409051"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--lp-line)] bg-[var(--lp-card)] px-3 py-1 shadow-2xs hover:border-[var(--lp-accent)] hover:text-[var(--lp-accent)] transition-colors"
                  >
                    <MapPin className="h-3 w-3 text-[var(--lp-accent)]" />
                    {a.globalHqBadge}
                  </a>
                  <a
                    href="https://www.google.com/maps/place/HS+GLOBAL+SG+PTE+LTD(INDIA)/@16.5294115,80.6710744,17z/data=!4m6!3m5!1s0x3a35e5b4fd9dfb2d:0xa85104746b554b94!8m2!3d16.5294115!4d80.6710744!16s%2Fg%2F11x82y6fb3"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--lp-line)] bg-[var(--lp-card)] px-3 py-1 shadow-2xs hover:border-[var(--lp-accent)] hover:text-[var(--lp-accent)] transition-colors"
                  >
                    <Building2 className="h-3 w-3 text-[var(--lp-accent)]" />
                    {a.indiaBadge}
                  </a>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Bao'an+District,+Shenzhen,+China"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--lp-line)] bg-[var(--lp-card)] px-3 py-1 shadow-2xs hover:border-[var(--lp-accent)] hover:text-[var(--lp-accent)] transition-colors"
                  >
                    <Globe2 className="h-3 w-3 text-[var(--lp-accent)]" />
                    {a.chinaBadge}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MISSION, VISION & VALUES */}
      <section className="px-4 py-20 sm:px-6 md:py-28 bg-[var(--lp-tile)]">
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto max-w-[44rem] text-center mb-16">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-[var(--lp-accent-ink)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--lp-accent)]" />
              {a.foundationBadge}
            </span>
            <h2 className="mt-2 text-balance text-[34px] font-semibold leading-[1.06] tracking-[-0.04em] text-[var(--lp-ink)] sm:text-[44px]">
              {a.foundationHeading}
            </h2>
            <p className="mt-4 text-[17px] leading-[1.6] text-[var(--lp-ink-2)]">
              {a.foundationSub}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {missionVisionList.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  className="group flex flex-col justify-between rounded-[28px] border border-[var(--lp-line)] bg-[var(--lp-card)] p-8 shadow-[var(--lp-shadow-card)]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 3 }}
                        transition={{ type: "spring", stiffness: 400, damping: 20 }}
                        className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--lp-line)] bg-[var(--lp-tile)] text-[var(--lp-accent)] shadow-xs"
                      >
                        <Icon className="w-6 h-6" strokeWidth={1.75} />
                      </motion.div>
                      <span className="rounded-full bg-[rgba(255,90,31,0.08)] px-3 py-1 text-[11px] font-semibold text-[var(--lp-accent-ink)]">
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="mt-6 text-2xl font-bold text-[var(--lp-ink)]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[var(--lp-muted)]">
                      {item.tagline}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[var(--lp-ink-2)]">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE HS GLOBAL AI — 8 ENTERPRISE PILLARS */}
      <section className="px-4 py-20 sm:px-6 md:py-28 bg-[var(--lp-bg)]">
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto max-w-[44rem] text-center mb-16">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-[var(--lp-accent-ink)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--lp-accent)]" />
              {a.pillarsBadge}
            </span>
            <h2 className="mt-2 text-balance text-[34px] font-semibold leading-[1.06] tracking-[-0.04em] text-[var(--lp-ink)] sm:text-[44px]">
              {a.pillarsHeading}
            </h2>
            <p className="mt-4 text-[17px] leading-[1.6] text-[var(--lp-ink-2)]">
              {a.pillarsSub}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {a.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <motion.div
                  key={pillar.title}
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  className="group flex flex-col justify-between rounded-[24px] border border-[var(--lp-line)] bg-[var(--lp-tile)] p-6 shadow-[var(--lp-shadow-card)]"
                >
                  <div>
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 3 }}
                      transition={{ type: "spring", stiffness: 400, damping: 20 }}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--lp-line)] bg-[var(--lp-card)] text-[var(--lp-accent)] shadow-xs"
                    >
                      <Icon className="w-5 h-5" strokeWidth={1.75} />
                    </motion.div>

                    <h3 className="mt-5 text-[17px] font-bold text-[var(--lp-ink)]">
                      {pillar.title}
                    </h3>

                    <p className="mt-2 text-[13px] leading-relaxed text-[var(--lp-ink-2)]">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="px-4 py-20 sm:px-6 md:py-28 bg-[var(--lp-tile)] border-t border-[var(--lp-line)]">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-14 grid gap-8 lg:grid-cols-2 lg:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-[var(--lp-accent-ink)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--lp-accent)]" />
                {a.approachBadge}
              </span>
              <h2 className="mt-2 text-balance text-[34px] font-semibold leading-[1.06] tracking-[-0.04em] text-[var(--lp-ink)] sm:text-[44px]">
                {a.approachHeading}
              </h2>
            </div>
            <p className="text-[16px] leading-[1.65] text-[var(--lp-ink-2)]">
              {a.approachSub}
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {a.approachItems.map((item) => (
              <div
                key={item.number}
                className="rounded-[24px] border border-[var(--lp-line)] bg-[var(--lp-card)] p-7 shadow-[var(--lp-shadow-card)]"
              >
                <span className="text-sm font-semibold text-[var(--lp-accent)]">
                  {item.number}
                </span>
                <h3 className="mt-3 text-xl font-bold text-[var(--lp-ink)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--lp-ink-2)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TARGET SECTORS WE SERVE */}
      <section className="px-4 py-20 sm:px-6 md:py-28 bg-[var(--lp-bg)] border-t border-[var(--lp-line)]">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-12">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-[var(--lp-accent-ink)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--lp-accent)]" />
              {a.industriesBadge}
            </span>
            <h2 className="mt-2 text-balance text-[34px] font-semibold leading-[1.06] tracking-[-0.04em] text-[var(--lp-ink)] sm:text-[44px]">
              {a.industriesHeading}
            </h2>
          </div>

          <div className="divide-y divide-[var(--lp-line)] border-y border-[var(--lp-line)]">
            {a.industries.map((ind, i) => (
              <div
                key={ind.name}
                className="group flex flex-col justify-between py-6 sm:flex-row sm:items-center transition-colors hover:bg-[var(--lp-tile)]/50 px-2 rounded-xl"
              >
                <div className="flex items-center gap-4">
                  <span className="text-sm font-semibold text-[var(--lp-muted)]">
                    0{i + 1}
                  </span>
                  <h3 className="text-lg font-bold text-[var(--lp-ink)] group-hover:text-[var(--lp-accent)] transition-colors">
                    {ind.name}
                  </h3>
                </div>
                <span className="mt-2 text-xs font-medium text-[var(--lp-muted)] sm:mt-0 flex items-center gap-2">
                  <span>{ind.count}</span>
                  <ArrowRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-[var(--lp-accent)]" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
      <Footer />
    </main>
  );
}
