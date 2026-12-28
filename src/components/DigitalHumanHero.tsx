"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  Store,
  HeartPulse,
  Shield,
  Sparkles,
  Globe,
  Cpu,
  ArrowRight,
  Lock,
  CheckCircle2,
  Pause,
  Play,
  MessageSquare,
} from "lucide-react";
import {
  Locale,
  getLocaleFromPathname,
  getLocalizedPath,
} from "@/i18n/config";

interface PromptOption {
  question: string;
  answer: string;
}

interface DomainPersonaData {
  domainName: string;
  personaName: string;
  personaRole: string;
  capabilityBadge: string;
  modeBadge: string;
  initialMessage: string;
  promptOptions: PromptOption[];
}

interface LocalizedHeroCopy {
  topBadge: string;
  topBadgeHighlight: string;
  title: string;
  titleSub: string;
  description: string;
  dihuavaBold: string;
  primaryCta: string;
  secondaryCta: string;
  metric1Val: string;
  metric1Sub: string;
  metric2Val: string;
  metric2Sub: string;
  metric3Val: string;
  metric3Sub: string;
  transcriptTitle: string;
  previewBadge: string;
  speakingStatus: string;
  listeningStatus: string;
  autoLabel: string;
  pausedLabel: string;
  pauseAriaLabel: string;
  resumeAriaLabel: string;
  askPrefix: string;
  selectedPromptLabel: string;
  simulationDisclaimer: string;
  personas: Record<string, DomainPersonaData>;
}

const AUTO_ROTATE_MS = 6000;
const INACTIVITY_RESUME_MS = 12000;

const LOCALIZED_HERO: Record<Locale, LocalizedHeroCopy> = {
  en: {
    topBadge: "DIHUAVA Offline Engine",
    topBadgeHighlight: "Edge Digital Humans",
    title: "The digital workforce for enterprise.",
    titleSub: "Lifelike presence, zero cloud dependency.",
    description:
      "HS Global AI combines the DIHUAVA offline AI software platform with life-size 3D Hologram Boxes and 4K Spatial Displays for interactive visitor engagement on private hardware.",
    dihuavaBold: "DIHUAVA",
    primaryCta: "Deploy Digital Workforce",
    secondaryCta: "Explore Hardware",
    metric1Val: "180+ Langs",
    metric1Sub: "+ 7 Indian regional",
    metric2Val: "Air-Gapped",
    metric2Sub: "On-device by default",
    metric3Val: "100% Offline",
    metric3Sub: "Local RAG & Edge AI",
    transcriptTitle: "Simulated Speech Transcript",
    previewBadge: "Interactive Preview",
    speakingStatus: "Speaking",
    listeningStatus: "Listening",
    autoLabel: "Auto · 6s",
    pausedLabel: "Paused",
    pauseAriaLabel: "Pause automatic industry rotation",
    resumeAriaLabel: "Resume automatic industry rotation",
    askPrefix: "Try asking",
    selectedPromptLabel: "Simulated query",
    simulationDisclaimer:
      "Interactive UI preview with simulated responses. Real-time voice & on-device RAG run on deployed DIHUAVA systems.",
    personas: {
      retail: {
        domainName: "Retail",
        personaName: "Elena",
        personaRole: "Store Concierge",
        capabilityBadge: "CSV Product Catalog RAG",
        modeBadge: "24/7 Floor Coverage",
        initialMessage:
          "Welcome to our flagship showroom. Ask me about available sizes, backroom inventory, material care, or curated pairing recommendations.",
        promptOptions: [
          {
            question: "Check Chelsea Boot in size 42",
            answer:
              "Size 42 in the Chelsea Leather Boot is available in Backroom Shelf B-4. I can display the lookbook card here or reserve a pair at Fitting Counter 2.",
          },
          {
            question: "Suggest a luxury silk gift pairing",
            answer:
              "Our Artisan Silk Scarf pairs directly with the Hand-Poured Amber Crystal Candle from the seasonal collection, including bespoke boutique gift wrapping.",
          },
          {
            question: "Explain your return window",
            answer:
              "Unworn items in original condition can be exchanged or returned within 30 days across all flagship locations using your digital receipt.",
          },
        ],
      },
      healthcare: {
        domainName: "Healthcare",
        personaName: "Sophia",
        personaRole: "Patient Guidance",
        capabilityBadge: "Local Data Residency",
        modeBadge: "180+ Spoken Languages",
        initialMessage:
          "Hello, I am Sophia. I help patients navigate hospital wings, review pre-appointment instructions, and locate clinic reception desks in their preferred language.",
        promptOptions: [
          {
            question: "Directions to Radiology Suite 2B",
            answer:
              "Take the west elevators to Level 2, turn left past the central atrium, and follow the blue corridor markers straight to Radiology Suite 2B.",
          },
          {
            question: "Pre-procedure fasting checklist",
            answer:
              "Per clinic guidelines, please avoid solid foods for 8 hours before your scheduled time. Clear water is typically permitted up to 2 hours before arrival.",
          },
          {
            question: "Speak with reception in Hindi or Tamil",
            answer:
              "I understand and speak 180+ global languages including 7 Indian regional languages on-device, helping every patient feel understood immediately.",
          },
        ],
      },
      defence: {
        domainName: "Security",
        personaName: "Victoria",
        personaRole: "Air-Gapped Host",
        capabilityBadge: "100% Offline By Default",
        modeBadge: "Zero Cloud Transmission",
        initialMessage:
          "Secure offline node active. Procedural manuals, visitor safety protocols, and facility directories run locally on dedicated GPU hardware with zero WAN dependency.",
        promptOptions: [
          {
            question: "Verify network air-gap status",
            answer:
              "All speech recognition, document search, and avatar synthesis run 100% locally on hardware. Zero voice audio or queries leave this premise.",
          },
          {
            question: "Open emergency evacuation map",
            answer:
              "Displaying Wing B assembly routes and muster point Alpha-2 directly from your verified local facility safety manual.",
          },
          {
            question: "Check visitor escort protocol",
            answer:
              "Level-2 visitors require host verification at Security Desk 1 and badge activation prior to entering controlled operations corridors.",
          },
        ],
      },
      events: {
        domainName: "Events",
        personaName: "Meilin",
        personaRole: "Expo Concierge",
        capabilityBadge: '55"–86" Hologram Ready',
        modeBadge: "Selfie & QR Experience",
        initialMessage:
          "Welcome to the exhibition pavilion! Ask me for hall maps, keynote timings, booth showcases, or how Selfie With Avatar works on screen.",
        promptOptions: [
          {
            question: "Where is the AI keynote stage?",
            answer:
              "The main keynote begins in 15 minutes at Grand Auditorium Hall A, just past Concourse 3 on your right.",
          },
          {
            question: "How does Selfie With Avatar work?",
            answer:
              "Tap Selfie on screen to stand beside me in life-size volumetric 3D—the kiosk composites your photo locally and generates an instant QR share link.",
          },
          {
            question: "Switch greeting to Spanish or Mandarin",
            answer:
              "Just speak naturally in Spanish, Mandarin, French, Russian, or Hindi—language switching happens automatically on the very first sentence.",
          },
        ],
      },
    },
  },
  zh: {
    topBadge: "DIHUAVA 离线端侧引擎",
    topBadgeHighlight: "端侧智能数字人",
    title: "面向企业的全新数字化劳动力。",
    titleSub: "超逼真具身呈现，零云端网络依赖。",
    description:
      "HS Global AI 将 DIHUAVA 离线端侧 AI 软件平台与真人等身 3D 全息仓、4K 裸眼 3D 空间屏深度融合，在私有化专属硬件上打造沉浸式访客交互体验。",
    dihuavaBold: "DIHUAVA",
    primaryCta: "部署数字化员工",
    secondaryCta: "了解硬件产品",
    metric1Val: "180+ 种全球语言",
    metric1Sub: "+ 7 种印度区域语言",
    metric2Val: "物理隔离安全",
    metric2Sub: "默认端侧本地闭环",
    metric3Val: "100% 离线运行",
    metric3Sub: "本地 RAG 与端侧 AI",
    transcriptTitle: "模拟语音交互对答",
    previewBadge: "交互演示预览",
    speakingStatus: "播报中",
    listeningStatus: "待机聆听",
    autoLabel: "自动 · 6秒",
    pausedLabel: "已暂停",
    pauseAriaLabel: "暂停自动行业轮播",
    resumeAriaLabel: "恢复自动行业轮播",
    askPrefix: "试试向",
    selectedPromptLabel: "模拟提问",
    simulationDisclaimer:
      "当前为交互式界面模拟演示；实时语音对话与本地 RAG 由实际部署的 DIHUAVA 系统提供。",
    personas: {
      retail: {
        domainName: "零售",
        personaName: "Elena",
        personaRole: "门店导购顾问",
        capabilityBadge: "CSV商品目录知识库 RAG",
        modeBadge: "24/7 现场值守",
        initialMessage:
          "欢迎光临旗舰店！您可以随时向我咨询当前库存尺码、库房存货、面料洗涤保养或本季推荐穿搭搭配。",
        promptOptions: [
          {
            question: "查询 42 码切尔西皮靴库存",
            answer:
              "42码切尔西真皮短靴目前在库房B-4货架有现货。我可以为您调取画册细节，或直接安排在2号试衣间预留试穿。",
          },
          {
            question: "推荐一款高档丝巾礼品搭配",
            answer:
              "我们的手工真丝印花方巾非常适合搭配本季限定琥珀晶石香薰蜡烛，并提供专属高定礼品盒包装服务。",
          },
          {
            question: "了解退换货政策与流程",
            answer:
              "未经穿着且吊牌完好的正价商品，可在30天内凭电子收据在任意直营旗舰店办理换货或退货手续。",
          },
        ],
      },
      healthcare: {
        domainName: "医疗",
        personaName: "Sophia",
        personaRole: "就医导诊向导",
        capabilityBadge: "医疗数据本地驻留",
        modeBadge: "180+ 种语言即时应答",
        initialMessage:
          "您好，我是 Sophia。我可以协助您查询各科室就医路线、术前检查须知，并使用您的母语指引挂号与就医前台。",
        promptOptions: [
          {
            question: "放射影像科 2B 诊室怎么走？",
            answer:
              "请搭乘西侧直梯到达2楼，穿过中央中庭后左转，顺着地面蓝色地标走廊直行即可到达放射影像科2B诊室。",
          },
          {
            question: "空腹检查前准备注意事项",
            answer:
              "根据门诊检查规程，预约采血前请禁食8小时。少量白开水通常可在检查前2小时以前饮用。",
          },
          {
            question: "使用印地语或泰米尔语导医",
            answer:
              "我支持在端侧本地识别与流利表达180+种全球语言及7种印度方言，帮助每位患者获得无障碍贴心指引。",
          },
        ],
      },
      defence: {
        domainName: "安全",
        personaName: "Victoria",
        personaRole: "物理隔离迎宾接待",
        capabilityBadge: "100% 物理隔离默认离线",
        modeBadge: "零外部云端通信外发",
        initialMessage:
          "安全离线节点已激活。入厂规章、访客安全须知与园区设施指南均在专属GPU硬件上闭环运行，零公网依赖。",
        promptOptions: [
          {
            question: "验证网络物理隔离运行状态",
            answer:
              "所有语音识别、文档搜索与数字人渲染均100%在本地硬件执行。零语音音频与查询数据离开物理设施。",
          },
          {
            question: "调取紧急疏散逃生路线图",
            answer:
              "已直接从您经过本地合规验证的安全手册中，为您调取B区应急疏散路线与Alpha-2紧急集合点标识。",
          },
          {
            question: "核对访客随行护送入厂流程",
            answer:
              "二级访客需在1号安保台完成身份核对并发放激活通行门禁卡，方可进入受控作业区走廊。",
          },
        ],
      },
      events: {
        domainName: "展会",
        personaName: "Meilin",
        personaRole: "会展专属接待",
        capabilityBadge: "55至86寸立体全息仓呈现",
        modeBadge: "自拍合影与扫码分享",
        initialMessage:
          "欢迎来到博览会展馆！您可以向我咨询展馆导览图、主旨演讲时间表、亮点展台，或了解屏幕合影自拍体验！",
        promptOptions: [
          {
            question: "人工智能主旨演讲在哪个厅？",
            answer:
              "开幕主旨演讲将在15分钟后于A厅大会堂举行，穿过右手边的3号中央连廊即可抵达。",
          },
          {
            question: "如何体验与数字人合影自拍？",
            answer:
              "点击屏幕上的自拍按钮，即可与我等身立体合影，设备将在本地完成合成并生成即时扫码下载二维码。",
          },
          {
            question: "切换为西班牙语或普通话欢迎词",
            answer:
              "您只需直接用西班牙语、普通话、法语、俄语或印地语说话，系统将在第一句即自动自适应识别并切换语言。",
          },
        ],
      },
    },
  },
  ru: {
    topBadge: "DIHUAVA Оффлайн Движок",
    topBadgeHighlight: "Локальные Цифровые Люди",
    title: "Цифровая рабочая сила для предприятий.",
    titleSub: "Живое присутствие, ноль зависимости от облака.",
    description:
      "HS Global AI объединяет оффлайн-платформу DIHUAVA с 3D-голографическими кубами в полный рост и 4K пространственными дисплеями для защищенного взаимодействия на частном оборудовании.",
    dihuavaBold: "DIHUAVA",
    primaryCta: "Внедрить цифровых сотрудников",
    secondaryCta: "Изучить оборудование",
    metric1Val: "180+ языков",
    metric1Sub: "+ 7 региональных языков",
    metric2Val: "Изолированный",
    metric2Sub: "Локально по умолчанию",
    metric3Val: "100% Оффлайн",
    metric3Sub: "Локальный RAG и Edge AI",
    transcriptTitle: "Симуляция стенограммы речи",
    previewBadge: "Интерактивный просмотр",
    speakingStatus: "Говорит",
    listeningStatus: "Ожидание",
    autoLabel: "Авто · 6с",
    pausedLabel: "Пауза",
    pauseAriaLabel: "Приостановить автоматическую смену отраслей",
    resumeAriaLabel: "Возобновить автоматическую смену отраслей",
    askPrefix: "Спросить у",
    selectedPromptLabel: "Выбранный запрос",
    simulationDisclaimer:
      "Интерактивный предпросмотр с симуляцией ответов. Живой голос и локальный RAG работают на развернутых системах DIHUAVA.",
    personas: {
      retail: {
        domainName: "Ритейл",
        personaName: "Elena",
        personaRole: "Консультант магазина",
        capabilityBadge: "RAG по каталогу CSV",
        modeBadge: "24/7 в торговом зале",
        initialMessage:
          "Добро пожаловать в флагманский магазин! Спросите меня о наличии размеров, остатках на складе, уходе за тканями или готовых стильных образах.",
        promptOptions: [
          {
            question: "Проверить ботинки челси 42 размера",
            answer:
              "Ботинки челси 42 размера есть на складе в секции B-4. Могу вывести изображение на экран или отложить пару в примерочную №2.",
          },
          {
            question: "Подобрать подарок к шелковому платку",
            answer:
              "К нашему шелковому платку идеально подходит парфюмированная свеча с янтарем из сезонной коллекции в фирменной подарочной упаковке.",
          },
          {
            question: "Условия и сроки возврата товара",
            answer:
              "Товары в идеальном состоянии без следов носки можно обменять или вернуть в течение 30 дней в любом флагманском магазине по электронному чеку.",
          },
        ],
      },
      healthcare: {
        domainName: "Медицина",
        personaName: "Sophia",
        personaRole: "Маршрутизация пациентов",
        capabilityBadge: "Локальные данные",
        modeBadge: "180+ языков общения",
        initialMessage:
          "Здравствуйте, я Sophia. Помогаю сориентироваться в отделениях больницы, ознакомиться с подготовкой к процедурам и найти нужный кабинет на вашем языке.",
        promptOptions: [
          {
            question: "Как пройти в кабинет рентгенологии 2B?",
            answer:
              "Поднимитесь на западном лифте на 2 этаж, поверните налево за центральным атриумом и следуйте по синей разметке прямо к кабинету 2B.",
          },
          {
            question: "Памятка перед сдачей анализов натощак",
            answer:
              "По регламенту клиники воздержитесь от приема твердой пищи за 8 часов до визита. Чистую воду можно пить за 2 часа до сдачи анализов.",
          },
          {
            question: "Разговор с регистратурой на хинди или тамильском",
            answer:
              "Я понимаю и свободно говорю на 180+ языках мира, включая 7 индийских региональных языков прямо на устройстве.",
          },
        ],
      },
      defence: {
        domainName: "Безопасность",
        personaName: "Victoria",
        personaRole: "Изолированный хост",
        capabilityBadge: "100% оффлайн по умолчанию",
        modeBadge: "Ноль данных в облако",
        initialMessage:
          "Изолированный защищенный узел активен. Регламенты, инструктажи по технике безопасности и схемы объектов работают локально на GPU без доступа к внешней сети.",
        promptOptions: [
          {
            question: "Проверить статус изоляции от сети",
            answer:
              "Распознавание речи, поиск регламентов и генерация аватара работают на 100% локально. Ни один байт не передается наружу.",
          },
          {
            question: "Показать схему эвакуации при ЧС",
            answer:
              "Отображаю пути эвакуации сектора B и точку сбора Альфа-2 напрямую из верифицированного локального руководства по безопасности.",
          },
          {
            question: "Проверить протокол сопровождения гостей",
            answer:
              "Посетителям 2-го уровня требуется подтверждение на посту охраны №1 и активация пропуска перед входом в служебные коридоры.",
          },
        ],
      },
      events: {
        domainName: "Выставки",
        personaName: "Meilin",
        personaRole: "Консьерж выставки",
        capabilityBadge: 'Для голограмм 55"–86"',
        modeBadge: "Селфи и QR-код",
        initialMessage:
          "Добро пожаловать в павильон! Спросите меня о плане залов, расписании ключевых докладов или как работает совместное фото-селфи на экране.",
        promptOptions: [
          {
            question: "Где проходит главная ИИ-конференция?",
            answer:
              "Главный доклад начнется через 15 минут в Большом зале А, сразу за галереей №3 справа.",
          },
          {
            question: "Как работает селфи с аватаром?",
            answer:
              "Нажмите кнопку Селфи на экране, чтобы сфотографироваться рядом со мной в 3D — терминал скомпонует снимок локально и покажет QR-код.",
          },
          {
            question: "Переключить приветствие на испанский или китайский",
            answer:
              "Просто начните говорить на испанском, китайском, французском или русском — переключение произойдет автоматически с первой же фразы.",
          },
        ],
      },
    },
  },
  es: {
    topBadge: "Motor Offline DIHUAVA",
    topBadgeHighlight: "Humanos Digitales en el Dispositivo",
    title: "La fuerza laboral digital para empresas.",
    titleSub: "Presencia realista, cero dependencia de la nube.",
    description:
      "HS Global AI combina la plataforma de software offline DIHUAVA con cajas holográficas 3D a tamaño real y pantallas espaciales 4K para una atención interactiva en hardware privado.",
    dihuavaBold: "DIHUAVA",
    primaryCta: "Desplegar fuerza laboral digital",
    secondaryCta: "Explorar hardware",
    metric1Val: "180+ idiomas",
    metric1Sub: "+ 7 idiomas regionales",
    metric2Val: "Aislado",
    metric2Sub: "En dispositivo por defecto",
    metric3Val: "100% Offline",
    metric3Sub: "RAG local e IA en dispositivo",
    transcriptTitle: "Transcripción simulada",
    previewBadge: "Vista previa interactiva",
    speakingStatus: "Hablando",
    listeningStatus: "Escuchando",
    autoLabel: "Auto · 6s",
    pausedLabel: "Pausado",
    pauseAriaLabel: "Pausar rotación automática de industrias",
    resumeAriaLabel: "Reanudar rotación automática de industrias",
    askPrefix: "Prueba preguntar a",
    selectedPromptLabel: "Consulta simulada",
    simulationDisclaimer:
      "Vista previa interactiva con respuestas simuladas. La voz en tiempo real y el RAG local se ejecutan en sistemas DIHUAVA desplegados.",
    personas: {
      retail: {
        domainName: "Comercio",
        personaName: "Elena",
        personaRole: "Conserje de tienda",
        capabilityBadge: "RAG de catálogo CSV",
        modeBadge: "Cobertura 24/7",
        initialMessage:
          "¡Bienvenido a nuestra tienda insignia! Pregúnteme sobre tallas disponibles, inventario en almacén, cuidado de prendas o combinaciones recomendadas.",
        promptOptions: [
          {
            question: "Consultar botín Chelsea en talla 42",
            answer:
              "La talla 42 del botín Chelsea en cuero está disponible en el almacén B-4. Puedo mostrar el catálogo o reservarle un par en el probador 2.",
          },
          {
            question: "Sugerir una combinación de regalo con pañuelo de seda",
            answer:
              "Nuestro pañuelo de seda artesanal combina a la perfección con la vela aromática de cristal de ámbar en empaque exclusivo de boutique.",
          },
          {
            question: "Explicar el plazo de devoluciones",
            answer:
              "Los artículos sin usar en su estado original pueden cambiarse o devolverse en un plazo de 30 días en cualquier tienda insignia con su recibo digital.",
          },
        ],
      },
      healthcare: {
        domainName: "Salud",
        personaName: "Sophia",
        personaRole: "Guía de pacientes",
        capabilityBadge: "Residencia local de datos",
        modeBadge: "180+ idiomas hablados",
        initialMessage:
          "Hola, soy Sophia. Ayudo a los pacientes a orientarse en el hospital, revisar instrucciones previas a citas y localizar recepciones en su idioma.",
        promptOptions: [
          {
            question: "Indicaciones para la sala de radiología 2B",
            answer:
              "Tome los ascensores del ala oeste hasta el nivel 2, gire a la izquierda tras el atrio central y siga la línea azul hacia la sala 2B.",
          },
          {
            question: "Instrucciones de ayuno previas a análisis",
            answer:
              "Según las directrices clínicas, evite alimentos sólidos durante 8 horas antes de su cita. Se permite agua hasta 2 horas antes de llegar.",
          },
          {
            question: "Hablar con recepción en hindi o tamil",
            answer:
              "Comprendo y hablo más de 180 idiomas globales, incluyendo 7 regionales de la India, directamente en el dispositivo.",
          },
        ],
      },
      defence: {
        domainName: "Seguridad",
        personaName: "Victoria",
        personaRole: "Anfitrión aislado",
        capabilityBadge: "100% offline por defecto",
        modeBadge: "Cero transmisión a la nube",
        initialMessage:
          "Nodo seguro offline activo. Manuales de procedimientos, protocolos de seguridad de visitantes y directorios operan localmente en GPU dedicadas.",
        promptOptions: [
          {
            question: "Verificar estado de aislamiento de red",
            answer:
              "El reconocimiento de voz, la búsqueda de documentos y la síntesis del avatar se ejecutan 100% en el hardware local sin emisión de datos.",
          },
          {
            question: "Abrir mapa de evacuación de emergencia",
            answer:
              "Mostrando rutas de evacuación del ala B y punto de reunión Alfa-2 directamente desde su manual de seguridad local verificado.",
          },
          {
            question: "Consultar protocolo de escolta de visitas",
            answer:
              "Los visitantes de nivel 2 requieren verificación en el mostrador de seguridad 1 y activación de pase antes de entrar a zonas restringidas.",
          },
        ],
      },
      events: {
        domainName: "Eventos",
        personaName: "Meilin",
        personaRole: "Conserje de feria",
        capabilityBadge: 'Listo para holograma 55"–86"',
        modeBadge: "Selfie y código QR",
        initialMessage:
          "¡Bienvenido al pabellón de exposiciones! Pregúnteme por el mapa de stands, horarios de conferencias o cómo funciona la foto selfie conmigo.",
        promptOptions: [
          {
            question: "¿Dónde está el escenario principal de IA?",
            answer:
              "La ponencia principal comienza en 15 minutos en el auditorio principal de la sala A, pasando el vestíbulo 3 a su derecha.",
          },
          {
            question: "¿Cómo funciona el selfie con el avatar?",
            answer:
              "Pulse Selfie en la pantalla para posar a mi lado en 3D volumétrico: el quiosco compone la foto localmente y genera un código QR instantáneo.",
          },
          {
            question: "Cambiar saludo a español o mandarín",
            answer:
              "Hable de forma natural en español, mandarín, francés, ruso o hindi: el cambio de idioma se realiza de forma automática en la primera frase.",
          },
        ],
      },
    },
  },
  fr: {
    topBadge: "Moteur Hors Ligne DIHUAVA",
    topBadgeHighlight: "Humains Digitaux sur Appareil",
    title: "La main-d'œuvre digitale pour l'entreprise.",
    titleSub: "Présence réaliste, zéro dépendance au cloud.",
    description:
      "HS Global AI associe la plateforme logicielle hors ligne DIHUAVA à des caissons holographiques 3D grandeur nature et des écrans spatiaux 4K pour un accueil interactif sur matériel privé.",
    dihuavaBold: "DIHUAVA",
    primaryCta: "Déployer des employés digitaux",
    secondaryCta: "Découvrir le matériel",
    metric1Val: "180+ langues",
    metric1Sub: "+ 7 langues régionales",
    metric2Val: "Réseau isolé",
    metric2Sub: "Sur appareil par défaut",
    metric3Val: "100% Hors ligne",
    metric3Sub: "RAG local & IA embarquée",
    transcriptTitle: "Transcription simulée",
    previewBadge: "Aperçu interactif",
    speakingStatus: "En parole",
    listeningStatus: "À l'écoute",
    autoLabel: "Auto · 6s",
    pausedLabel: "En pause",
    pauseAriaLabel: "Mettre en pause la rotation automatique",
    resumeAriaLabel: "Reprendre la rotation automatique",
    askPrefix: "Essayez de demander à",
    selectedPromptLabel: "Question simulée",
    simulationDisclaimer:
      "Aperçu interactif avec réponses simulées. La voix en temps réel et le RAG local fonctionnent sur les systèmes DIHUAVA déployés.",
    personas: {
      retail: {
        domainName: "Commerce",
        personaName: "Elena",
        personaRole: "Concierge de magasin",
        capabilityBadge: "RAG catalogue CSV",
        modeBadge: "Présence 24/7",
        initialMessage:
          "Bienvenue dans notre boutique phare ! Interrogez-moi sur les tailles en stock, l'inventaire en réserve, l'entretien des matières ou des idées de looks.",
        promptOptions: [
          {
            question: "Vérifier la bottine Chelsea en pointure 42",
            answer:
              "La bottine Chelsea en cuir en taille 42 est disponible en réserve étagère B-4. Je peux afficher le lookbook ou vous réserver la paire en cabine 2.",
          },
          {
            question: "Conseiller une idée de cadeau avec un carré de soie",
            answer:
              "Notre carré de soie artisanal s'accorde élégamment avec la bougie cristal d'ambre de la collection saisonnière, dans son coffret cadeau soigné.",
          },
          {
            question: "Expliquer les conditions de retour",
            answer:
              "Les articles non portés dans leur état d'origine peuvent être échangés ou remboursés sous 30 jours dans toutes nos boutiques sur présentation du ticket digital.",
          },
        ],
      },
      healthcare: {
        domainName: "Santé",
        personaName: "Sophia",
        personaRole: "Guide des patients",
        capabilityBadge: "Résidence locale des données",
        modeBadge: "180+ langues parlées",
        initialMessage:
          "Bonjour, je suis Sophia. J'aide les patients à s'orienter dans les services hospitaliers, à consulter les consignes et à trouver l'accueil dans leur langue.",
        promptOptions: [
          {
            question: "Itinéraire vers le service de radiologie 2B",
            answer:
              "Prenez les ascenseurs ouest jusqu'au 2e étage, tournez à gauche après l'atrium central et suivez la ligne bleue jusqu'au service 2B.",
          },
          {
            question: "Consignes de jeûne avant examen",
            answer:
              "Selon le protocole médical, veuillez ne pas consommer d'aliments solides 8 heures avant l'examen. L'eau reste autorisée jusqu'à 2 heures avant l'arrivée.",
          },
          {
            question: "Échanger avec l'accueil en hindi ou en tamoul",
            answer:
              "Je comprends et parle plus de 180 langues internationales et 7 dialectes indiens directement sur l'appareil pour un accueil fluide.",
          },
        ],
      },
      defence: {
        domainName: "Sécurité",
        personaName: "Victoria",
        personaRole: "Hôte hors ligne",
        capabilityBadge: "100% hors ligne par défaut",
        modeBadge: "Zéro transmission cloud",
        initialMessage:
          "Nœud sécurisé hors ligne actif. Les consignes internes, les protocoles de sécurité des visiteurs et les plans fonctionnent en local sur GPU dédié.",
        promptOptions: [
          {
            question: "Vérifier le statut d'isolation réseau",
            answer:
              "La reconnaissance vocale, la recherche documentaire et la synthèse de l'avatar s'exécutent intégralement sur le matériel local sans émission externe.",
          },
          {
            question: "Afficher le plan d'évacuation d'urgence",
            answer:
              "Affichage des itinéraires d'évacuation de l'aile B et du point de rassemblement Alpha-2 issus directement de votre manuel de sécurité vérifié.",
          },
          {
            question: "Consulter le protocole d'escorte des visiteurs",
            answer:
              "Les visiteurs de niveau 2 doivent être enregistrés au poste de sécurité 1 avec badge activé avant d'accéder aux couloirs d'opérations réservés.",
          },
        ],
      },
      events: {
        domainName: "Salons",
        personaName: "Meilin",
        personaRole: "Concierge de salon",
        capabilityBadge: 'Prêt hologramme 55"–86"',
        modeBadge: "Selfie & QR code",
        initialMessage:
          "Bienvenue sur le pavillon de l'exposition ! Demandez-moi le plan des stands, les horaires des conférences ou comment fonctionne le selfie à l'écran.",
        promptOptions: [
          {
            question: "Où se trouve la scène de la conférence IA ?",
            answer:
              "La conférence plénière débute dans 15 minutes dans le grand auditorium A, juste après la galerie 3 sur votre droite.",
          },
          {
            question: "Comment fonctionne le selfie avec l'avatar ?",
            answer:
              "Touchez Selfie à l'écran pour poser à mes côtés en 3D volumétrique : la borne compose la photo en local et génère instantanément un QR code de partage.",
          },
          {
            question: "Passer l'accueil en espagnol ou en mandarin",
            answer:
              "Parlez simplement en espagnol, mandarin, français, russe ou hindi : l'adaptation linguistique se fait automatiquement dès votre première phrase.",
          },
        ],
      },
    },
  },
};

const PERSONA_CONFIGS = [
  {
    id: "retail",
    domainIcon: Store,
    imageSrc: "/images/avatars/retail_concierge_hero.jpg",
    objectPosition: "50% 18%",
  },
  {
    id: "healthcare",
    domainIcon: HeartPulse,
    imageSrc: "/images/avatars/modern_digital_human_presenter.png",
    objectPosition: "50% 16%",
  },
  {
    id: "defence",
    domainIcon: Shield,
    imageSrc: "/images/avatars/executive_lady.png",
    objectPosition: "50% 22%",
  },
  {
    id: "events",
    domainIcon: Sparkles,
    imageSrc: "/images/avatars/asian_lady.png",
    objectPosition: "50% 24%",
  },
] as const;

const WAVEFORM_BARS = [
  { min: 4, peak1: 12, peak2: 7, duration: 0.68, delay: 0.0 },
  { min: 5, peak1: 18, peak2: 9, duration: 0.54, delay: 0.08 },
  { min: 4, peak1: 15, peak2: 11, duration: 0.62, delay: 0.16 },
  { min: 6, peak1: 20, peak2: 8, duration: 0.48, delay: 0.04 },
  { min: 4, peak1: 16, peak2: 12, duration: 0.58, delay: 0.12 },
  { min: 5, peak1: 19, peak2: 7, duration: 0.52, delay: 0.2 },
  { min: 4, peak1: 13, peak2: 9, duration: 0.64, delay: 0.1 },
  { min: 4, peak1: 10, peak2: 6, duration: 0.7, delay: 0.18 },
];

function AudioWaveform({
  status,
  variant = "dark",
  reducedMotion = false,
}: {
  status: "speaking" | "listening";
  variant?: "dark" | "light";
  reducedMotion?: boolean;
}) {
  const isSpeaking = status === "speaking";
  const barColor =
    variant === "dark"
      ? isSpeaking
        ? "bg-[var(--lp-accent)]"
        : "bg-emerald-400/80"
      : isSpeaking
        ? "bg-[var(--lp-accent)]"
        : "bg-emerald-600/75";

  return (
    <div
      className="flex items-center gap-[2.5px] h-5"
      aria-hidden="true"
    >
      {WAVEFORM_BARS.map((bar, idx) => (
        <motion.span
          key={idx}
          className={`w-[2.5px] rounded-full transition-colors duration-300 ${barColor}`}
          initial={false}
          animate={
            reducedMotion
              ? { height: isSpeaking ? Math.round(bar.peak1 * 0.65) : 5 }
              : isSpeaking
                ? {
                    height: [bar.min, bar.peak1, bar.peak2, Math.round(bar.peak1 * 0.85), bar.min],
                  }
                : {
                    height: [4, 6 + (idx % 3), 4],
                  }
          }
          transition={
            reducedMotion
              ? { duration: 0.2 }
              : isSpeaking
                ? {
                    duration: bar.duration,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: bar.delay,
                  }
                : {
                    duration: 1.9 + (idx % 3) * 0.25,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: idx * 0.14,
                  }
          }
        />
      ))}
    </div>
  );
}

export default function DigitalHumanHero() {
  const pathname = usePathname();
  const currentLocale = getLocaleFromPathname(pathname);
  const heroLoc = LOCALIZED_HERO[currentLocale] || LOCALIZED_HERO.en;
  const lPath = (path: string) => getLocalizedPath(path, currentLocale);
  const prefersReducedMotion = useReducedMotion() ?? false;

  const personas = PERSONA_CONFIGS.map((cfg) => {
    const data = heroLoc.personas[cfg.id] || LOCALIZED_HERO.en.personas[cfg.id];
    return {
      id: cfg.id,
      domainName: data.domainName,
      domainIcon: cfg.domainIcon,
      personaName: data.personaName,
      personaRole: data.personaRole,
      imageSrc: cfg.imageSrc,
      objectPosition: cfg.objectPosition,
      capabilityBadge: data.capabilityBadge,
      modeBadge: data.modeBadge,
      initialMessage: data.initialMessage,
      promptOptions: data.promptOptions,
    };
  });

  const [activeDomainId, setActiveDomainId] = useState<string>("retail");
  const [selectedPromptIndex, setSelectedPromptIndex] = useState<number | null>(null);
  const [typingTrigger, setTypingTrigger] = useState<number>(0);
  const [rotationCycle, setRotationCycle] = useState<number>(0);

  const [isHoverPaused, setIsHoverPaused] = useState<boolean>(false);
  const [isFocusPaused, setIsFocusPaused] = useState<boolean>(false);
  const [isInteractionPaused, setIsInteractionPaused] = useState<boolean>(false);
  const [isManualPaused, setIsManualPaused] = useState<boolean>(false);

  const inactivityTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeDomain =
    personas.find((p) => p.id === activeDomainId) || personas[0];
  const activePrompt =
    selectedPromptIndex !== null
      ? activeDomain.promptOptions[selectedPromptIndex] ?? null
      : null;
  const fullResponseText = activePrompt
    ? activePrompt.answer
    : activeDomain.initialMessage;

  const typingKey = `${activeDomain.id}-${selectedPromptIndex ?? "greeting"}-${currentLocale}-${typingTrigger}`;
  const [typingState, setTypingState] = useState<{
    key: string;
    charCount: number;
    settled: boolean;
  }>({ key: typingKey, charCount: 0, settled: false });

  const activeCharCount =
    typingState.key === typingKey ? typingState.charCount : 0;
  const isTypingSettled =
    typingState.key === typingKey && typingState.settled;
  const displayedText = prefersReducedMotion
    ? fullResponseText
    : fullResponseText.slice(0, activeCharCount);
  const aiStatus: "speaking" | "listening" = isTypingSettled
    ? "listening"
    : "speaking";

  const isRotationPaused =
    isHoverPaused || isFocusPaused || isInteractionPaused || isManualPaused;

  const clearInactivityTimer = useCallback(() => {
    if (inactivityTimerRef.current) {
      clearTimeout(inactivityTimerRef.current);
      inactivityTimerRef.current = null;
    }
  }, []);

  const pauseForUserInteraction = useCallback(() => {
    setIsInteractionPaused(true);
    clearInactivityTimer();
    inactivityTimerRef.current = setTimeout(() => {
      setIsInteractionPaused(false);
      inactivityTimerRef.current = null;
    }, INACTIVITY_RESUME_MS);
  }, [clearInactivityTimer]);

  useEffect(() => {
    return () => {
      clearInactivityTimer();
    };
  }, [clearInactivityTimer]);

  // Animated typing effect synced with active industry, selected prompt, and locale
  useEffect(() => {
    const totalLength = fullResponseText.length;

    if (prefersReducedMotion) {
      const settleTimer = setTimeout(() => {
        setTypingState({
          key: typingKey,
          charCount: totalLength,
          settled: true,
        });
      }, 1800);
      return () => clearTimeout(settleTimer);
    }

    let currentIndex = 0;
    // Adaptive speed so short and long localized responses finish smoothly before 6s rotation
    const charDelayMs = Math.max(
      12,
      Math.min(24, Math.floor(2850 / Math.max(totalLength, 1)))
    );

    let finishTimeout: ReturnType<typeof setTimeout> | null = null;
    const typingInterval = setInterval(() => {
      currentIndex += 1;
      const reachedEnd = currentIndex >= totalLength;
      setTypingState({
        key: typingKey,
        charCount: Math.min(currentIndex, totalLength),
        settled: false,
      });

      if (reachedEnd) {
        clearInterval(typingInterval);
        finishTimeout = setTimeout(() => {
          setTypingState({
            key: typingKey,
            charCount: totalLength,
            settled: true,
          });
        }, 420);
      }
    }, charDelayMs);

    return () => {
      clearInterval(typingInterval);
      if (finishTimeout) clearTimeout(finishTimeout);
    };
  }, [fullResponseText, typingKey, prefersReducedMotion]);

  // Automatic 6-second rotation across Retail -> Healthcare -> Security -> Events
  useEffect(() => {
    if (isRotationPaused) return;

    const timer = setTimeout(() => {
      setActiveDomainId((prevId) => {
        const currentIdx = PERSONA_CONFIGS.findIndex((p) => p.id === prevId);
        const nextIdx = (currentIdx + 1) % PERSONA_CONFIGS.length;
        return PERSONA_CONFIGS[nextIdx].id;
      });
      setSelectedPromptIndex(null);
      setTypingTrigger((n) => n + 1);
      setRotationCycle((n) => n + 1);
    }, AUTO_ROTATE_MS);

    return () => clearTimeout(timer);
  }, [activeDomainId, isRotationPaused, rotationCycle]);

  const handleSelectDomain = (domainId: string) => {
    pauseForUserInteraction();
    setActiveDomainId(domainId);
    setSelectedPromptIndex(null);
    setTypingTrigger((n) => n + 1);
    setRotationCycle((n) => n + 1);
  };

  const handleSelectPrompt = (index: number) => {
    pauseForUserInteraction();
    setSelectedPromptIndex(index);
    setTypingTrigger((n) => n + 1);
  };

  const handleToggleManualPause = () => {
    if (isRotationPaused) {
      setIsManualPaused(false);
      setIsInteractionPaused(false);
      setIsHoverPaused(false);
      setIsFocusPaused(false);
      clearInactivityTimer();
      setRotationCycle((n) => n + 1);
    } else {
      setIsManualPaused(true);
    }
  };

  const isSpeaking = aiStatus === "speaking";

  return (
    <section
      id="hero"
      className="relative overflow-hidden px-4 sm:px-6 lg:px-8 pt-20 pb-12 sm:pt-28 sm:pb-16 lg:pt-28 lg:pb-20 border-b border-[var(--lp-line)] bg-[var(--lp-bg)]"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* ASYMMETRIC SPLIT HERO: EDITORIAL VALUE PROP (5 COLS) + INTERACTIVE DIGITAL HUMAN STAGE (7 COLS) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* LEFT COLUMN: FOCUSED HEADLINE, CONCISE PROP & DUAL CTAS */}
          <div className="lg:col-span-5 text-left">
            <Link
              href={lPath("/products/ai-digital-human")}
              className="group inline-flex items-center gap-2 rounded-full border border-[var(--lp-line)] bg-[var(--lp-card)] px-3.5 py-1.5 text-xs font-medium text-[var(--lp-ink)] shadow-xs transition-all hover:border-[var(--lp-accent)]"
            >
              <span className="h-2 w-2 rounded-full bg-[var(--lp-accent)] shrink-0" />
              <span className="font-semibold">{heroLoc.topBadge}</span>
              <span className="text-[var(--lp-muted)]">·</span>
              <span className="text-[var(--lp-muted)] group-hover:text-[var(--lp-ink)] transition-colors">
                {heroLoc.topBadgeHighlight}
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-[var(--lp-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--lp-accent)]" />
            </Link>

            <h1 className="mt-5 text-balance text-3xl sm:text-4xl lg:text-[48px] font-bold tracking-tight text-[var(--lp-ink)] leading-[1.08]">
              {heroLoc.title}{" "}
              <span className="block mt-1 text-[var(--lp-muted)] font-medium text-2xl sm:text-3xl lg:text-[36px] leading-[1.16]">
                {heroLoc.titleSub}
              </span>
            </h1>

            <p className="mt-4 text-sm sm:text-base leading-[1.65] text-[var(--lp-ink-2)] max-w-xl">
              {heroLoc.description}
            </p>

            {/* DUAL CTAS */}
            <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                href={lPath("/contact")}
                className="group/hero-btn inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[var(--lp-ink)] px-6 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_1px_2px_rgba(17,17,19,0.24)] transition-all duration-150 hover:bg-[#2A2A2F] hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <span>{heroLoc.primaryCta}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/hero-btn:translate-x-1" />
              </Link>

              <Link
                href={lPath("/products")}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-[var(--lp-ink)] border border-[var(--lp-line)] shadow-xs transition-all duration-150 hover:bg-[var(--lp-tile)] hover:-translate-y-0.5 active:scale-[0.98]"
              >
                <span>{heroLoc.secondaryCta}</span>
              </Link>
            </div>

            {/* COMPACT VERIFIED CAPABILITY STRIP */}
            <div className="mt-7 pt-5 border-t border-[var(--lp-line)] grid grid-cols-3 gap-3">
              <div>
                <div className="flex items-center gap-1.5 text-sm sm:text-base font-bold text-[var(--lp-ink)]">
                  <Globe className="h-4 w-4 text-[var(--lp-accent)] shrink-0" />
                  <span>{heroLoc.metric1Val}</span>
                </div>
                <p className="text-[11px] sm:text-xs text-[var(--lp-muted)] mt-0.5">
                  {heroLoc.metric1Sub}
                </p>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-sm sm:text-base font-bold text-[var(--lp-ink)]">
                  <Lock className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>{heroLoc.metric2Val}</span>
                </div>
                <p className="text-[11px] sm:text-xs text-[var(--lp-muted)] mt-0.5">
                  {heroLoc.metric2Sub}
                </p>
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-sm sm:text-base font-bold text-[var(--lp-ink)]">
                  <Cpu className="h-4 w-4 text-[var(--lp-ink)] shrink-0" />
                  <span>{heroLoc.metric3Val}</span>
                </div>
                <p className="text-[11px] sm:text-xs text-[var(--lp-muted)] mt-0.5">
                  {heroLoc.metric3Sub}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: INTERACTIVE DIGITAL HUMAN EXPERIENCE PANEL (7 COLS) */}
          <div className="lg:col-span-7">
            <div
              onMouseEnter={() => setIsHoverPaused(true)}
              onMouseLeave={() => setIsHoverPaused(false)}
              onFocusCapture={() => setIsFocusPaused(true)}
              onBlurCapture={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                  setIsFocusPaused(false);
                }
              }}
              onTouchStart={pauseForUserInteraction}
              className="rounded-[26px] bg-[var(--lp-tile)] p-2 sm:p-3 border border-[var(--lp-line)] shadow-[var(--lp-shadow-card)]"
            >
              <div className="rounded-[20px] bg-[var(--lp-card)] p-3 sm:p-4 border border-[var(--lp-line)]">
                {/* SYNCHRONIZED INDUSTRY TABS + ACTIVE PERSONA & ROTATION STATUS */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-[var(--lp-line)]">
                  <div
                    role="tablist"
                    aria-label="Digital human industry showcase"
                    className="inline-flex items-center p-1 rounded-full bg-[var(--lp-tile)] border border-[var(--lp-line)] overflow-x-auto scrollbar-none max-w-full"
                  >
                    {personas.map((d) => {
                      const isSelected = activeDomain.id === d.id;
                      const Icon = d.domainIcon;
                      return (
                        <button
                          key={d.id}
                          id={`hero-tab-${d.id}`}
                          role="tab"
                          type="button"
                          aria-selected={isSelected}
                          aria-controls="hero-digital-human-stage"
                          onClick={() => handleSelectDomain(d.id)}
                          className={`inline-flex h-8 items-center gap-1.5 rounded-full px-2.5 sm:px-3 text-[11px] sm:text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                            isSelected
                              ? "bg-white text-[var(--lp-ink)] shadow-xs ring-1 ring-[var(--lp-line)]"
                              : "text-[var(--lp-muted)] hover:text-[var(--lp-ink)]"
                          }`}
                        >
                          <Icon
                            className={`h-3.5 w-3.5 shrink-0 transition-colors ${
                              isSelected
                                ? "text-[var(--lp-accent)]"
                                : "text-[var(--lp-muted)]"
                            }`}
                          />
                          <span>{d.domainName}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--lp-tile)] border border-[var(--lp-line)] text-[11px] font-medium text-[var(--lp-ink)]">
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-colors ${
                          isSpeaking
                            ? "bg-[var(--lp-accent)] animate-pulse"
                            : "bg-emerald-500"
                        }`}
                      />
                      <span className="font-semibold">
                        {activeDomain.personaName}
                      </span>
                      <span className="text-[var(--lp-muted)] hidden md:inline">
                        · {activeDomain.personaRole}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={handleToggleManualPause}
                      aria-label={
                        isRotationPaused
                          ? heroLoc.resumeAriaLabel
                          : heroLoc.pauseAriaLabel
                      }
                      aria-pressed={isRotationPaused}
                      className="inline-flex h-7 items-center gap-1 rounded-full border border-[var(--lp-line)] bg-white px-2.5 text-[10.5px] font-semibold text-[var(--lp-muted)] transition-colors hover:border-[var(--lp-ink)] hover:text-[var(--lp-ink)] cursor-pointer"
                    >
                      {isRotationPaused ? (
                        <Play className="h-2.5 w-2.5 fill-current text-[var(--lp-accent)]" />
                      ) : (
                        <Pause className="h-2.5 w-2.5 fill-current text-[var(--lp-ink)]" />
                      )}
                      <span>
                        {isRotationPaused
                          ? heroLoc.pausedLabel
                          : heroLoc.autoLabel}
                      </span>
                    </button>
                  </div>
                </div>

                {/* INTERACTIVE PORTRAIT STAGE WITH SMOOTH CROSSFADE + SUBTLE ZOOM */}
                <div
                  id="hero-digital-human-stage"
                  role="tabpanel"
                  aria-labelledby={`hero-tab-${activeDomain.id}`}
                  className="relative mt-3 aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#0B1224] shadow-inner select-none"
                >
                  {personas.map((persona) => {
                    const isActive = persona.id === activeDomain.id;
                    return (
                      <motion.div
                        key={persona.id}
                        initial={{ opacity: isActive ? 1 : 0, scale: 1.0 }}
                        animate={{
                          opacity: isActive ? 1 : 0,
                          scale: isActive
                            ? prefersReducedMotion
                              ? 1
                              : 1.055
                            : 1.0,
                        }}
                        transition={{
                          opacity: {
                            duration: 0.65,
                            ease: [0.22, 1, 0.36, 1],
                          },
                          scale: isActive
                            ? { duration: 6.2, ease: "linear" }
                            : { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
                        }}
                        className={`absolute inset-0 will-change-transform ${
                          isActive ? "z-[1]" : "z-0 pointer-events-none"
                        }`}
                        aria-hidden={!isActive}
                      >
                        <Image
                          src={persona.imageSrc}
                          alt={`${persona.personaName} — ${persona.personaRole} (${persona.domainName})`}
                          fill
                          priority={persona.id === "retail"}
                          loading="eager"
                          sizes="(max-width: 640px) 95vw, (max-width: 1024px) 90vw, 680px"
                          className="object-cover"
                          style={{ objectPosition: persona.objectPosition }}
                        />
                      </motion.div>
                    );
                  })}

                  {/* SUBTLE BOTTOM VIGNETTE FOR CRISP HUD CONTRAST WITHOUT OBSCURING FACE */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
                  />

                  {/* TOP-LEFT CAPABILITY BADGE */}
                  <div className="absolute left-3 top-3 z-20 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/65 px-2.5 sm:px-3 py-1 backdrop-blur-md">
                    <CheckCircle2 className="h-3 w-3 text-emerald-400 shrink-0" />
                    <span className="text-[10.5px] sm:text-[11px] font-semibold text-white">
                      {activeDomain.capabilityBadge}
                    </span>
                  </div>

                  {/* TOP-RIGHT MODE BADGE */}
                  <div className="absolute right-3 top-3 z-20 hidden sm:flex items-center gap-1.5 rounded-full border border-white/15 bg-black/65 px-3 py-1 backdrop-blur-md">
                    <Lock className="h-3 w-3 text-[var(--lp-accent)] shrink-0" />
                    <span className="text-[11px] font-semibold text-white">
                      {activeDomain.modeBadge}
                    </span>
                  </div>

                  {/* BOTTOM OVERLAY: AVATAR IDENTITY + ANIMATED WAVEFORM & SPEAKING/LISTENING STATUS */}
                  <div className="absolute inset-x-3 bottom-3 z-20 flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm sm:text-[15px] font-bold tracking-tight text-white drop-shadow-xs">
                          {activeDomain.personaName}
                        </span>
                        <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-white/95 backdrop-blur-sm">
                          {activeDomain.domainName}
                        </span>
                      </div>
                      <p className="text-[11px] sm:text-xs font-medium text-white/80 truncate mt-0.5">
                        {activeDomain.personaRole}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/65 px-2.5 sm:px-3 py-1.5 backdrop-blur-md shrink-0">
                      <AudioWaveform
                        status={aiStatus}
                        variant="dark"
                        reducedMotion={prefersReducedMotion}
                      />
                      <span className="inline-flex items-center gap-1.5 text-[10.5px] sm:text-[11px] font-semibold text-white">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isSpeaking
                              ? "bg-[var(--lp-accent)] animate-pulse"
                              : "bg-emerald-400"
                          }`}
                        />
                        <span>
                          {isSpeaking
                            ? heroLoc.speakingStatus
                            : heroLoc.listeningStatus}
                        </span>
                      </span>
                    </div>
                  </div>

                  {/* SYNCHRONIZED 6-SECOND CAROUSEL PROGRESS BAR */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 z-30 h-[3px] bg-white/15 overflow-hidden"
                  >
                    {!isRotationPaused && (
                      <motion.div
                        key={`progress-${activeDomain.id}-${rotationCycle}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: AUTO_ROTATE_MS / 1000,
                          ease: "linear",
                        }}
                        style={{ transformOrigin: "left" }}
                        className="h-full w-full bg-[var(--lp-accent)]"
                      />
                    )}
                  </div>
                </div>

                {/* SIMULATED SPEECH TRANSCRIPT PANEL WITH ANIMATED TYPING EFFECT */}
                <div className="mt-2.5 sm:mt-3 rounded-xl bg-[var(--lp-tile)] border border-[var(--lp-line)] p-2.5 sm:p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] mb-1.5">
                    <div className="inline-flex items-center gap-1.5 font-semibold text-[var(--lp-ink)]">
                      <AudioWaveform
                        status={aiStatus}
                        variant="light"
                        reducedMotion={prefersReducedMotion}
                      />
                      <span>{heroLoc.transcriptTitle}</span>
                      <span className="hidden sm:inline-flex items-center rounded-full bg-white border border-[var(--lp-line)] px-2 py-0.5 text-[10px] font-medium text-[var(--lp-muted)]">
                        {heroLoc.previewBadge}
                      </span>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10.5px] font-semibold transition-colors ${
                        isSpeaking
                          ? "bg-[var(--lp-accent)]/12 text-[var(--lp-accent-ink)]"
                          : "bg-emerald-500/12 text-emerald-700"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isSpeaking
                            ? "bg-[var(--lp-accent)] animate-pulse"
                            : "bg-emerald-600"
                        }`}
                      />
                      <span>
                        {isSpeaking
                          ? heroLoc.speakingStatus
                          : heroLoc.listeningStatus}
                      </span>
                    </span>
                  </div>

                  {activePrompt && (
                    <div className="mb-1.5 inline-flex items-center gap-1.5 text-[11px] text-[var(--lp-muted)]">
                      <MessageSquare className="h-3 w-3 text-[var(--lp-accent)] shrink-0" />
                      <span className="font-semibold text-[var(--lp-ink-2)]">
                        {heroLoc.selectedPromptLabel}:
                      </span>
                      <span className="italic truncate max-w-full">
                        {activePrompt.question}
                      </span>
                    </div>
                  )}

                  {/* ZERO-LAYOUT-SHIFT TYPING CONTAINER */}
                  <div className="relative text-xs sm:text-[13px] leading-relaxed font-medium">
                    <p
                      className="invisible select-none"
                      aria-hidden="true"
                    >
                      &ldquo;{fullResponseText}&rdquo;
                    </p>
                    <p
                      className="absolute inset-0 text-[var(--lp-ink)]"
                      aria-live="polite"
                    >
                      &ldquo;{displayedText}
                      {isSpeaking && (
                        <span
                          aria-hidden="true"
                          className="inline-block w-[2px] h-[1.05em] align-[-0.14em] ml-0.5 bg-[var(--lp-accent)] animate-pulse"
                        />
                      )}
                      {displayedText.length >= fullResponseText.length
                        ? "\u201D"
                        : ""}
                    </p>
                  </div>
                </div>

                {/* CLICKABLE SUGGESTED QUESTIONS */}
                <div className="mt-2.5 sm:mt-3 flex flex-wrap items-center gap-1.5">
                  <span className="text-[10.5px] sm:text-[11px] font-semibold text-[var(--lp-muted)] mr-1">
                    {heroLoc.askPrefix} {activeDomain.personaName}:
                  </span>
                  {activeDomain.promptOptions.map((opt, idx) => {
                    const isPromptActive = selectedPromptIndex === idx;
                    return (
                      <button
                        key={opt.question}
                        type="button"
                        onClick={() => handleSelectPrompt(idx)}
                        aria-pressed={isPromptActive}
                        className={`inline-flex min-h-[28px] sm:min-h-[30px] items-center rounded-full border px-2.5 sm:px-3 py-1 text-left text-[10.5px] sm:text-[11px] leading-snug font-medium transition-all cursor-pointer active:scale-[0.98] ${
                          isPromptActive
                            ? "border-[var(--lp-accent)] bg-[var(--lp-accent)]/10 text-[var(--lp-accent-ink)] shadow-2xs"
                            : "bg-[var(--lp-tile)] border-[var(--lp-line)] text-[var(--lp-ink)] hover:border-[var(--lp-accent)] hover:text-[var(--lp-accent)] hover:bg-white"
                        }`}
                      >
                        {opt.question}
                      </button>
                    );
                  })}
                </div>

                {/* TRANSPARENT SIMULATION CAPTION + STEP INDICATORS */}
                <div className="mt-2.5 pt-2 border-t border-[var(--lp-line)]/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <p className="text-[10.5px] leading-snug text-[var(--lp-muted)]">
                    {heroLoc.simulationDisclaimer}
                  </p>
                  <div
                    className="flex items-center gap-1.5 shrink-0"
                    aria-label="Industry slide indicators"
                  >
                    {personas.map((p) => {
                      const isCurrent = p.id === activeDomain.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => handleSelectDomain(p.id)}
                          aria-label={p.domainName}
                          className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                            isCurrent
                              ? "w-5 bg-[var(--lp-accent)]"
                              : "w-1.5 bg-[var(--lp-line-strong)] hover:bg-[var(--lp-muted)]"
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
