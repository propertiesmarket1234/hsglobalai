"use client";

import { usePathname } from "next/navigation";
import { CheckCircle2, AlertTriangle, Globe, Lock, Sparkles, Clock } from "lucide-react";
import { Locale, getLocaleFromPathname } from "@/i18n/config";

interface ComparisonRow {
  feature: string;
  featureSub: string;
  chatbot: {
    tag: string;
    desc: string;
  };
  humanStaff: {
    tag: string;
    desc: string;
  };
  digitalHuman: {
    tag: string;
    desc: string;
  };
}

const LOCALIZED_COMPARISON: Record<
  Locale,
  {
    badge: string;
    title: string;
    pills: { label: string }[];
    mobileBreakdown: string;
    swipeTable: string;
    headers: [string, string, string, string];
    rows: ComparisonRow[];
  }
> = {
  en: {
    badge: "Comparison Overview",
    title: "Embodied Digital Humans vs. legacy alternatives.",
    pills: [
      { label: "Lifelike Physical Presence" },
      { label: "180+ Spoken Languages" },
      { label: "On-Device Privacy" },
    ],
    mobileBreakdown: "Architectural breakdown",
    swipeTable: "Swipe table →",
    headers: [
      "Evaluation Dimension",
      "Conventional Chatbots",
      "Manual Front Desk",
      "HS Global AI Digital Human",
    ],
    rows: [
      {
        feature: "Visitor Presence & Engagement",
        featureSub: "Physical visual draw in physical facilities",
        chatbot: {
          tag: "Small Screen Widget",
          desc: "Overlooked text box with low user retention",
        },
        humanStaff: {
          tag: "Stationary Staff",
          desc: "High when present at desk, absent during breaks",
        },
        digitalHuman: {
          tag: "Life-Sized Embodied Host",
          desc: "3D Hologram Box or 4K Spatial Display commanding immediate attention",
        },
      },
      {
        feature: "Extended Hours & Coverage",
        featureSub: "Operational availability & staffing costs",
        chatbot: {
          tag: "24/7 (Text Only)",
          desc: "Available online, but cannot greet physical footfall",
        },
        humanStaff: {
          tag: "Shift-Constrained",
          desc: "Requires multi-shift overtime, recruitment & ongoing training",
        },
        digitalHuman: {
          tag: "Continuous 24/7 Floor Coverage",
          desc: "Zero staffing fatigue, consistent enterprise hospitality day & night",
        },
      },
      {
        feature: "Intake & Interaction Speed",
        featureSub: "Turnaround time from question to answer",
        chatbot: {
          tag: "Typing Friction",
          desc: "Slow on-screen virtual keyboard input causing queue bottlenecks",
        },
        humanStaff: {
          tag: "Variable Intake",
          desc: "Prone to peak-hour line buildup and inconsistent wait times",
        },
        digitalHuman: {
          tag: "Sub-200ms Spoken Audio",
          desc: "Natural conversational speech recognition & instant vocal reply",
        },
      },
      {
        feature: "Multilingual Fluency",
        featureSub: "Global tourist & multi-ethnic visitor support",
        chatbot: {
          tag: "Text Translation",
          desc: "Machine-translated text with phrasing errors and no vocal nuance",
        },
        humanStaff: {
          tag: "Staff-Dependent",
          desc: "Limited to individual employee languages (usually 1–2)",
        },
        digitalHuman: {
          tag: "180+ Global & 7 Indian Regional",
          desc: "Native lip-sync and empathetic speech synthesis on the very first phrase",
        },
      },
      {
        feature: "Data Privacy & Architecture",
        featureSub: "Compliance in banks, hospitals & government",
        chatbot: {
          tag: "Third-Party Cloud APIs",
          desc: "Voice and query text transmitted over public WAN with data privacy risks",
        },
        humanStaff: {
          tag: "Manual Procedures",
          desc: "Paper or terminal logging susceptible to physical loss or oversight",
        },
        digitalHuman: {
          tag: "100% Offline Air-Gapped",
          desc: "On-premise GPU workstation with zero outbound cloud audio transmission",
        },
      },
      {
        feature: "Catalog & Knowledge Grounding",
        featureSub: "Accuracy on internal documents & inventory",
        chatbot: {
          tag: "Hallucination Risk",
          desc: "Ungrounded LLM chat or brittle hardcoded decision trees",
        },
        humanStaff: {
          tag: "Variable Memory",
          desc: "Knowledge varies across new hires; requires constant manual updates",
        },
        digitalHuman: {
          tag: "Local Cross-Encoder RAG",
          desc: "Strict source citation from local CSVs, PDFs, and facility manuals",
        },
      },
    ],
  },
  zh: {
    badge: "方案对比与选型",
    title: "具身实体数字人 与 传统替代方案对比。",
    pills: [
      { label: "超逼真实体物理呈现" },
      { label: "180+种语言自然对答" },
      { label: "端侧本地隐私驻留" },
    ],
    mobileBreakdown: "架构与能力对比",
    swipeTable: "滑动查看表格 →",
    headers: [
      "评估维度",
      "传统文本聊天机器人",
      "人工服务前台",
      "HS Global AI 具身数字人",
    ],
    rows: [
      {
        feature: "访客吸引力与现场互动感",
        featureSub: "物理场馆中的视觉吸引力与驻留时长",
        chatbot: {
          tag: "小屏悬浮弹窗",
          desc: "易被忽略的输入框，用户停留时间极短且缺乏互动意愿",
        },
        humanStaff: {
          tag: "固定接待工位",
          desc: "在岗时沟通良好，但在就餐、轮班或休息期间完全空岗",
        },
        digitalHuman: {
          tag: "等身实体全息迎宾",
          desc: "3D全息仓或4K空间裸眼3D屏幕，瞬间锁定全场访客注意力",
        },
      },
      {
        feature: "服务时段与覆盖能力",
        featureSub: "运营服务可用度与人力成本支出",
        chatbot: {
          tag: "24/7 (仅文字)",
          desc: "线上全天可用，但无法在实体物理网点迎宾与承接客流",
        },
        humanStaff: {
          tag: "严格受班次限制",
          desc: "需多班轮替加班费、招聘成本以及持续的人员培训投入",
        },
        digitalHuman: {
          tag: "24/7 全天候现场值守",
          desc: "无疲劳作业，日夜如一提供高水准企业级标准化接待",
        },
      },
      {
        feature: "接待问答响应速度",
        featureSub: "从提出问题到给出精准答复的耗时",
        chatbot: {
          tag: "屏幕打字瓶颈",
          desc: "大屏虚拟键盘输入缓慢且繁琐，极易造成现场排队拥堵",
        },
        humanStaff: {
          tag: "接待速率波动大",
          desc: "高峰期极易出现排长队，接待等待时间不可预测",
        },
        digitalHuman: {
          tag: "小于200ms 极速语音对答",
          desc: "自然语音对话交互，毫秒级快速作答，沟通如面对面般顺畅",
        },
      },
      {
        feature: "多语言无障碍沟通能力",
        featureSub: "服务国际游客与多民族跨语种访客",
        chatbot: {
          tag: "生硬文本机器翻译",
          desc: "缺乏口语语气与情感起伏，专业术语易出现翻译偏差",
        },
        humanStaff: {
          tag: "高度依赖接待员个人能力",
          desc: "通常仅掌握1至2种常用语言，遇小语种难以沟通",
        },
        digitalHuman: {
          tag: "180+ 全球语言及7种印度方言",
          desc: "首句即刻自适应识别，端侧实时驱动自然唇形同步与生动发音",
        },
      },
      {
        feature: "数据隐私与系统架构安全",
        featureSub: "银行、医院、政务与保密机构合规要求",
        chatbot: {
          tag: "第三方公共云端接口",
          desc: "访客语音与提问文本传输至公网云端，存在数据泄露隐患",
        },
        humanStaff: {
          tag: "纸质或前台电脑手工登记",
          desc: "访客信息易丢失、被窥视或因人为疏漏造成合规风险",
        },
        digitalHuman: {
          tag: "100% 物理隔离离线部署",
          desc: "端侧GPU本地闭环运算，零外部公网传输，确保企业核心数据主权",
        },
      },
      {
        feature: "产品目录与文档知识库准确度",
        featureSub: "内部业务手册与库存SKU应答严谨性",
        chatbot: {
          tag: "大模型幻觉风险",
          desc: "无约束大模型易捏造事实，或传统树状指令库极其僵化",
        },
        humanStaff: {
          tag: "员工记忆与业务熟练度差异",
          desc: "新人业务掌握度不均，产品更新换代需反复重新培训",
        },
        digitalHuman: {
          tag: "本地 Cross-Encoder 向量检索 RAG",
          desc: "严格依托企业上传的本地CSV、PDF与业务手册溯源作答，无虚构",
        },
      },
    ],
  },
  ru: {
    badge: "Сравнение решений",
    title: "Цифровые аватары против традиционных решений.",
    pills: [
      { label: "Физическое присутствие в пространстве" },
      { label: "180+ языков общения" },
      { label: "Локальная приватность данных" },
    ],
    mobileBreakdown: "Архитектурный анализ",
    swipeTable: "Листайте таблицу →",
    headers: [
      "Критерий оценки",
      "Обычные чат-боты",
      "Персонал на ресепшн",
      "HS Global AI цифровой человек",
    ],
    rows: [
      {
        feature: "Привлечение посетителей и вовлечение",
        featureSub: "Визуальный фокус в реальных помещениях",
        chatbot: {
          tag: "Виджет на маленьком экране",
          desc: "Незаметное текстовое окно с минимальным удержанием внимания",
        },
        humanStaff: {
          tag: "Сотрудник за стойкой",
          desc: "Хорошо при личном присутствии, но отсутствует во время перерывов",
        },
        digitalHuman: {
          tag: "Объемный хост в натуральный рост",
          desc: "3D голографический куб или 4K пространственный экран, привлекающий всех",
        },
      },
      {
        feature: "Режим работы и доступность",
        featureSub: "Непрерывность сервиса и фонд оплаты труда",
        chatbot: {
          tag: "24/7 (только текст)",
          desc: "Работает онлайн, но не способен встречать физический поток гостей",
        },
        humanStaff: {
          tag: "Ограничен сменами",
          desc: "Требует сверхурочных, постоянного найма и регулярного обучения",
        },
        digitalHuman: {
          tag: "Круглосуточное присутствие 24/7",
          desc: "Без усталости и человеческого фактора, неизменный стандарт сервиса день и ночь",
        },
      },
      {
        feature: "Скорость обслуживания и ответа",
        featureSub: "Время от вопроса посетителя до точного ответа",
        chatbot: {
          tag: "Сложность набора текста",
          desc: "Медленный ввод на экранной клавиатуре создает задержки и очереди",
        },
        humanStaff: {
          tag: "Неравномерная скорость",
          desc: "В часы пик скапливаются очереди, время ожидания непредсказуемо",
        },
        digitalHuman: {
          tag: "Ответ голосом < 200 мс",
          desc: "Естественное распознавание речи и мгновенный голосовой ответ без пауз",
        },
      },
      {
        feature: "Многоязычная поддержка",
        featureSub: "Обслуживание иностранных туристов и гостей",
        chatbot: {
          tag: "Машинный перевод текста",
          desc: "Ошибки перевода без интонаций и речевых нюансов",
        },
        humanStaff: {
          tag: "Зависит от квалификации",
          desc: "Ограничено языковыми навыками конкретного сотрудника (обычно 1–2)",
        },
        digitalHuman: {
          tag: "180+ мировых и 7 региональных языков",
          desc: "Синхронизация губ в реальном времени и живая речь с первой фразы",
        },
      },
      {
        feature: "Конфиденциальность и архитектура",
        featureSub: "Требования безопасности в банках, клиниках и госструктурах",
        chatbot: {
          tag: "Сторонние облачные API",
          desc: "Голос и запросы передаются через внешний интернет с рисками утечки",
        },
        humanStaff: {
          tag: "Бумажные журналы и ПК",
          desc: "Данные уязвимы к утере или ошибкам ручного ввода",
        },
        digitalHuman: {
          tag: "100% изолированный оффлайн-контур",
          desc: "Локальная рабочая станция GPU без передачи аудио в облачные сети",
        },
      },
      {
        feature: "Точность каталога и базы знаний",
        featureSub: "Достоверность данных по внутренним документам",
        chatbot: {
          tag: "Риск галлюцинаций ИИ",
          desc: "Генерация ложных фактов или жесткие примитивные сценарии",
        },
        humanStaff: {
          tag: "Человеческий фактор памяти",
          desc: "Разный уровень знаний у новичков, требует постоянного переобучения",
        },
        digitalHuman: {
          tag: "Локальный Cross-Encoder RAG",
          desc: "Строгие ссылки на загруженные локальные CSV, PDF и внутренние регламенты",
        },
      },
    ],
  },
  es: {
    badge: "Comparativa y análisis",
    title: "Humanos digitales integrados frente a alternativas tradicionales.",
    pills: [
      { label: "Presencia física realista" },
      { label: "180+ idiomas hablados" },
      { label: "Privacidad en el dispositivo" },
    ],
    mobileBreakdown: "Desglose arquitectónico",
    swipeTable: "Deslizar tabla →",
    headers: [
      "Dimensión de evaluación",
      "Chatbots convencionales",
      "Personal de recepción",
      "Humano digital HS Global AI",
    ],
    rows: [
      {
        feature: "Atracción y presencia del visitante",
        featureSub: "Impacto visual directo en instalaciones físicas",
        chatbot: {
          tag: "Widget en pantalla pequeña",
          desc: "Cuadro de texto discreto con baja retención del usuario",
        },
        humanStaff: {
          tag: "Personal en puesto fijo",
          desc: "Eficaz en el escritorio, ausente durante descansos y cambios de turno",
        },
        digitalHuman: {
          tag: "Anfitrión corpóreo a tamaño real",
          desc: "Caja holográfica 3D o pantalla espacial 4K que capta la atención inmediata",
        },
      },
      {
        feature: "Horario continuo y cobertura",
        featureSub: "Disponibilidad operativa y costes laborales",
        chatbot: {
          tag: "24/7 (solo texto)",
          desc: "Disponible en la web, pero no interactúa con visitantes en el local",
        },
        humanStaff: {
          tag: "Limitado por turnos",
          desc: "Requiere horas extras, contratación continua y formación constante",
        },
        digitalHuman: {
          tag: "Cobertura ininterrumpida 24/7",
          desc: "Cero fatiga laboral, hospitalidad empresarial constante día y noche",
        },
      },
      {
        feature: "Velocidad de interacción y respuesta",
        featureSub: "Tiempo transcurrido desde la pregunta hasta la respuesta",
        chatbot: {
          tag: "Fricción al escribir en pantalla",
          desc: "Entrada lenta por teclado virtual que genera atascos y colas",
        },
        humanStaff: {
          tag: "Velocidad variable",
          desc: "Propenso a colas en horas punta y tiempos de espera impredecibles",
        },
        digitalHuman: {
          tag: "Respuesta hablada sub-200ms",
          desc: "Reconocimiento de voz natural y contestación vocal instantánea",
        },
      },
      {
        feature: "Dominio multilingüe",
        featureSub: "Atención a turistas internacionales y visitantes diversos",
        chatbot: {
          tag: "Traducción de texto automática",
          desc: "Texto traducido de forma artificial, sin entonación ni matices",
        },
        humanStaff: {
          tag: "Depende del empleado",
          desc: "Limitado a los idiomas del personal de turno (generalmente 1 o 2)",
        },
        digitalHuman: {
          tag: "180+ globales y 7 regionales",
          desc: "Sincronización labial nativa y síntesis de voz empática desde la primera frase",
        },
      },
      {
        feature: "Privacidad de datos y arquitectura",
        featureSub: "Cumplimiento normativo en banca, hospitales y administraciones",
        chatbot: {
          tag: "APIs en la nube de terceros",
          desc: "Voz y consultas transmitidas por la red pública con riesgos de privacidad",
        },
        humanStaff: {
          tag: "Registro manual o papel",
          desc: "Registros en terminal o papel propensos a pérdidas u omisiones",
        },
        digitalHuman: {
          tag: "100% offline y aislado de la red",
          desc: "Estación GPU local sin emisión de datos de audio hacia la nube",
        },
      },
      {
        feature: "Rigor del catálogo y base de datos",
        featureSub: "Precisión sobre manuales internos y stock disponible",
        chatbot: {
          tag: "Riesgo de alucinaciones",
          desc: "Modelos generativos no anclados o árboles de decisión excesivamente rígidos",
        },
        humanStaff: {
          tag: "Memoria humana variable",
          desc: "Conocimientos dispares entre empleados; exige constantes reciclajes",
        },
        digitalHuman: {
          tag: "RAG local con Cross-Encoder",
          desc: "Cita rigurosa de fuentes locales en CSV, PDF y manuales de instalaciones",
        },
      },
    ],
  },
  fr: {
    badge: "Comparatif des solutions",
    title: "Humains digitaux incarnés face aux alternatives classiques.",
    pills: [
      { label: "Présence physique réaliste" },
      { label: "Plus de 180 langues parlées" },
      { label: "Confidentialité sur appareil" },
    ],
    mobileBreakdown: "Analyse architecturale",
    swipeTable: "Faire défiler le tableau →",
    headers: [
      "Critère d'évaluation",
      "Chatbots classiques",
      "Accueil physique humain",
      "Humain digital HS Global AI",
    ],
    rows: [
      {
        feature: "Impact visuel et engagement visiteur",
        featureSub: "Capacité d'attraction dans les espaces physiques",
        chatbot: {
          tag: "Widget sur petit écran",
          desc: "Fenêtre de chat discrète suscitant peu d'attention",
        },
        humanStaff: {
          tag: "Personnel au comptoir",
          desc: "Efficace lors de la présence au poste, absent durant les pauses",
        },
        digitalHuman: {
          tag: "Hôte incarné grandeur nature",
          desc: "Boîte holographique 3D ou écran spatial 4K captivant immédiatement le public",
        },
      },
      {
        feature: "Disponibilité et plage horaire",
        featureSub: "Continuité de service et coûts de personnel",
        chatbot: {
          tag: "24/7 (texte uniquement)",
          desc: "Disponible en ligne, mais incapable d'accueillir les flux en présentiel",
        },
        humanStaff: {
          tag: "Contraint par les plannings",
          desc: "Implique heures supplémentaires, recrutements fréquents et formation continue",
        },
        digitalHuman: {
          tag: "Accueil ininterrompu 24/7",
          desc: "Aucune fatigue, accueil de standing professionnel constant jour et nuit",
        },
      },
      {
        feature: "Rapidité de prise en charge",
        featureSub: "Délai entre la question du visiteur et la réponse apportée",
        chatbot: {
          tag: "Contrainte de saisie clavier",
          desc: "Clavier tactile lent provoquant des files d'attente",
        },
        humanStaff: {
          tag: "Cadence variable",
          desc: "Congestion aux heures de pointe et temps d'attente imprévisibles",
        },
        digitalHuman: {
          tag: "Réponse vocale en moins de 200ms",
          desc: "Reconnaissance vocale fluide et réponse parlée instantanée",
        },
      },
      {
        feature: "Aisance multilingue",
        featureSub: "Accueil de visiteurs internationaux et polyglottes",
        chatbot: {
          tag: "Traduction textuelle brute",
          desc: "Textes traduits automatiquement sans nuance vocale ni expressivité",
        },
        humanStaff: {
          tag: "Selon les compétences de l'agent",
          desc: "Limité aux langues maîtrisées par le personnel présent (généralement 1 à 2)",
        },
        digitalHuman: {
          tag: "180+ langues et 7 dialectes indiens",
          desc: "Synchronisation labiale précise et synthèse vocale naturelle dès la première phrase",
        },
      },
      {
        feature: "Protection des données et architecture",
        featureSub: "Conformité pour les banques, la santé et les sites sensibles",
        chatbot: {
          tag: "APIs cloud tierces",
          desc: "Voix et requêtes envoyées sur le réseau public avec risques de fuite",
        },
        humanStaff: {
          tag: "Registres papier ou poste dédié",
          desc: "Informations sujettes aux erreurs manuelles et aux oublis",
        },
        digitalHuman: {
          tag: "100% hors ligne et isolé du réseau",
          desc: "Station GPU locale sans aucune transmission de données vocales vers le cloud",
        },
      },
      {
        feature: "Exactitude documentaire et catalogue",
        featureSub: "Fiabilité sur les documents internes et les stocks",
        chatbot: {
          tag: "Risque d'hallucination",
          desc: "Modèles génératifs non verrouillés ou arborescences rigides",
        },
        humanStaff: {
          tag: "Mémoire humaine variable",
          desc: "Niveau de connaissance hétérogène, mises à jour manuelles fastidieuses",
        },
        digitalHuman: {
          tag: "RAG local avec Cross-Encoder",
          desc: "Restitution fidèle basée strictement sur vos fichiers CSV, PDF et procédures",
        },
      },
    ],
  },
};

const PILL_ICONS = [Sparkles, Globe, Lock];

export default function ChatbotVsAvatar() {
  const pathname = usePathname();
  const currentLocale = getLocaleFromPathname(pathname);
  const loc = LOCALIZED_COMPARISON[currentLocale] || LOCALIZED_COMPARISON.en;

  return (
    <section
      id="roi-comparison"
      className="relative overflow-hidden py-16 sm:py-24 bg-white border-b border-[var(--lp-line)] scroll-mt-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* SECTION HEADER + CONCISE SUMMARY PILLS */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--lp-card)] border border-[var(--lp-line)] shadow-xs mb-3.5">
              <span className="w-2 h-2 rounded-full bg-[var(--lp-accent)]" />
              <span className="text-[12.5px] sm:text-[13px] font-semibold tracking-wider text-[var(--lp-muted)] uppercase">
                {loc.badge}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[var(--lp-ink)] leading-[1.12]">
              {loc.title}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {loc.pills.map(({ label }, idx) => {
              const Icon = PILL_ICONS[idx % PILL_ICONS.length];
              return (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--lp-tile)] border border-[var(--lp-line)] px-3.5 py-1.5 text-[13.5px] sm:text-[14px] font-semibold text-[var(--lp-ink)]"
                >
                  <Icon className="h-3.5 w-3.5 text-[var(--lp-accent)]" />
                  <span>{label}</span>
                </span>
              );
            })}
          </div>
        </div>

        {/* COMPACT COMPARISON MATRIX WITH CLEAR STATUS BADGES */}
        <div className="flex items-center justify-between px-1 mb-2.5 lg:hidden text-[13.5px] text-[var(--lp-muted)]">
          <span className="font-medium text-[var(--lp-ink-2)]">{loc.mobileBreakdown}</span>
          <span className="font-semibold text-[var(--lp-accent)]">{loc.swipeTable}</span>
        </div>

        <div className="rounded-[24px] sm:rounded-[28px] bg-[var(--lp-tile)] p-2 sm:p-3 border border-[var(--lp-line)] shadow-[var(--lp-shadow-card)]">
          <div className="overflow-hidden rounded-[18px] sm:rounded-[22px] border border-[var(--lp-line)] bg-[var(--lp-card)]">
            <div className="overflow-x-auto scrollbar-none">
              <table className="min-w-[820px] w-full border-collapse text-left text-[14px] sm:text-[15px]">
                <thead>
                  <tr className="border-b border-[var(--lp-line)] bg-[var(--lp-tile)]">
                    <th className="p-4 sm:p-5 font-semibold text-[var(--lp-ink)] w-[25%]">
                      {loc.headers[0]}
                    </th>
                    <th className="p-4 sm:p-5 font-medium text-[var(--lp-muted)] w-[24%]">
                      {loc.headers[1]}
                    </th>
                    <th className="p-4 sm:p-5 font-medium text-[var(--lp-muted)] w-[23%]">
                      {loc.headers[2]}
                    </th>
                    <th className="p-4 sm:p-5 font-semibold text-[var(--lp-accent-ink)] bg-[rgba(255,90,31,0.06)] w-[28%] border-l border-[rgba(255,90,31,0.15)]">
                      <div className="flex items-center gap-1.5">
                        <Sparkles className="h-4 w-4 text-[var(--lp-accent)]" />
                        <span>{loc.headers[3]}</span>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--lp-line)] bg-white">
                  {loc.rows.map((row) => (
                    <tr key={row.feature} className="hover:bg-[var(--lp-tile)]/40 transition-colors">
                      {/* DIMENSION */}
                      <td className="p-4 sm:p-5 align-top">
                        <div className="text-[15px] font-bold text-[var(--lp-ink)] leading-[1.45]">{row.feature}</div>
                        <div className="text-[14px] sm:text-[14.5px] text-[var(--lp-muted)] leading-[1.52] mt-1.5">{row.featureSub}</div>
                      </td>

                      {/* CHATBOT */}
                      <td className="p-4 sm:p-5 align-top">
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-amber-50 border border-amber-200/60 px-2.5 py-1 text-[13.5px] sm:text-[14px] font-semibold text-amber-800 mb-2.5 leading-[1.35]">
                          <AlertTriangle className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                          <span>{row.chatbot.tag}</span>
                        </span>
                        <p className="text-[14px] sm:text-[15px] text-[var(--lp-ink-2)] leading-[1.52]">{row.chatbot.desc}</p>
                      </td>

                      {/* MANUAL STAFF */}
                      <td className="p-4 sm:p-5 align-top">
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-gray-100 border border-gray-200 px-2.5 py-1 text-[13.5px] sm:text-[14px] font-semibold text-gray-700 mb-2.5 leading-[1.35]">
                          <Clock className="h-3.5 w-3.5 text-gray-500 shrink-0" />
                          <span>{row.humanStaff.tag}</span>
                        </span>
                        <p className="text-[14px] sm:text-[15px] text-[var(--lp-ink-2)] leading-[1.52]">{row.humanStaff.desc}</p>
                      </td>

                      {/* HS GLOBAL AI */}
                      <td className="p-4 sm:p-5 align-top bg-[rgba(255,90,31,0.04)] border-l border-[rgba(255,90,31,0.12)]">
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-[13.5px] sm:text-[14px] font-bold text-emerald-800 mb-2.5 shadow-2xs leading-[1.35]">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                          <span>{row.digitalHuman.tag}</span>
                        </span>
                        <p className="text-[14.5px] sm:text-[15px] font-medium text-[var(--lp-ink)] leading-[1.55]">{row.digitalHuman.desc}</p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
