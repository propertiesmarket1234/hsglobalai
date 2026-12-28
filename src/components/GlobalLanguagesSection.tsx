"use client";

import { motion } from "framer-motion";
import { Zap, Cpu, Volume2, ShieldCheck } from "lucide-react";
import { usePathname } from "next/navigation";
import { getDictionary } from "@/i18n/getDictionary";
import { Locale, getLocaleFromPathname } from "@/i18n/config";

interface LanguageItem {
  name: string;
  native: string;
  region: string;
  code: string;
}

const featuredLanguages: LanguageItem[] = [
  { name: "English", native: "English (US / UK / AU)", region: "Global", code: "EN" },
  { name: "Spanish", native: "Español", region: "Europe & Americas", code: "ES" },
  { name: "Mandarin Chinese", native: "普通话", region: "East Asia", code: "ZH" },
  { name: "Arabic", native: "العربية", region: "Middle East & N. Africa", code: "AR" },
  { name: "Japanese", native: "日本語", region: "East Asia", code: "JA" },
  { name: "Korean", native: "한국어", region: "East Asia", code: "KO" },
  { name: "French", native: "Français", region: "Europe & Africa", code: "FR" },
  { name: "German", native: "Deutsch", region: "Europe", code: "DE" },
  { name: "Hindi", native: "हिन्दी", region: "India", code: "HI" },
  { name: "Tamil", native: "தமிழ்", region: "India & SE Asia", code: "TA" },
  { name: "Telugu", native: "తెలుగు", region: "India", code: "TE" },
  { name: "Kannada", native: "ಕನ್ನಡ", region: "India", code: "KN" },
  { name: "Bengali", native: "বাংলা", region: "India & Bangladesh", code: "BN" },
  { name: "Marathi", native: "मराठी", region: "India", code: "MR" },
  { name: "Gujarati", native: "ગુજરાતી", region: "India", code: "GU" },
  { name: "Russian", native: "Русский", region: "Eurasia", code: "RU" },
  { name: "Portuguese", native: "Português", region: "Europe & LatAm", code: "PT" },
  { name: "Italian", native: "Italiano", region: "Europe", code: "IT" },
  { name: "Dutch", native: "Nederlands", region: "Europe", code: "NL" },
  { name: "Turkish", native: "Türkçe", region: "Eurasia", code: "TR" },
  { name: "Vietnamese", native: "Tiếng Việt", region: "Southeast Asia", code: "VI" },
  { name: "Thai", native: "ไทย", region: "Southeast Asia", code: "TH" },
  { name: "Indonesian", native: "Bahasa Indonesia", region: "Southeast Asia", code: "ID" },
  { name: "Polish", native: "Polski", region: "Europe", code: "PL" },
  { name: "Swedish", native: "Svenska", region: "Europe", code: "SV" },
  { name: "Greek", native: "Ελληνικά", region: "Europe", code: "EL" },
  { name: "Hebrew", native: "עברית", region: "Middle East", code: "HE" },
  { name: "Czech", native: "Čeština", region: "Europe", code: "CS" },
  { name: "Ukrainian", native: "Українська", region: "Europe", code: "UK" },
];

const LOCALIZED_LANG_CONTENT: Record<Locale, {
  badge: string;
  heading: string;
  subheading: string;
  gridTitle: string;
  gridSubtitle: string;
  badgeRealtime: string;
  features: {
    title: string;
    description: string;
  }[];
}> = {
  en: {
    badge: "Global Linguistic Intelligence",
    heading: "Speak naturally to every customer on Earth.",
    subheading: "Deploy digital human ambassadors that instantly recognize and speak 180+ global languages, including 7 specialized Indian languages, with responsive low latency and authentic vocal inflections.",
    gridTitle: "Supported Language Tiers & Dialects",
    gridSubtitle: "On-device speech recognition (STT) and expressive lip-synced synthesis (TTS)",
    badgeRealtime: "180+ Languages Real-Time",
    features: [
      {
        title: "Instant Auto Language Detection",
        description: "Instantly identifies the speaker's language and seamlessly switches vocal reply without requiring manual touch input.",
      },
      {
        title: "100% On-Device & Offline STT / TTS",
        description: "All speech recognition and synthesis pipelines run locally on private GPU edge hardware with zero external internet dependencies.",
      },
      {
        title: "Per-Persona Voice Cloning",
        description: "Preserves the signature tone and vocal cadence of your brand ambassador across all multilingual language outputs.",
      },
      {
        title: "Regional Accent & Dialect Adaptation",
        description: "Supports nuanced regional accents, local pronunciation, and pitch modulation across all supported languages.",
      },
    ],
  },
  zh: {
    badge: "180+ 种全球语言与神经语音引擎",
    heading: "用每位顾客熟悉的母语自然对话交流。",
    subheading: "部署即时识别并流畅口播 180+ 种全球语言的数字人形象，涵盖 7 种专业印度本土语言，具备极低响应延迟与逼真情感语调。",
    gridTitle: "支持的多语言等级与地方方言",
    gridSubtitle: "端侧本地语音识别（STT）与超逼真唇形对齐语音合成（TTS）",
    badgeRealtime: "180+ 种语言实时交互",
    features: [
      {
        title: "智能语言自动识别切换",
        description: "瞬间识别对话者的发音语种并无缝切换应答语言，无需触控点击屏幕选择。",
      },
      {
        title: "100% 端侧离线 STT / TTS",
        description: "全部语音识别与语音合成链路在端侧本地私有 GPU 硬件上独立执行，完全不依赖公网连接。",
      },
      {
        title: "零样本声音克隆引擎",
        description: "在所有多语言输出中完美保留品牌代言人独特的音色特征、语调起伏与呼吸节奏。",
      },
      {
        title: "区域口音与方言精细适配",
        description: "支持微妙的地方口音、地道发音习惯以及语调高低调节，提供倍感亲切的母语对话体验。",
      },
    ],
  },
  ru: {
    badge: "Глобальный лингвистический интеллект",
    heading: "Общайтесь естественно с клиентами по всему миру.",
    subheading: "Развертывайте цифровых людей, которые мгновенно распознают и говорят на 180+ языках мира, включая диалекты, с минимальной задержкой и живыми интонациями.",
    gridTitle: "Поддерживаемые языковые уровни и диалекты",
    gridSubtitle: "Локальное распознавание речи (STT) и синхронный синтез губ (TTS)",
    badgeRealtime: "180+ языков в реальном времени",
    features: [
      {
        title: "Мгновенное автоопределение языка",
        description: "Моментально распознает язык собеседника и переключает голосовой ответ без необходимости ручного выбора на экране.",
      },
      {
        title: "100% автономный Edge STT / TTS",
        description: "Все алгоритмы распознавания и синтеза речи работают локально на изолированном GPU без обращения к облаку.",
      },
      {
        title: "Клонирование фирменного голоса",
        description: "Сохраняет узнаваемый тембр и интонации вашего бренд-амбассадора на всех поддерживаемых языках.",
      },
      {
        title: "Адаптация к региональным акцентам",
        description: "Поддерживает тонкие диалекты, местное произношение и модуляцию высоты тона для максимальной естественности.",
      },
    ],
  },
  es: {
    badge: "Inteligencia lingüística global",
    heading: "Hable con naturalidad a cada cliente en el mundo.",
    subheading: "Despliegue embajadores humanos digitales que reconocen y hablan al instante más de 180 idiomas globales con baja latencia e inflexiones vocales auténticas.",
    gridTitle: "Niveles de idiomas y dialectos compatibles",
    gridSubtitle: "Reconocimiento de voz local (STT) y síntesis sincronizada con labios (TTS)",
    badgeRealtime: "Más de 180 idiomas en tiempo real",
    features: [
      {
        title: "Detección automática de idioma",
        description: "Identifica de inmediato el idioma del interlocutor y cambia la respuesta vocal sin necesidad de pulsar la pantalla.",
      },
      {
        title: "STT / TTS 100% local y sin internet",
        description: "Todos los procesos de voz y síntesis se ejecutan en hardware GPU local privado sin conexión a la nube exterior.",
      },
      {
        title: "Clonación de voz por avatar",
        description: "Conserva el tono característico y la cadencia de su embajador de marca en todas las salidas multilingües.",
      },
      {
        title: "Adaptación de acentos regionales",
        description: "Admite acentos locales, pronunciación nativa y modulación de entonación en todos los idiomas.",
      },
    ],
  },
  fr: {
    badge: "Intelligence linguistique mondiale",
    heading: "Parlez naturellement à chaque client sur Terre.",
    subheading: "Déployez des ambassadeurs virtuels capables d'identifier et de parler plus de 180 langues instantanément, avec une latence ultra-faible et des intonations naturelles.",
    gridTitle: "Langues et dialectes pris en charge",
    gridSubtitle: "Reconnaissance vocale sur l'appareil (STT) et synthèse labiale expressive (TTS)",
    badgeRealtime: "180+ langues en temps réel",
    features: [
      {
        title: "Détection automatique de la langue",
        description: "Détecte immédiatement la langue parlée et adapte la réponse vocale sans manipulation sur l'écran tactile.",
      },
      {
        title: "STT / TTS 100% local et hors-ligne",
        description: "Tous les modèles vocaux s'exécutent en local sur GPU d'entreprise sans aucune dépendance à Internet.",
      },
      {
        title: "Clonage vocal de marque",
        description: "Préserve le timbre et la signature vocale de votre ambassadeur à travers toutes les langues parlées.",
      },
      {
        title: "Adaptation aux accents régionaux",
        description: "Prend en compte les nuances dialectales, les intonations et les particularités de prononciation locales.",
      },
    ],
  },
};

const featureIcons = [Zap, Cpu, Volume2, ShieldCheck];

export default function GlobalLanguagesSection() {
  const pathname = usePathname();
  const currentLocale: Locale = getLocaleFromPathname(pathname);
  const t = LOCALIZED_LANG_CONTENT[currentLocale] || LOCALIZED_LANG_CONTENT.en;

  return (
    <section id="global-languages" className="relative overflow-hidden bg-[var(--lp-tile)] px-4 py-20 sm:px-6 md:py-28 text-[var(--lp-ink)]">
      <div className="relative mx-auto max-w-[1200px]">
        {/* SECTION HEADER */}
        <div className="mx-auto max-w-[44rem] text-center">
          <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-[var(--lp-accent-ink)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--lp-accent)]" />
            {t.badge}
          </span>
          <h2 className="mt-2 text-balance text-[34px] font-semibold leading-[1.06] tracking-[-0.04em] text-[var(--lp-ink)] sm:text-[44px]">
            {t.heading}
          </h2>
          <p className="mt-4 text-[17px] leading-[1.6] text-[var(--lp-ink-2)]">
            {t.subheading}
          </p>
        </div>

        {/* 4 FEATURE PILLARS */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.features.map((feat, idx) => {
            const Icon = featureIcons[idx] || Zap;
            return (
              <motion.div
                key={feat.title}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 350, damping: 25 }}
                className="group flex flex-col justify-between rounded-[24px] bg-[var(--lp-card)] p-6 border border-[var(--lp-line)] shadow-[var(--lp-shadow-card)]"
              >
                <div>
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 3 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--lp-tile)] border border-[var(--lp-line)] shadow-xs"
                  >
                    <Icon className="h-5 w-5 text-[var(--lp-accent)]" strokeWidth={1.75} />
                  </motion.div>
                  <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.02em] text-[var(--lp-ink)]">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[var(--lp-ink-2)]">
                    {feat.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* LANGUAGE CHIPS GRID (CLEAN ISO BADGES, ZERO EMOJIS) */}
        <div className="mt-12 rounded-[28px] border border-[var(--lp-line)] bg-[var(--lp-card)] p-6 sm:p-8 shadow-[var(--lp-shadow-card)]">
          <div className="flex items-center justify-between pb-6 border-b border-[var(--lp-line)]">
            <div>
              <h3 className="text-[18px] font-semibold text-[var(--lp-ink)]">
                {t.gridTitle}
              </h3>
              <p className="text-[13px] text-[var(--lp-muted)] mt-0.5">
                {t.gridSubtitle}
              </p>
            </div>
            <span className="hidden sm:inline-flex rounded-full bg-[rgba(255,90,31,0.08)] px-3 py-1 text-xs font-semibold text-[var(--lp-accent-ink)]">
              {t.badgeRealtime}
            </span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {featuredLanguages.map((lang) => (
              <div
                key={lang.name}
                className="flex items-center gap-2.5 rounded-xl border border-[var(--lp-line)] bg-[var(--lp-tile)] p-2.5 transition-colors hover:border-[var(--lp-accent)]/40 hover:bg-[var(--lp-card)]"
              >
                <span className="flex h-6 w-7 shrink-0 items-center justify-center rounded-md bg-[var(--lp-card)] text-[10px] font-bold text-[var(--lp-ink)] border border-[var(--lp-line)] shadow-2xs">
                  {lang.code}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-[var(--lp-ink)]">
                    {lang.name}
                  </p>
                  <p className="truncate text-[10px] text-[var(--lp-muted)]">
                    {lang.native}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
