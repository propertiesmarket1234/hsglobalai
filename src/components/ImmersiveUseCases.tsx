"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { getDictionary } from "@/i18n/getDictionary";
import { Locale, getLocalizedPath, getLocaleFromPathname } from "@/i18n/config";

export interface UseCaseStory {
  id: string;
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  ctaPrimaryText: string;
  ctaSecondaryText: string;
  ctaPrimaryHref: string;
  ctaSecondaryHref: string;
  imageSrc: string;
  imageAlt: string;
  capabilities: string[];
  metrics: { label: string; value: string }[];
}

export default function ImmersiveUseCases() {
  const pathname = usePathname();
  const currentLocale: Locale = getLocaleFromPathname(pathname);
  const dict = getDictionary(currentLocale);
  const uc = (dict as any).home?.useCases || (dict as any).useCases || {};
  const lPath = (path: string) => getLocalizedPath(path, currentLocale);

  const LOCALIZED_STORIES: Record<Locale, Record<string, {
    badge: string;
    titlePrefix: string;
    titleHighlight: string;
    description: string;
    ctaPrimaryText: string;
    ctaSecondaryText: string;
    capabilities: string[];
    metrics: { label: string; value: string }[];
  }>> = {
    en: {
      museums: {
        badge: "Tourism & Culture",
        titlePrefix: "Interactive Museum",
        titleHighlight: " Holographic Docent",
        description: "Preserve cultural narratives and deliver interactive, multilingual exhibit tours. Visitors engage in natural spoken dialogue with life-sized historical avatars that recall complex historical context instantly.",
        ctaPrimaryText: "Request Museum Pilot",
        ctaSecondaryText: "View Exhibition Holograms",
        capabilities: ["Multilingual Historical Storytelling", "Interactive Q&A on Artifacts", "180+ Languages Real-Time", "Life-Sized 86'' Hologram Enclosure"],
        metrics: [
          { label: "Visitor Dwell Time", value: "4.2x" },
          { label: "Language Coverage", value: "180+" },
          { label: "Uptime Reliability", value: "99.9%" },
        ],
      },
      retail: {
        badge: "Retail & Luxury",
        titlePrefix: "Jewellery Flagship",
        titleHighlight: " 3D Smart Kiosk",
        description: "Deploy a tireless 24/7 sales stylist for flagship luxury stores. Digital humans demonstrate jewellery collections, explain craftsmanship details, and check backroom inventory without customer wait times.",
        ctaPrimaryText: "Request Retail Demo",
        ctaSecondaryText: "Explore Retail Cases",
        capabilities: ["Interactive Jewelry Catalog", "180+ Languages Spoken", "Zero-Wait Customer Assistance", "High Footfall 4K Enclosure"],
        metrics: [
          { label: "Catalog Interactions", value: "+340%" },
          { label: "Languages Supported", value: "180+" },
          { label: "Customer Wait Time", value: "0 sec" },
        ],
      },
      banking: {
        badge: "Banking & Finance",
        titlePrefix: "VIP Branch",
        titleHighlight: " Hologram Banker",
        description: "Deliver private, low-latency financial advisory and queue handling across retail bank branches with air-gapped local intelligence.",
        ctaPrimaryText: "Request Banking Pilot",
        ctaSecondaryText: "Explore Banking Solutions",
        capabilities: ["Private Financial Onboarding", "Air-Gapped Local Knowledge RAG", "Interactive Queue Management", "180+ Global Languages"],
        metrics: [
          { label: "Queue Reductions", value: "-65%" },
          { label: "Advisory Compliance", value: "100%" },
          { label: "Air-Gapped Privacy", value: "100%" },
        ],
      },
    },
    zh: {
      museums: {
        badge: "文旅博览与历史展示",
        titlePrefix: "互动式文博展馆",
        titleHighlight: " 3D 全息解说员",
        description: "生动活现文化底蕴，提供沉浸式多语言展厅导览。参观者可与 1:1 等身比例的历史人物数字人展开自然语音互动，实时解密历史背景与典故。",
        ctaPrimaryText: "预约文博展馆试点",
        ctaSecondaryText: "查看全息展舱设备",
        capabilities: ["多语言历史故事解说", "文物互动问答交流", "180+ 种全球语言实时响应", "86 英寸 1:1 等身全息舱"],
        metrics: [
          { label: "展厅平均驻留时长", value: "4.2倍" },
          { label: "支持语言覆盖", value: "180+种" },
          { label: "系统稳定运行率", value: "99.9%" },
        ],
      },
      retail: {
        badge: "奢品零售与智慧商圈",
        titlePrefix: "高端珠宝旗舰店",
        titleHighlight: " 3D 智能导购舱",
        description: "为奢品零售旗舰店部署 24/7 全天候专业数字销售顾问。数字人展示珠宝细节，讲解工艺特色，即时查询后台库存，顾客无需等待排队。",
        ctaPrimaryText: "预约零售实机演示",
        ctaSecondaryText: "探索零售落地案例",
        capabilities: ["交互式珠宝商品目录", "180+ 种全球语言无缝切换", "零等待专业导购接待", "高人流 4K 防眩光展示舱"],
        metrics: [
          { label: "商品目录互动量提升", value: "+340%" },
          { label: "支持语种数量", value: "180+种" },
          { label: "顾客排队等待时间", value: "0 秒" },
        ],
      },
      banking: {
        badge: "银行金融与贵宾理财",
        titlePrefix: "银行智慧网点",
        titleHighlight: " 全息理财经理",
        description: "在零售银行网点提供私密、低延迟的金融咨询与分流指引，采用物理隔离的端侧本地大模型，确保客户资产隐私零泄露。",
        ctaPrimaryText: "预约金融架构试点",
        ctaSecondaryText: "探索银行解决方案",
        capabilities: ["私密金融开户与业务办理", "端侧物理隔离知识库 RAG", "智能交互式排队分流", "180+ 种全球语言自适应"],
        metrics: [
          { label: "网点排队时间缩减", value: "-65%" },
          { label: "合规建议准确率", value: "100%" },
          { label: "端侧隐私安全度", value: "100%" },
        ],
      },
    },
    ru: {
      museums: {
        badge: "Туризм и Культура",
        titlePrefix: "Интерактивный музей",
        titleHighlight: " 3D Голографический гид",
        description: "Сохраняйте культурное наследие и проводите интерактивные многоязычные экскурсии. Посетители общаются с историческими аватарами в полный рост с мгновенными ответами.",
        ctaPrimaryText: "Запросить музейный пилот",
        ctaSecondaryText: "Посмотреть голограммы",
        capabilities: ["Многоязычный рассказ о культуре", "Интерактивные ответы об экспонатах", "180+ языков в реальном времени", "Полноростовой бокс 86''"],
        metrics: [
          { label: "Время у экспоната", value: "4.2x" },
          { label: "Языковой охват", value: "180+" },
          { label: "Надежность работы", value: "99.9%" },
        ],
      },
      retail: {
        badge: "Ритейл и Люкс",
        titlePrefix: "Флагманский бутик",
        titleHighlight: " 3D Умный киоск",
        description: "Круглосуточный консультант для флагманских бутиков. Цифровые люди демонстрируют коллекции украшений, рассказывают о ювелирном искусстве и проверяют склад.",
        ctaPrimaryText: "Запросить демо в ритейле",
        ctaSecondaryText: "Кейсы в ритейле",
        capabilities: ["Интерактивный каталог ювелирных изделий", "180+ поддерживаемых языков", "Консультации без ожидания", "4K корпус для высокой проходимости"],
        metrics: [
          { label: "Интерес к каталогу", value: "+340%" },
          { label: "Поддерживаемых языков", value: "180+" },
          { label: "Время ожидания", value: "0 сек" },
        ],
      },
      banking: {
        badge: "Банки и Финансы",
        titlePrefix: "VIP-отделение",
        titleHighlight: " Голографический банкир",
        description: "Обеспечьте конфиденциальное консультирование и управление очередями в банковских отделениях с автономным ИИ без передачи данных в сеть.",
        ctaPrimaryText: "Запросить банковский пилот",
        ctaSecondaryText: "Решения для банков",
        capabilities: ["Конфиденциальное оформление услуг", "Локальный изолированный RAG", "Управление клиентскими потоками", "180+ мировых языков"],
        metrics: [
          { label: "Сокращение очередей", value: "-65%" },
          { label: "Соблюдение регламентов", value: "100%" },
          { label: "Изолированная безопасность", value: "100%" },
        ],
      },
    },
    es: {
      museums: {
        badge: "Turismo y Cultura",
        titlePrefix: "Museo interactivo",
        titleHighlight: " Guía holográfico 3D",
        description: "Preserve narrativas culturales y ofrezca visitas interactivas y multilingües. Los visitantes dialogan naturalmente con avatares históricos a escala real que contextualizan cada pieza al instante.",
        ctaPrimaryText: "Solicitar piloto para museo",
        ctaSecondaryText: "Ver vitrinas holográficas",
        capabilities: ["Narración histórica multilingüe", "Preguntas y respuestas sobre piezas", "Más de 180 idiomas en tiempo real", "Cabina holográfica de 86''"],
        metrics: [
          { label: "Tiempo de permanencia", value: "4.2x" },
          { label: "Cobertura lingüística", value: "180+" },
          { label: "Fiabilidad operativa", value: "99.9%" },
        ],
      },
      retail: {
        badge: "Comercio Minorista y Lujo",
        titlePrefix: "Joyería insignia",
        titleHighlight: " Quiosco inteligente 3D",
        description: "Despliegue un asesor de ventas incansable 24/7 en tiendas insignia. Los humanos digitales muestran colecciones, explican detalles artesanales y consultan el inventario sin esperas.",
        ctaPrimaryText: "Solicitar demo para retail",
        ctaSecondaryText: "Explorar casos de retail",
        capabilities: ["Catálogo de joyería interactivo", "Más de 180 idiomas hablados", "Atención al cliente sin esperas", "Pantalla 4K para alto tráfico"],
        metrics: [
          { label: "Consultas de catálogo", value: "+340%" },
          { label: "Idiomas disponibles", value: "180+" },
          { label: "Tiempo de espera", value: "0 seg" },
        ],
      },
      banking: {
        badge: "Banca y Finanzas",
        titlePrefix: "Sucursal VIP",
        titleHighlight: " Asesor holográfico",
        description: "Ofrezca asesoramiento financiero privado y gestión de turnos en sucursales bancarias con inteligencia local 100% aislada de la nube.",
        ctaPrimaryText: "Solicitar piloto bancario",
        ctaSecondaryText: "Soluciones para banca",
        capabilities: ["Incorporación financiera privada", "RAG local aislado de la nube", "Gestión interactiva de turnos", "Más de 180 idiomas globales"],
        metrics: [
          { label: "Reducción de esperas", value: "-65%" },
          { label: "Cumplimiento normativo", value: "100%" },
          { label: "Privacidad aislada", value: "100%" },
        ],
      },
    },
    fr: {
      museums: {
        badge: "Tourisme & Culture",
        titlePrefix: "Musée interactif",
        titleHighlight: " Guide holographique 3D",
        description: "Préservez le patrimoine culturel et offrez des visites interactives et multilingues. Les visiteurs dialoguent naturellement avec des avatars historiques grandeur nature.",
        ctaPrimaryText: "Demander un pilote musée",
        ctaSecondaryText: "Voir les hologrammes",
        capabilities: ["Récit historique multilingue", "Q&R interactives sur les œuvres", "180+ langues en temps réel", "Enceinte holographique 86''"],
        metrics: [
          { label: "Temps d'attention", value: "4.2x" },
          { label: "Langues couvertes", value: "180+" },
          { label: "Disponibilité continue", value: "99.9%" },
        ],
      },
      retail: {
        badge: "Commerce & Luxe",
        titlePrefix: "Boutique joaillerie",
        titleHighlight: " Borne intelligente 3D",
        description: "Déployez un conseiller de vente 24/7 pour vos boutiques prestigieuses. Les avatars présentent les bijoux, détaillent l'artisanat et vérifient les stocks sans attente.",
        ctaPrimaryText: "Demander une démo retail",
        ctaSecondaryText: "Cas d'usage retail",
        capabilities: ["Catalogue joaillerie interactif", "180+ langues parlées", "Assistance client sans attente", "Enceinte 4K haute fréquentation"],
        metrics: [
          { label: "Consultation catalogue", value: "+340%" },
          { label: "Langues disponibles", value: "180+" },
          { label: "Temps d'attente client", value: "0 sec" },
        ],
      },
      banking: {
        badge: "Banque & Finance",
        titlePrefix: "Agence VIP",
        titleHighlight: " Banquier holographique",
        description: "Proposez un conseil financier confidentiel et une gestion de file d'attente en agence bancaire grâce à une IA locale sécurisée.",
        ctaPrimaryText: "Demander un pilote bancaire",
        ctaSecondaryText: "Solutions bancaires",
        capabilities: ["Souscription financière sécurisée", "RAG documentaire local isolé", "Gestion fluide des files d'attente", "180+ langues internationales"],
        metrics: [
          { label: "Attente réduite", value: "-65%" },
          { label: "Conformité conseil", value: "100%" },
          { label: "Sécurité sur site", value: "100%" },
        ],
      },
    },
  };

  const locStories = LOCALIZED_STORIES[currentLocale] || LOCALIZED_STORIES.en;

  const useCases: UseCaseStory[] = [
    {
      id: "museums",
      badge: locStories.museums.badge,
      titlePrefix: locStories.museums.titlePrefix,
      titleHighlight: locStories.museums.titleHighlight,
      description: locStories.museums.description,
      ctaPrimaryText: locStories.museums.ctaPrimaryText,
      ctaSecondaryText: locStories.museums.ctaSecondaryText,
      ctaPrimaryHref: lPath("/contact"),
      ctaSecondaryHref: lPath("/industries/tourism"),
      imageSrc: "/images/use-cases/museum_hologram_avatar.png",
      imageAlt: "Interactive Museum Hologram Avatar Exhibit",
      capabilities: locStories.museums.capabilities,
      metrics: locStories.museums.metrics,
    },
    {
      id: "retail",
      badge: locStories.retail.badge,
      titlePrefix: locStories.retail.titlePrefix,
      titleHighlight: locStories.retail.titleHighlight,
      description: locStories.retail.description,
      ctaPrimaryText: locStories.retail.ctaPrimaryText,
      ctaSecondaryText: locStories.retail.ctaSecondaryText,
      ctaPrimaryHref: lPath("/contact"),
      ctaSecondaryHref: lPath("/industries/retail"),
      imageSrc: "/images/use-cases/jewellery_hologram_kiosk.png",
      imageAlt: "Actual 3D Holographic Jewellery Product Kiosk with Live Digital Human Presenter",
      capabilities: locStories.retail.capabilities,
      metrics: locStories.retail.metrics,
    },
    {
      id: "banking",
      badge: locStories.banking.badge,
      titlePrefix: locStories.banking.titlePrefix,
      titleHighlight: locStories.banking.titleHighlight,
      description: locStories.banking.description,
      ctaPrimaryText: locStories.banking.ctaPrimaryText,
      ctaSecondaryText: locStories.banking.ctaSecondaryText,
      ctaPrimaryHref: lPath("/contact"),
      ctaSecondaryHref: lPath("/industries/banking"),
      imageSrc: "/images/use-cases/banking_hologram_kiosk.png",
      imageAlt: "3D Hologram Kiosk display featuring Lady Corporate Wealth Advisor for Bank VIP Lounges",
      capabilities: locStories.banking.capabilities,
      metrics: locStories.banking.metrics,
    },
  ];

  const [activeTab, setActiveTab] = useState<string>("museums");
  const activeStory = useCases.find((u) => u.id === activeTab) || useCases[0];

  return (
    <section className="relative overflow-hidden bg-white border-b border-[var(--lp-line)] px-4 py-20 sm:px-6 md:py-28 text-[var(--lp-ink)]">
      <div className="mx-auto max-w-[1200px]">
        {/* SECTION HEADER */}
        <div className="mx-auto max-w-[44rem] text-center mb-12">
          <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-[var(--lp-accent-ink)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--lp-accent)]" />
            {uc.badge || "Physical Space Deployments"}
          </span>
          <h2 className="mt-2 text-balance text-[34px] font-semibold leading-[1.06] tracking-[-0.04em] text-[var(--lp-ink)] sm:text-[44px]">
            {uc.titlePrefix || "Real environments. "}{" "}
            <span className="text-[var(--lp-muted)]">
              {uc.titleHighlight || "Real business outcomes."}
            </span>
          </h2>
          <p className="mt-4 text-[17px] leading-[1.6] text-[var(--lp-ink-2)]">
            {dict.home.industriesSection?.description || "Explore how enterprise organizations deploy AI digital humans across museum halls and luxury retail flagships."}
          </p>

          {/* TAB SWITCHER */}
          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-[var(--lp-line)] bg-[var(--lp-card)] p-1.5 shadow-xs">
            {useCases.map((story) => {
              const isSelected = activeTab === story.id;
              return (
                <button
                  key={story.id}
                  onClick={() => setActiveTab(story.id)}
                  className={`relative inline-flex h-8 items-center justify-center rounded-full px-4 text-xs font-semibold transition-all active:scale-[0.98] cursor-pointer ${
                    isSelected ? "text-[var(--lp-ink)] font-semibold" : "text-[var(--lp-muted)] hover:text-[var(--lp-ink)]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeUseCasePill"
                      className="absolute inset-0 rounded-full bg-[var(--lp-tile)] shadow-xs"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{story.badge}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* FEATURED USE CASE CARD */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStory.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35 }}
            className="group relative overflow-hidden rounded-[32px] border border-[var(--lp-line)] bg-[var(--lp-card)] p-6 sm:p-10 md:p-12 shadow-[var(--lp-shadow-card)]"
          >
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              {/* LEFT COLUMN: STORY DETAILS */}
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[rgba(255,90,31,0.08)] px-3 py-1 text-xs font-semibold text-[var(--lp-accent-ink)]">
                    {activeStory.badge}
                  </span>

                  <h3 className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[var(--lp-ink)]">
                    {activeStory.titlePrefix}
                    <span className="text-[var(--lp-accent)]">{activeStory.titleHighlight}</span>
                  </h3>

                  <p className="mt-4 text-[15px] sm:text-[16px] leading-relaxed text-[var(--lp-ink-2)]">
                    {activeStory.description}
                  </p>

                  {/* Capabilities Pills with CheckCircle2 */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {activeStory.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--lp-line)] bg-[var(--lp-tile)] px-3 py-1 text-xs font-medium text-[var(--lp-ink)]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-[var(--lp-accent)]" />
                        <span>{cap}</span>
                      </span>
                    ))}
                  </div>

                  {/* Metrics Grid */}
                  <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[var(--lp-line)] pt-6">
                    {activeStory.metrics.map((m) => (
                      <div key={m.label}>
                        <p className="text-2xl font-bold text-[var(--lp-ink)]">{m.value}</p>
                        <p className="text-[11px] text-[var(--lp-muted)] uppercase tracking-wider mt-0.5">
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action CTAs */}
                <div className="mt-8 flex flex-col sm:flex-row items-center gap-3">
                  <Link
                    href={activeStory.ctaPrimaryHref}
                    className="group/btn inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[var(--lp-ink)] px-6 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_1px_2px_rgba(17,17,19,0.24)] transition-all hover:bg-[#2A2A2F] active:scale-[0.98] cursor-pointer"
                  >
                    <span>{activeStory.ctaPrimaryText}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </Link>

                  <Link
                    href={activeStory.ctaSecondaryHref}
                    className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[var(--lp-line)] bg-white px-6 text-sm font-semibold text-[var(--lp-ink)] shadow-xs transition-all hover:bg-[var(--lp-tile)] active:scale-[0.98] cursor-pointer"
                  >
                    <span>{activeStory.ctaSecondaryText}</span>
                  </Link>
                </div>
              </div>

              {/* RIGHT COLUMN: REAL PHOTOGRAPHIC DEMONSTRATION */}
              <div className="relative aspect-[4/3] lg:aspect-square max-h-[460px] w-full overflow-hidden rounded-2xl bg-[#0B1224] p-3 shadow-[var(--lp-shadow-lift)] lg:col-span-6">
                <Image
                  src={activeStory.imageSrc}
                  alt={activeStory.imageAlt}
                  fill
                  className="object-contain p-2 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
