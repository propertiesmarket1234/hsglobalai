"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Landmark,
  ShoppingBag,
  Building2,
  HeartPulse,
  Castle,
  GraduationCap,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { getDictionary } from "@/i18n/getDictionary";
import { Locale, getLocalizedPath, getLocaleFromPathname } from "@/i18n/config";

const industries = [
  {
    number: "01",
    slug: "banking",
    title: "Banking & Financial Services",
    subtitle: "Branch AI Bankers & Concierge",
    description:
      "Transform branch experiences with 3D hologram AI bankers for customer onboarding, loan explanations, queue handling, account inquiries, and multilingual financial advisory – delivering secure, zero-wait banking journeys.",
    useCase: "Holographic Branch Banker & Queue Assistant",
    features: [
      "AI Customer Onboarding",
      "Multilingual Financial Advisory",
      "Account & Loan Explanations",
      "Interactive Queue Handling",
    ],
    icon: Landmark,
    accentColor: "text-[var(--lp-accent)]",
    imageSrc: "/images/industries/banking_display_v3.jpg",
    imageAlt: "Banking & Financial Services Spatial Display AI Assistant",
  },
  {
    number: "02",
    slug: "retail",
    title: "Retail & Advertising",
    subtitle: "Holographic Brand Ambassadors & Smart Displays",
    description:
      "Engage shoppers with lifelike AI digital human brand ambassadors, real-time interactive product catalogs, tailored pairing recommendations, and multilingual store assistance across luxury boutiques and retail showrooms.",
    useCase: "3D Store Concierge & Interactive Product Catalog",
    features: [
      "Virtual Brand Ambassadors",
      "Interactive Product Catalogs",
      "Multilingual Customer Assistance",
      "Smart Promotional Displays",
    ],
    icon: ShoppingBag,
    accentColor: "text-[var(--lp-accent)]",
    imageSrc: "/images/industries/retail_display_v3.jpg",
    imageAlt: "Retail & Advertising Spatial Display Digital Human",
  },
  {
    number: "03",
    slug: "corporate",
    title: "Corporate Services & HR",
    subtitle: "Digital Receptionists & Secure Triage",
    description:
      "Enhance front-desk operations with digital receptionists, visitor management holograms, employee onboarding guides, and air-gapped on-premise AI assistants for high-security facilities.",
    useCase: "Holographic Front-Desk Receptionist",
    features: [
      "Digital Reception",
      "Visitor Check-In & Badge Issue",
      "Employee HR Support",
      "100% Air-Gapped Security",
    ],
    icon: Building2,
    accentColor: "text-[var(--lp-ink)]",
    imageSrc: "/images/industries/corporate_display_v3.jpg",
    imageAlt: "Corporate Services & HR Spatial Display Receptionist",
  },
  {
    number: "04",
    slug: "healthcare",
    title: "Healthcare & Hospital Navigation",
    subtitle: "Patient Intake & Navigation AI",
    description:
      "Deploy hologram healthcare assistants for patient navigation, appointment scheduling, administrative intake assistance, and clinic guidance with a compassionate, human-like interface.",
    useCase: "Hospital Navigation & Patient Intake AI",
    features: [
      "Patient Guidance & Intake",
      "Hospital Complex Navigation",
      "Appointment Booking",
      "Multilingual Care Support",
    ],
    icon: HeartPulse,
    accentColor: "text-[#16a34a]",
    imageSrc: "/images/industries/healthcare_display_v3.jpg",
    imageAlt: "Healthcare & Hospital Navigation Spatial Display Assistant",
  },
  {
    number: "05",
    slug: "tourism",
    title: "Tourism & Exhibitions",
    subtitle: "Hologram Tour Guides & Keynote Hosts",
    description:
      "Deliver unforgettable visitor experiences using 3D hologram tour guides, multilingual information kiosks, exhibition storytelling avatars, and interactive museum docents powered by digital humans.",
    useCase: "Multilingual Holographic Museum Docent",
    features: [
      "Holographic Tour Guides",
      "Multilingual Exhibition Kiosks",
      "Interactive Storytelling",
      "Wayfinding & Sightseeing",
    ],
    icon: Castle,
    accentColor: "text-[var(--lp-accent)]",
    imageSrc: "/images/industries/tourism_display_v3.jpg",
    imageAlt: "Tourism & Exhibitions Spatial Display Holographic Guide",
  },
  {
    number: "06",
    slug: "education",
    title: "Education & Training",
    subtitle: "3D Hologram Tutors & Instructors",
    description:
      "Deliver immersive learning experiences using AI Digital Human tutors, campus guides, virtual science lab assistants, and 3D hologram instructors for schools, universities, and corporate academies.",
    useCase: "Interactive 3D AI Tutor & Campus Docent",
    features: [
      "3D AI Tutors & Lecturers",
      "Interactive Learning Labs",
      "Campus Orientation",
      "Multilingual Education",
    ],
    icon: GraduationCap,
    accentColor: "text-[var(--lp-ink)]",
    imageSrc: "/images/industries/education_display_v3.jpg",
    imageAlt: "Education & Training Spatial Display AI Campus Assistant",
  },
];

const LOCALIZED_SHOWCASE: Record<Locale, {
  deployment: string;
  explorePrefix: string;
  exploreSuffix: string;
  items: Record<string, {
    title: string;
    subtitle: string;
    description: string;
    useCase: string;
    features: string[];
  }>;
}> = {
  en: {
    deployment: "Deployment:",
    explorePrefix: "Explore ",
    exploreSuffix: " Architecture",
    items: {
      banking: {
        title: "Banking & Financial Services",
        subtitle: "Branch AI Bankers & Concierge",
        description: "Transform branch experiences with 3D hologram AI bankers for customer onboarding, loan explanations, queue handling, account inquiries, and multilingual financial advisory – delivering secure, zero-wait banking journeys.",
        useCase: "Holographic Branch Banker & Queue Assistant",
        features: ["AI Customer Onboarding", "Multilingual Financial Advisory", "Account & Loan Explanations", "Interactive Queue Handling"],
      },
      retail: {
        title: "Retail & Advertising",
        subtitle: "Holographic Brand Ambassadors & Smart Displays",
        description: "Engage shoppers with lifelike AI digital human brand ambassadors, real-time interactive product catalogs, tailored pairing recommendations, and multilingual store assistance across luxury boutiques and retail showrooms.",
        useCase: "3D Store Concierge & Interactive Product Catalog",
        features: ["Virtual Brand Ambassadors", "Interactive Product Catalogs", "Multilingual Customer Assistance", "Smart Promotional Displays"],
      },
      corporate: {
        title: "Corporate Services & HR",
        subtitle: "Digital Receptionists & Secure Triage",
        description: "Enhance front-desk operations with digital receptionists, visitor management holograms, employee onboarding guides, and air-gapped on-premise AI assistants for high-security facilities.",
        useCase: "Holographic Front-Desk Receptionist",
        features: ["Digital Reception", "Visitor Check-In & Badge Issue", "Employee HR Support", "100% Air-Gapped Security"],
      },
      healthcare: {
        title: "Healthcare & Hospital Navigation",
        subtitle: "Patient Intake & Navigation AI",
        description: "Deploy hologram healthcare assistants for patient navigation, appointment scheduling, administrative intake assistance, and clinic guidance with a compassionate, human-like interface.",
        useCase: "Hospital Navigation & Patient Intake AI",
        features: ["Patient Guidance & Intake", "Hospital Complex Navigation", "Appointment Booking", "Multilingual Care Support"],
      },
      tourism: {
        title: "Tourism & Exhibitions",
        subtitle: "Interactive Holographic Docents & Guides",
        description: "Preserve cultural narratives and captivate visitors with life-sized historical avatars, interactive artifact exhibits, and multilingual museum tours in 180+ global languages.",
        useCase: "Holographic Museum Docent & Tour Guide",
        features: ["Historical Persona Avatars", "Multilingual Cultural Narration", "Interactive Artifact Q&A", "86'' Life-Sized Enclosure"],
      },
      education: {
        title: "Education & Training",
        subtitle: "Volumetric AI Tutors & Campus Navigation",
        description: "Bring interactive learning to life with volumetric digital human tutors, campus navigation assistants, and immersive scenario simulations for universities and enterprise academies.",
        useCase: "Interactive Holographic Tutor & Campus Guide",
        features: ["Volumetric AI Tutors", "Immersive Scenario Training", "Campus Wayfinding & Navigation", "24/7 Academic Q&A"],
      },
    },
  },
  zh: {
    deployment: "部署形式：",
    explorePrefix: "探索 ",
    exploreSuffix: " 架构方案",
    items: {
      banking: {
        title: "金融与银行服务",
        subtitle: "网点 AI 银行家与迎宾",
        description: "通过 3D 全息 AI 银行家变革网点客户体验，提供智能开户协助、贷款方案解读、排队分流、账户查询与多语言财务咨询，实现零等待安全金融服务。",
        useCase: "全息网点大堂经理与分流助手",
        features: ["AI 智能开户与业务咨询", "多语言专业财务顾问", "账户与贷款条款详尽解读", "交互式大堂排队与分流"],
      },
      retail: {
        title: "零售与广告展厅",
        subtitle: "全息品牌大使与智能显示",
        description: "借助逼真 AI 数字人品牌大使、实时交互式产品图录、智能搭配建议及多语言导购服务，在奢侈品精品店与零售展厅中全面激活进店顾客购买欲。",
        useCase: "3D 门店数字导购与智能商品图录",
        features: ["虚拟品牌专属大使", "交互式数字商品图录", "180+ 语言进店多语种导购", "智能互动促销显示终端"],
      },
      corporate: {
        title: "企业服务与人力资源",
        subtitle: "数字前台接待与安全分流",
        description: "通过数字化前台、访客迎宾全息舱、新员工入职培训导览，以及面向高安全级设施的 100% 物理隔离本地 AI 助手，全面提升企业行政管理与大堂运转效率。",
        useCase: "全息前台行政接待与访客分流",
        features: ["数字人行政前台接待", "访客自主签到与访客证派发", "员工 HR 政策与制度解答", "100% 物理隔离高安全保障"],
      },
      healthcare: {
        title: "医疗健康与就医导诊",
        subtitle: "智能分诊与全院院内导航",
        description: "在医院大厅和门诊部部署全息医疗助手，提供院内科室智能导航、预约挂号指导、行政入院宣教以及具有亲和力的人性化就医答疑指引。",
        useCase: "全院智能导诊导航与入院指引 AI",
        features: ["患者分诊与就医宣教指引", "大型院区与科室精准导航", "自助预约与挂号流程指导", "多语种关怀与无障碍沟通"],
      },
      tourism: {
        title: "文旅博览与展览展示",
        subtitle: "全息历史讲解员与互动展柜",
        description: "通过 1:1 等身比例全息历史名人与导览员，打造引人入胜的文化叙事，支持 180+ 种全球语言实时语音问答，让文物与历史故事在展柜中生动重现。",
        useCase: "互动式博物馆全息数字讲解员",
        features: ["多语言文博历史故事讲解", "文物与艺术品互动式语音问答", "180+ 种全球语言即时识别交流", "86 英寸 1:1 等身全息沉浸展柜"],
      },
      education: {
        title: "教育科研与技能培训",
        subtitle: "AI 互动助教与沉浸实训",
        description: "在高校校园、职业实训基地与企业培训中心引入 3D 空间交互教师，提供标准化专业课程讲授、即时答疑反馈与沉浸式实训演练。",
        useCase: "3D 空间全息教学导师与实训助手",
        features: ["全天候一对一互动辅助教学", "专业操作流程与技能沉浸培训", "个性化学习进度与即时答疑", "标准化教案与知识库本地检索"],
      },
    },
  },
  ru: {
    deployment: "Развертывание:",
    explorePrefix: "Изучить архитектуру для ",
    exploreSuffix: "",
    items: {
      banking: {
        title: "Банки и Финансовые Услуги",
        subtitle: "Голографический ИИ-Банкир и Консьерж",
        description: "Трансформируйте клиентский опыт в отделениях с помощью 3D-голограмм ИИ-банкиров: онбординг, объяснение кредитов, управление очередью и безопасные финансовые консультации без ожидания.",
        useCase: "Голографический банкир отделения и ассистент очереди",
        features: ["Онбординг клиентов с ИИ", "Многоязычные финансовые советы", "Пояснения по кредитам и счетам", "Интерактивная навигация очереди"],
      },
      retail: {
        title: "Ритейл и Рекламные Шоурумы",
        subtitle: "Голографические Амбассадоры и Умные Экраны",
        description: "Привлекайте покупателей реалистичными цифровыми людьми, каталогами товаров в реальном времени, персональными рекомендациями и многоязычной поддержкой в бутиках и моллах.",
        useCase: "3D-консьерж бутика и интерактивный каталог",
        features: ["Виртуальные амбассадоры бренда", "Интерактивные каталоги товаров", "Многоязычная помощь покупателям", "Умные промо-витрины"],
      },
      corporate: {
        title: "Корпоративные Службы и HR",
        subtitle: "Цифровой Ресепшн и Безопасная Маршрутизация",
        description: "Оптимизируйте работу стойки регистрации с помощью цифровых секретарей, голограмм для посетителей, обучения сотрудников и автономных ИИ-помощников для закрытых объектов.",
        useCase: "Голографический секретарь и регистратор",
        features: ["Цифровой ресепшн 24/7", "Регистрация и выдача пропусков", "Поддержка HR для сотрудников", "100% локальная безопасность"],
      },
      healthcare: {
        title: "Здравоохранение и Навигация Больниц",
        subtitle: "ИИ-Маршрутизация Пациентов и Запись",
        description: "Развертывайте голографических медицинских ассистентов для навигации пациентов по корпусам, записи на прием, первичного приема и маршрутизации с заботливым интерфейсом.",
        useCase: "Навигация в больнице и первичный прием ИИ",
        features: ["Маршрутизация и первичный прием", "Навигация по медицинскому комплексу", "Запись на прием к врачу", "Многоязычная забота о пациентах"],
      },
      tourism: {
        title: "Туризм, Культура и Музеи",
        subtitle: "Интерактивные Голографические Экскурсоводы",
        description: "Сохраняйте культурное наследие и впечатляйте посетителей историческими аватарами в натуральную величину, интерактивными экспонатами и турами на 180+ языках.",
        useCase: "Голографический экскурсовод музея",
        features: ["Исторические персонажи-аватары", "Многоязычные экскурсии по культуре", "Интерактивные ответы на вопросы", "Полноростовые 86'' голографические витрины"],
      },
      education: {
        title: "Образование и Корпоративное Обучение",
        subtitle: "Объемные ИИ-Тьюторы и Кампусные Гиды",
        description: "Внедряйте интерактивное обучение с объемными цифровыми преподавателями, навигацией по кампусу и сценариями симуляций для университетов и академий.",
        useCase: "Интерактивный голографический репетитор",
        features: ["Объемные ИИ-преподаватели", "Иммерсивные сценарии тренировок", "Навигация по кампусу и корпусам", "Академическая поддержка 24/7"],
      },
    },
  },
  es: {
    deployment: "Despliegue:",
    explorePrefix: "Explorar arquitectura de ",
    exploreSuffix: "",
    items: {
      banking: {
        title: "Banca y Servicios Financieros",
        subtitle: "Banquero Holográfico y Conserje IA",
        description: "Transforme la experiencia en sucursales con banqueros holográficos 3D para incorporación de clientes, explicación de préstamos, gestión de turnos y asesoría sin esperas.",
        useCase: "Banquero holográfico y asistente de turnos",
        features: ["Incorporación con IA", "Asesoría financiera multilingüe", "Explicación de créditos y cuentas", "Gestión interactiva de colas"],
      },
      retail: {
        title: "Comercio Minorista y Publicidad",
        subtitle: "Embajadores de Marca Holográficos",
        description: "Cautive a los compradores con embajadores de marca digitales, catálogos interactivos en tiempo real, recomendaciones a medida y asistencia multilingüe en tiendas de lujo.",
        useCase: "Conserje 3D de tienda y catálogo interactivo",
        features: ["Embajadores virtuales de marca", "Catálogos interactivos de productos", "Atención multilingüe en tienda", "Pantallas promocionales inteligentes"],
      },
      corporate: {
        title: "Servicios Corporativos y RR. HH.",
        subtitle: "Recepcionistas Digitales y Control de Acceso",
        description: "Optimice las operaciones de recepción con recepcionistas digitales, hologramas de gestión de visitantes, guías de inducción y asistentes de IA 100% locales.",
        useCase: "Recepcionista holográfico de vestíbulo",
        features: ["Recepción digital 24/7", "Registro de visitas y pases", "Soporte de RR. HH. a empleados", "Seguridad 100% aislada de la nube"],
      },
      healthcare: {
        title: "Salud y Navegación Hospitalaria",
        subtitle: "Triaje y Orientación de Pacientes con IA",
        description: "Despliegue asistentes holográficos de salud para guiar a los pacientes, agendar citas, facilitar la admisión administrativa y orientar con calidez humana.",
        useCase: "Navegación hospitalaria y triaje con IA",
        features: ["Orientación y admisión de pacientes", "Navegación en complejos hospitalarios", "Reserva de citas médicas", "Atención empática multilingüe"],
      },
      tourism: {
        title: "Turismo, Cultura y Exposiciones",
        subtitle: "Docentes y Guías Holográficos Interactivos",
        description: "Reviva la historia con avatares de tamaño real, exhibiciones interactivas y recorridos guiados en más de 180 idiomas para museos y centros culturales.",
        useCase: "Docente y guía holográfico de museo",
        features: ["Avatares de personajes históricos", "Narración cultural multilingüe", "Preguntas y respuestas sobre piezas", "Cabina holográfica de 86'' a escala 1:1"],
      },
      education: {
        title: "Educación y Formación Profesional",
        subtitle: "Tutores Volumétricos y Guías de Campus",
        description: "Lleve el aprendizaje a otra dimensión con tutores digitales volumétricos, asistencia de orientación en campus y simulaciones inmersivas para universidades y empresas.",
        useCase: "Tutor holográfico interactivo y guía",
        features: ["Tutores volumétricos con IA", "Entrenamiento en escenarios inmersivos", "Orientación y mapas de campus", "Resolución de dudas académicas 24/7"],
      },
    },
  },
  fr: {
    deployment: "Déploiement :",
    explorePrefix: "Découvrir l'architecture pour ",
    exploreSuffix: "",
    items: {
      banking: {
        title: "Banque et Services Financiers",
        subtitle: "Banquiers Holographiques et Conciergerie IA",
        description: "Révolutionnez l'expérience en agence avec des banquiers holographiques 3D pour l'accueil client, l'explication des prêts, la gestion des files d'attente et le conseil financier sans attente.",
        useCase: "Banquier holographique et gestionnaire de file",
        features: ["Accueil et intégration client par IA", "Conseil financier multilingue", "Explications de comptes et crédits", "Gestion interactive des files d'attente"],
      },
      retail: {
        title: "Commerce de Détail et Publicité",
        subtitle: "Ambassadeurs Holographiques et Vitrines IA",
        description: "Enchantez les clients avec des ambassadeurs virtuels ultra-réalistes, des catalogues interactifs en temps réel, des recommandations personnalisées et une assistance multilingue en boutique.",
        useCase: "Concierge de boutique 3D et catalogue intelligent",
        features: ["Ambassadeurs virtuels de marque", "Catalogues de produits interactifs", "Assistance client multilingue", "Écrans promotionnels interactifs"],
      },
      corporate: {
        title: "Services Généraux et RH",
        subtitle: "Réceptionnistes Virtuels et Triage Sécurisé",
        description: "Améliorez l'accueil en entreprise avec des réceptionnistes numériques, des hologrammes de gestion des visiteurs, des parcours d'intégration et des assistants IA 100% locaux.",
        useCase: "Réceptionniste holographique d'entreprise",
        features: ["Accueil numérique 24/7", "Enregistrement des visiteurs et badges", "Support RH pour collaborateurs", "Sécurité 100% hors-ligne étanche"],
      },
      healthcare: {
        title: "Santé et Orientation Hospitalière",
        subtitle: "Triage et Orientation des Patients par IA",
        description: "Déployez des assistants de santé holographiques pour guider les patients, planifier les rendez-vous, assister l'admission administrative avec une présence humaine et chaleureuse.",
        useCase: "Orientation hospitalière et triage par IA",
        features: ["Guidage et admission des patients", "Orientation dans les complexes médicaux", "Prise de rendez-vous médicaux", "Assistance empathique multilingue"],
      },
      tourism: {
        title: "Tourisme, Culture et Expositions",
        subtitle: "Guides et Médiateurs Holographiques",
        description: "Valorisez le patrimoine culturel avec des personnages historiques grandeur nature, des vitrines interactives et des visites immersives en plus de 180 langues pour musées et galeries.",
        useCase: "Médiateur et guide holographique de musée",
        features: ["Avatars de personnalités historiques", "Médiation culturelle multilingue", "Questions-réponses sur les œuvres", "Vitrine holographique 86'' à échelle 1:1"],
      },
      education: {
        title: "Éducation et Formation d'Entreprise",
        subtitle: "Tuteurs Volumétriques et Accueil Campus",
        description: "Offrez un apprentissage immersif avec des tuteurs numériques en 3D volumétrique, une assistance d'orientation sur le campus et des simulations pour universités et académies.",
        useCase: "Tuteur holographique interactif et guide",
        features: ["Tuteurs volumétriques avec IA", "Mises en situation immersives", "Guidage et orientation de campus", "Soutien pédagogique interactif 24/7"],
      },
    },
  },
};

export default function IndustriesShowcase() {
  const pathname = usePathname();
  const currentLocale: Locale = getLocaleFromPathname(pathname);
  const lPath = (path: string) => getLocalizedPath(path, currentLocale);
  const showcaseData = LOCALIZED_SHOWCASE[currentLocale] || LOCALIZED_SHOWCASE.en;

  return (
    <section className="relative overflow-hidden bg-[var(--lp-bg)] border-b border-[var(--lp-line)] px-4 py-20 sm:px-6 md:py-28 text-[var(--lp-ink)]">
      <div className="relative mx-auto max-w-[1200px] divide-y divide-[var(--lp-line)]">
        {industries.map((industry, idx) => {
          const Icon = industry.icon;
          const isAlternate = idx % 2 === 1;
          const locItem = showcaseData.items[industry.slug];
          const title = locItem?.title || industry.title;
          const subtitle = locItem?.subtitle || industry.subtitle;
          const description = locItem?.description || industry.description;
          const useCase = locItem?.useCase || industry.useCase;
          const features = locItem?.features || industry.features;

          return (
            <div key={industry.number} id={industry.slug} className="py-16 sm:py-20 first:pt-0 last:pb-0 overflow-hidden">
              <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                {/* HEADER & ICON COLUMN */}
                <motion.div
                  initial={{ opacity: 0, x: isAlternate ? 40 : -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className={`lg:col-span-6 ${isAlternate ? "lg:order-2" : "lg:order-1"}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold tracking-wider text-[var(--lp-accent)]">
                      {industry.number}
                    </span>
                    <span className="rounded-full border border-[var(--lp-line)] bg-[var(--lp-tile)] px-3 py-1 text-[11px] font-medium tracking-wide text-[var(--lp-muted)]">
                      {subtitle}
                    </span>
                  </div>

                  <div className="mt-5 flex items-center gap-4">
                    <motion.span
                      whileHover={{ scale: 1.1, rotate: 3 }}
                      transition={{ type: "spring", stiffness: 400, damping: 20 }}
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--lp-line)] bg-[var(--lp-card)] shadow-xs"
                    >
                      <Icon className={`w-6 h-6 ${industry.accentColor}`} strokeWidth={1.75} />
                    </motion.span>
                    <h2 className="text-2xl font-bold tracking-tight text-[var(--lp-ink)] sm:text-3xl lg:text-4xl">
                      {title}
                    </h2>
                  </div>

                  <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[var(--lp-line)] bg-[#0B1224] shadow-[var(--lp-shadow-card)]">
                    <Image
                      src={industry.imageSrc}
                      alt={title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 600px"
                      className="object-cover transition-transform duration-700 ease-out hover:scale-[1.02]"
                    />
                  </div>
                </motion.div>

                {/* RIGHT DESCRIPTION & FEATURES */}
                <motion.div
                  initial={{ opacity: 0, x: 60 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className={`lg:col-span-6 ${isAlternate ? "lg:order-1" : "lg:order-2"}`}
                >
                  <motion.div
                    whileHover={{ y: -3 }}
                    transition={{ type: "spring", stiffness: 350, damping: 25 }}
                    className="relative overflow-hidden rounded-[28px] border border-[var(--lp-line)] bg-[var(--lp-tile)] p-6 sm:p-8 shadow-[var(--lp-shadow-card)] transition-all duration-300 hover:border-[var(--lp-accent)]/30 hover:shadow-[0_12px_32px_-8px_rgba(255,90,31,0.08)]"
                  >
                    {/* Primary Use Case Badge */}
                    <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,90,31,0.2)] bg-[rgba(255,90,31,0.08)] px-3.5 py-1 text-xs font-semibold text-[var(--lp-accent-ink)]">
                      <span>{showcaseData.deployment}</span>
                      <span>{useCase}</span>
                    </div>

                    <p className="mt-4 text-base leading-7 text-[var(--lp-ink-2)]">
                      {description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {features.map((feature: string) => (
                        <span
                          key={feature}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--lp-line)] bg-[var(--lp-card)] px-3.5 py-1.5 text-xs font-medium text-[var(--lp-ink)] shadow-2xs"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-[var(--lp-accent)]" />
                          <span>{feature}</span>
                        </span>
                      ))}
                    </div>

                    <div className="mt-7 pt-5 border-t border-[var(--lp-line)] flex items-center justify-between">
                      <Link
                        href={lPath(`/industries/${industry.slug}`)}
                        className="group/link inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-[var(--lp-ink)] hover:text-[var(--lp-accent)] transition-colors"
                      >
                        <span>{showcaseData.explorePrefix}{title}{showcaseData.exploreSuffix}</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                      </Link>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}