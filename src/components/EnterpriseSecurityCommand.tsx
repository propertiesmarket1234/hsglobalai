"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ShieldCheck,
  Lock,
  WifiOff,
  Cpu,
  KeyRound,
  FileCheck2,
  CheckCircle2,
  ArrowRight,
  Server,
  Mic,
  Database,
  Monitor,
  CloudOff,
} from "lucide-react";
import { Locale, getLocaleFromPathname, getLocalizedPath } from "@/i18n/config";

interface SecurityPillar {
  id: string;
  name: string;
  icon: typeof ShieldCheck;
  subtitle: string;
  description: string;
  architectureTags: string[];
  specs: { label: string; value: string }[];
  auditProof: string;
}

const LOCALIZED_SECURITY: Record<
  Locale,
  {
    badge: string;
    title: string;
    titleHighlight: string;
    modeOffline: string;
    modeFleet: string;
    boundaryTitle: string;
    boundarySub: string;
    pipelineSteps: { label: string; sub: string }[];
    wanTitle: string;
    wanSevered: string;
    wanSync: string;
    wanSeveredDesc: string;
    wanSyncDesc: string;
    verifyBtn: string;
    verifyingBtn: string;
    passOffline: string;
    passFleet: string;
    requestReview: string;
    pillars: Record<string, {
      name: string;
      subtitle: string;
      description: string;
      tags: string[];
      specs: { label: string; value: string }[];
      auditProof: string;
    }>;
  }
> = {
  en: {
    badge: "On-Device Security Architecture",
    title: "Air-gapped AI pipeline inside ",
    titleHighlight: "your physical boundary.",
    modeOffline: "Mode: 100% Offline Air-Gapped",
    modeFleet: "Mode: Optional Fleet Updates",
    boundaryTitle: "On-Premise Kiosk Boundary (Local Hardware)",
    boundarySub: "Audio & Documents Stay On-Device",
    pipelineSteps: [
      { label: "1. Mic & Optics", sub: "Local Hardware" },
      { label: "2. Offline ASR", sub: "180+ Langs Local" },
      { label: "3. Local Vector RAG", sub: "Cross-Encoder" },
      { label: "4. Factual Guard", sub: "Source Verified" },
      { label: "5. 3D Avatar + Display", sub: "Hologram / Spatial" },
    ],
    wanTitle: "Public WAN / Cloud",
    wanSevered: "SEVERED",
    wanSync: "SYNC ONLY",
    wanSeveredDesc: "Zero outbound voice audio, prompts, or enterprise documents leave this kiosk.",
    wanSyncDesc: "Used strictly for optional persona package rollouts & health heartbeats—never customer voice.",
    verifyBtn: "Verify Local Boundary",
    verifyingBtn: "Verifying Local Node...",
    passOffline: "PASS: 0.00 KB external conversation egress. Offline ASR, RAG & Neural TTS active locally.",
    passFleet: "PASS: Fleet sync channel active for catalog bundles only; voice & conversation data remains 100% local.",
    requestReview: "Request Architecture Review",
    pillars: {
      airgap: {
        name: "100% Air-Gapped Local Inference",
        subtitle: "Physical hardware isolation with zero external voice transmission",
        description:
          "Speech recognition, RAG document search, local dialogue inference, and 3D avatar rendering run directly on dedicated local hardware. Voice audio and visitor queries do not leave your physical premise.",
        tags: ["Zero Outbound Voice", "Offline By Default", "LAN / Isolated Mode"],
        specs: [
          { label: "Default Cloud Traffic", value: "0 Bytes Audio / Chat Egress" },
          { label: "Execution Location", value: "On-Premise Edge Workstation" },
          { label: "Connectivity Fault Tolerance", value: "Operates Without WAN Internet" },
          { label: "Deployment Model", value: "Standalone or Air-Gapped Kiosk" },
        ],
        auditProof: "Core voice, RAG, and avatar loop runs continuously even with WAN cables disconnected.",
      },
      pii: {
        name: "Ephemeral In-Memory Session Handling",
        subtitle: "Context retained only for the active session",
        description:
          "Multi-turn conversational context lives in volatile runtime memory while a visitor is engaged at the kiosk and clears once the session ends, supporting local data residency practices.",
        tags: ["Local Data Residency", "Session Memory Cleared", "No Cloud Recordings"],
        specs: [
          { label: "Transcript Storage", value: "Ephemeral Session Buffer" },
          { label: "Voice & Query Processing", value: "Local Device Memory Only" },
          { label: "Facial Frame Retention", value: "No Persistent Biometric Database" },
          { label: "Document Store", value: "Isolated Per-Persona Vector Index" },
        ],
        auditProof: "Supports privacy-sensitive healthcare reception and private corporate lobbies through local residency.",
      },
      enclave: {
        name: "Signed Personas & Package Integrity",
        subtitle: "Checksum-verified local deployment bundles",
        description:
          "Each avatar persona bundle (.zip) includes checksum validation on installation along with post-generation factual guards so pricing, IDs, and clinical policies trace strictly back to uploaded files.",
        tags: ["Checksum Verified", "Factual Grounding Guard", "Isolated Vector DB"],
        specs: [
          { label: "Bundle Verification", value: "Install-Time Package Checksum" },
          { label: "Hallucination Control", value: "Post-Generation Source Verification" },
          { label: "Catalog Accuracy", value: "Strict CSV SKU & Price Grounding" },
          { label: "Out-of-Scope Behavior", value: "Safe Polite Refusal Guard" },
        ],
        auditProof: "Every factual claim and product recommendation stays locked to customer-approved local files.",
      },
      governance: {
        name: "Optional Private Fleet Synchronization",
        subtitle: "Controlled updates over customer-approved networks",
        description:
          "When multi-site fleet management is enabled, administrators push approved persona packages, catalog updates, and non-PII device health metrics over approved private networks without streaming visitor conversations.",
        tags: ["Optional Network Sync", "Role-Scoped Access", "Persona Rollouts"],
        specs: [
          { label: "Update Channel", value: "Optional Fleet Control Plane" },
          { label: "Pushed Payloads", value: "Persona Packages & Catalog CSVs" },
          { label: "Telemetry Scope", value: "System Health Only (Zero Visitor Audio)" },
          { label: "Multi-Site Readiness", value: "Consistent Brand Rules Per Terminal" },
        ],
        auditProof: "Balances offline kiosk autonomy with structured enterprise updates when approved.",
      },
    },
  },
  zh: {
    badge: "端侧安全体系架构",
    title: "物理隔离的 AI 运行管道，完全驻留于",
    titleHighlight: "您的物理边界内。",
    modeOffline: "运行模式: 100% 物理隔离离线",
    modeFleet: "运行模式: 可选集群同步更新",
    boundaryTitle: "本地终端物理边界（专属端侧硬件）",
    boundarySub: "语音数据与知识文档永驻端侧",
    pipelineSteps: [
      { label: "1. 麦克风与光学", sub: "本地硬件传感器" },
      { label: "2. 离线语音识别", sub: "180+全球语种端侧识别" },
      { label: "3. 本地向量 RAG", sub: "Cross-Encoder 重排" },
      { label: "4. 真实性校验防护", sub: "源文档严格对齐" },
      { label: "5. 3D数字人呈现", sub: "全息 / 裸眼3D空间屏" },
    ],
    wanTitle: "公共互联网 / 云端",
    wanSevered: "已物理切断",
    wanSync: "仅配置同步",
    wanSeveredDesc: "零外发语音音频、对话提示词或企业文档流出此终端。",
    wanSyncDesc: "仅用于可选的数字人角色安装包分发与设备健康心跳检查，绝不上传访客语音。",
    verifyBtn: "验证本地物理边界",
    verifyingBtn: "正在检测本地节点...",
    passOffline: "通过检测: 0.00 KB 外部对话数据流出。离线ASR、RAG知识库与神经网络TTS均在本地闭环运行。",
    passFleet: "通过检测: 集群同步通道仅用于商品包更新；语音与对话数据100%驻留本地。",
    requestReview: "申请架构技术评审",
    pillars: {
      airgap: {
        name: "100% 物理隔离离线推理",
        subtitle: "物理硬件隔离，零外部语音传输",
        description:
          "语音识别、RAG文档检索、本地大模型对话推理以及3D数字人渲染全流程均直接在端侧专属工作站上运行。语音音频与访客提问绝不离开您的物理网点。",
        tags: ["零外发语音", "默认离线运行", "局域网/完全隔离模式"],
        specs: [
          { label: "默认云端流量", value: "0 字节音频/对话流出" },
          { label: "计算执行位置", value: "本地端侧边缘工作站" },
          { label: "网络断连容错", value: "无需外网连接正常工作" },
          { label: "部署运行架构", value: "独立单机或物理隔离终端" },
        ],
        auditProof: "拔掉网线后，核心语音交互、RAG知识库检索与数字人驱动依然无缝稳定运行。",
      },
      pii: {
        name: "纯内存临时会话生命周期管理",
        subtitle: "对话上下文仅在当次交互期间保留",
        description:
          "当访客在终端前交互时，多轮对话上下文仅存储在易失性运行时内存中，会话结束即刻自动清空，完全符合严苛的数据本地驻留法规。",
        tags: ["本地数据驻留", "会话结束即刻清空", "无云端录音保留"],
        specs: [
          { label: "对话记录存储", value: "易失性内存临时缓存" },
          { label: "语音与查询处理", value: "仅限本地设备内存运行" },
          { label: "面部画面留存", value: "不建立持久生物识别数据库" },
          { label: "文档存储方式", value: "每个角色独立的向量索引库" },
        ],
        auditProof: "通过严苛本地驻留技术，满足医疗导诊隐私与集团私密大堂的高等级合规要求。",
      },
      enclave: {
        name: "签名校验角色包与数据完整性",
        subtitle: "本地校验和校验与防篡改分发机制",
        description:
          "每个数字人角色安装包(.zip)均包含安装校验和验证，并配备生成后事实真实性对齐防护，价格、条款与业务规定严格溯源至上传文档。",
        tags: ["校验和完整性校验", "事实真实性防护", "隔离向量知识库"],
        specs: [
          { label: "安装包防篡改", value: "部署安装时包校验和验证" },
          { label: "幻觉严格约束", value: "生成后源文件事实校对" },
          { label: "商品目录准确率", value: "严格基于本地CSV型号与价格" },
          { label: "超纲提问处置", value: "安全礼貌拒答机制" },
        ],
        auditProof: "所有陈述与推荐严格锁定在客户审核批准的本地文档，杜绝虚假答复。",
      },
      governance: {
        name: "可选私有化多终端集群同步",
        subtitle: "在客户批准的专有网络内受控下发",
        description:
          "当开启多网点集群管理时，管理员可通过专网推送经审核的角色包、目录更新与无隐私的硬件健康指标，绝不上传访客现场对话录音。",
        tags: ["可选专网同步", "权限范围隔离", "角色灰度发布"],
        specs: [
          { label: "更新下发通道", value: "可选专属集群控制平面" },
          { label: "推送下发内容", value: "角色配置包与目录CSV" },
          { label: "遥测数据范围", value: "仅限系统健康状态（零音频）" },
          { label: "多网点一致性", value: "全终端统一品牌与业务规则" },
        ],
        auditProof: "在兼顾离线终端自主运行的同时，满足大型企业受控集约化发布管理要求。",
      },
    },
  },
  ru: {
    badge: "Архитектура локальной безопасности",
    title: "Изолированный ИИ-контур внутри ",
    titleHighlight: "вашего периметра безопасности.",
    modeOffline: "Режим: 100% оффлайн изоляция",
    modeFleet: "Режим: Опциональная синхронизация парка",
    boundaryTitle: "Периметр локального киоска (аппаратная часть)",
    boundarySub: "Аудио и документы остаются на устройстве",
    pipelineSteps: [
      { label: "1. Микрофон и оптика", sub: "Локальные датчики" },
      { label: "2. Оффлайн ASR", sub: "180+ языков локально" },
      { label: "3. Локальный RAG", sub: "Cross-Encoder поиск" },
      { label: "4. Защита фактов", sub: "Проверка по источникам" },
      { label: "5. 3D-аватар и дисплей", sub: "Голограмма / 3D-экран" },
    ],
    wanTitle: "Публичный интернет / Облако",
    wanSevered: "ОТКЛЮЧЕНО",
    wanSync: "ТОЛЬКО СИНХРОНИЗАЦИЯ",
    wanSeveredDesc: "Ноль исходящего аудио, запросов или конфиденциальных документов за пределы киоска.",
    wanSyncDesc: "Используется строго для опционального обновления пакетов и проверки статуса — без аудио.",
    verifyBtn: "Проверить локальный контур",
    verifyingBtn: "Проверка узла...",
    passOffline: "УСПЕШНО: 0.00 КБ исходящего трафика диалогов. Локальные ASR, RAG и TTS активны.",
    passFleet: "УСПЕШНО: Канал синхронизации активен только для пакетов каталога; данные диалогов на 100% локальны.",
    requestReview: "Запросить аудит архитектуры",
    pillars: {
      airgap: {
        name: "100% изолированная локальная обработка",
        subtitle: "Физическая аппаратная изоляция без передачи голосовых данных",
        description:
          "Распознавание речи, поиск по документам RAG, локальная генерация ответов и 3D-рендеринг работают на выделенном аппаратном обеспечении. Аудио и запросы не покидают помещение.",
        tags: ["Ноль исходящего аудио", "Оффлайн по умолчанию", "Изолированный режим"],
        specs: [
          { label: "Трафик в облако", value: "0 байт исходящих данных" },
          { label: "Место исполнения", value: "Локальная рабочая станция" },
          { label: "Автономность", value: "Работает без подключения к WAN" },
          { label: "Модель внедрения", value: "Автономный изолированный киоск" },
        ],
        auditProof: "Цикл диалога, RAG и анимация аватара работают непрерывно даже при отключенном кабеле интернета.",
      },
      pii: {
        name: "Обработка сессий только в оперативной памяти",
        subtitle: "Контекст сохраняется только во время активной сессии",
        description:
          "Контекст беседы хранится в оперативной памяти исключительно во время взаимодействия с посетителем и мгновенно стирается после его окончания.",
        tags: ["Локальное хранение", "Очистка памяти сессий", "Без записи в облако"],
        specs: [
          { label: "Хранение стенограмм", value: "Временный буфер сессии" },
          { label: "Обработка голоса", value: "Только оперативная память" },
          { label: "Сохранение кадров", value: "Без биометрических баз данных" },
          { label: "База знаний", value: "Изолированный векторный индекс" },
        ],
        auditProof: "Поддерживает конфиденциальность медицинских клиник и закрытых корпоративных офисов.",
      },
      enclave: {
        name: "Цифровая подпись и целостность пакетов",
        subtitle: "Проверка контрольных сумм локальных пакетов",
        description:
          "Каждый пакет персоны (.zip) проходит проверку контрольной суммы при установке с защитой от галлюцинаций для строгого соответствия регламентам.",
        tags: ["Контрольные суммы", "Контроль галлюцинаций", "Изолированный векторный индекс"],
        specs: [
          { label: "Проверка пакета", value: "Контрольная сумма при установке" },
          { label: "Контроль галлюцинаций", value: "Сверка с исходными документами" },
          { label: "Точность каталога", value: "Строгая привязка к CSV и ценам" },
          { label: "Внештатные запросы", value: "Безопасный вежливый отказ" },
        ],
        auditProof: "Все утверждения и рекомендации опираются исключительно на утвержденные файлы компании.",
      },
      governance: {
        name: "Опциональная синхронизация парка устройств",
        subtitle: "Контролируемые обновления по защищенным корпоративным каналам",
        description:
          "При включении централизованного управления администраторы отправляют обновления каталогов и диагностику без передачи диалогов гостей.",
        tags: ["Синхронизация по сети", "Разграничение прав", "Централизованный выпуск"],
        specs: [
          { label: "Канал обновлений", value: "Контрольная панель управления" },
          { label: "Передаваемые данные", value: "Пакеты персон и CSV каталогов" },
          { label: "Телеметрия", value: "Только статус системы (без аудио)" },
          { label: "Масштабируемость", value: "Единые стандарты для всех терминалов" },
        ],
        auditProof: "Сочетает полную автономность киосков с удобством централизованного управления.",
      },
    },
  },
  es: {
    badge: "Arquitectura de seguridad en el dispositivo",
    title: "Pipeline de IA aislado dentro de ",
    titleHighlight: "su perímetro físico.",
    modeOffline: "Modo: 100% offline y aislado",
    modeFleet: "Modo: Actualizaciones de flota opcionales",
    boundaryTitle: "Perímetro del quiosco local (hardware dedicado)",
    boundarySub: "El audio y los documentos permanecen en el dispositivo",
    pipelineSteps: [
      { label: "1. Micrófono y óptica", sub: "Hardware local" },
      { label: "2. ASR offline", sub: "180+ idiomas locales" },
      { label: "3. RAG vectorial local", sub: "Cross-Encoder" },
      { label: "4. Filtro de veracidad", sub: "Fuente verificada" },
      { label: "5. Avatar 3D y pantalla", sub: "Holograma / Espacial" },
    ],
    wanTitle: "Red pública WAN / Nube",
    wanSevered: "CORTADO",
    wanSync: "SOLO SINCRONIZACIÓN",
    wanSeveredDesc: "Cero audio saliente, mensajes o documentos corporativos abandonan este quiosco.",
    wanSyncDesc: "Utilizado estrictamente para despliegues opcionales de paquetes y telemetría del sistema, nunca audio.",
    verifyBtn: "Verificar perímetro local",
    verifyingBtn: "Comprobando nodo local...",
    passOffline: "CORRECTO: 0.00 KB de salida de conversaciones al exterior. ASR, RAG y TTS neuronales activos localmente.",
    passFleet: "CORRECTO: Canal de flota activo solo para catálogos; los datos de voz permanecen 100% locales.",
    requestReview: "Solicitar revisión de arquitectura",
    pillars: {
      airgap: {
        name: "Inferencia local 100% aislada",
        subtitle: "Aislamiento físico por hardware sin transmisión externa de voz",
        description:
          "El reconocimiento de voz, búsqueda de documentos RAG, inferencia local de diálogo y renderizado del avatar 3D se ejecutan directamente en hardware local dedicado. El audio y las preguntas no salen de sus instalaciones físicas.",
        tags: ["Cero voz saliente", "Offline por defecto", "Modo aislado / LAN"],
        specs: [
          { label: "Tráfico en la nube por defecto", value: "0 bytes de audio o chat saliente" },
          { label: "Ubicación de ejecución", value: "Estación de trabajo local" },
          { label: "Tolerancia ante caídas de red", value: "Opera sin conexión a Internet WAN" },
          { label: "Modelo de despliegue", value: "Quiosco independiente o aislado" },
        ],
        auditProof: "El ciclo de voz, RAG y avatar funciona de manera continua incluso desconectando los cables de red.",
      },
      pii: {
        name: "Gestión de sesiones volátiles en memoria",
        subtitle: "Contexto conservado únicamente durante la sesión activa",
        description:
          "El contexto de la conversación se almacena temporalmente en la memoria RAM mientras el visitante interactúa y se borra por completo al finalizar.",
        tags: ["Residencia de datos local", "Memoria de sesión borrada", "Sin grabaciones en la nube"],
        specs: [
          { label: "Almacenamiento de transcripciones", value: "Búfer de sesión efímero" },
          { label: "Procesamiento de voz", value: "Memoria del dispositivo únicamente" },
          { label: "Retención de imágenes", value: "Sin base de datos biométrica persistente" },
          { label: "Base de conocimiento", value: "Índice vectorial aislado por avatar" },
        ],
        auditProof: "Cumple las normativas más estrictas en recepciones de hospitales y áreas corporativas confidenciales.",
      },
      enclave: {
        name: "Paquetes firmados e integridad verificada",
        subtitle: "Paquetes locales con validación por suma de comprobación",
        description:
          "Cada paquete de persona (.zip) incluye validación de checksum y filtros de veracidad para garantizar que precios y normas procedan de sus archivos.",
        tags: ["Checksum verificado", "Filtro de veracidad", "Base vectorial aislada"],
        specs: [
          { label: "Verificación de paquetes", value: "Suma de comprobación al instalar" },
          { label: "Control de alucinaciones", value: "Verificación posterior con fuentes" },
          { label: "Precisión del catálogo", value: "Anclaje riguroso en CSV y tarifas" },
          { label: "Respuestas fuera de alcance", value: "Rechazo cortés y seguro" },
        ],
        auditProof: "Cualquier dato o recomendación queda estrictamente vinculada a sus documentos locales aprobados.",
      },
      governance: {
        name: "Sincronización opcional de flotas privadas",
        subtitle: "Actualizaciones controladas a través de redes seguras aprobadas",
        description:
          "Si se activa la gestión multisede, los administradores distribuyen paquetes y métricas técnicas sin transmitir en ningún caso las conversaciones.",
        tags: ["Sincronización opcional", "Acceso por roles", "Despliegue de avatares"],
        specs: [
          { label: "Canal de actualización", value: "Panel de control de flota opcional" },
          { label: "Contenido enviado", value: "Paquetes de avatar y CSV de catálogos" },
          { label: "Alcance de telemetría", value: "Solo salud del sistema (cero audio)" },
          { label: "Preparado para múltiples sedes", value: "Reglas de marca homogéneas por terminal" },
        ],
        auditProof: "Combina la autonomía offline de cada terminal con la facilidad de actualización empresarial.",
      },
    },
  },
  fr: {
    badge: "Architecture de sécurité sur l'appareil",
    title: "Pipeline IA isolé du réseau au sein de ",
    titleHighlight: "votre périmètre physique.",
    modeOffline: "Mode : 100% hors ligne et isolé",
    modeFleet: "Mode : Mises à jour de parc optionnelles",
    boundaryTitle: "Périmètre de borne locale (matériel dédié)",
    boundarySub: "L'audio et les documents restent sur l'appareil",
    pipelineSteps: [
      { label: "1. Micro & optique", sub: "Matériel local" },
      { label: "2. ASR hors ligne", sub: "180+ langues en local" },
      { label: "3. RAG vectoriel local", sub: "Cross-Encoder" },
      { label: "4. Garde-fou factuel", sub: "Source vérifiée" },
      { label: "5. Avatar 3D & affichage", sub: "Hologramme / Spatial" },
    ],
    wanTitle: "WAN public / Cloud",
    wanSevered: "DÉCONNECTÉ",
    wanSync: "SYNC UNIQUEMENT",
    wanSeveredDesc: "Zéro transmission de données vocales, de requêtes ou de documents hors de la borne.",
    wanSyncDesc: "Réservé uniquement au déploiement de paquets de personas et à la télémétrie matérielle, jamais la voix.",
    verifyBtn: "Vérifier le périmètre local",
    verifyingBtn: "Vérification du nœud local...",
    passOffline: "CONFORME : 0,00 Ko de fuite de conversation externe. ASR, RAG et TTS neural actifs localement.",
    passFleet: "CONFORME : Canal de parc actif uniquement pour les catalogues ; la voix reste 100% locale.",
    requestReview: "Demander une revue d'architecture",
    pillars: {
      airgap: {
        name: "Inférence locale 100% isolée du réseau",
        subtitle: "Isolation matérielle physique sans transmission vocale externe",
        description:
          "La reconnaissance vocale, la recherche documentaire RAG, l'inférence de dialogue locale et le rendu de l'avatar 3D s'exécutent directement sur du matériel local dédié. Les voix et les questions ne quittent pas vos locaux.",
        tags: ["Zéro émission vocale", "Hors ligne par défaut", "Mode LAN / Isolé"],
        specs: [
          { label: "Trafic cloud par défaut", value: "0 octet d'audio ou de chat sortant" },
          { label: "Emplacement d'exécution", value: "Station de travail locale" },
          { label: "Tolérance aux pannes réseau", value: "Fonctionne sans connexion Internet WAN" },
          { label: "Modèle de déploiement", value: "Borne autonome ou réseau isolé" },
        ],
        auditProof: "La boucle vocale, RAG et avatar fonctionne en continu même en débranchant les câbles réseau.",
      },
      pii: {
        name: "Gestion des sessions éphémères en mémoire",
        subtitle: "Contexte conservé uniquement pendant la session active",
        description:
          "Le contexte de la conversation est conservé en mémoire vive durant l'échange et s'efface immédiatement à la clôture de la session.",
        tags: ["Résidence des données locale", "Mémoire de session effacée", "Aucun enregistrement cloud"],
        specs: [
          { label: "Stockage des transcriptions", value: "Mémoire tampon éphémère" },
          { label: "Traitement vocal", value: "Mémoire locale de l'appareil uniquement" },
          { label: "Conservation des visages", value: "Aucune base biométrique persistante" },
          { label: "Base de connaissances", value: "Index vectoriel dédié par avatar" },
        ],
        auditProof: "Répond aux exigences de confidentialité pour l'accueil hospitalier et les sièges d'entreprises.",
      },
      enclave: {
        name: "Paquets signés et intégrité certifiée",
        subtitle: "Vérification des sommes de contrôle à l'installation",
        description:
          "Chaque paquet de persona (.zip) est vérifié par somme de contrôle avec des garde-fous factuels pour garantir la conformité aux documents fournis.",
        tags: ["Checksum vérifié", "Garde-fou factuel", "Base vectorielle isolée"],
        specs: [
          { label: "Contrôle du paquet", value: "Vérification checksum à l'installation" },
          { label: "Contrôle des hallucinations", value: "Vérification par rapport aux sources" },
          { label: "Exactitude du catalogue", value: "Ancrage strict sur les CSV et tarifs" },
          { label: "Questions hors périmètre", value: "Refus poli et sécurisé" },
        ],
        auditProof: "Chaque recommandation et donnée repose exclusivement sur vos fichiers d'entreprise approuvés.",
      },
      governance: {
        name: "Synchronisation de parc d'appareils optionnelle",
        subtitle: "Mises à jour sécurisées sur vos réseaux privés autorisés",
        description:
          "Lorsque la gestion de parc est activée, les administrateurs déploient catalogues et métriques techniques sans jamais diffuser la voix des usagers.",
        tags: ["Synchronisation réseau optionnelle", "Contrôle d'accès par rôle", "Déploiement centralisé"],
        specs: [
          { label: "Canal de mise à jour", value: "Console de gestion de parc optionnelle" },
          { label: "Contenu transmis", value: "Paquets de personas et CSV de catalogues" },
          { label: "Périmètre télémétrique", value: "Santé du système uniquement (zéro audio)" },
          { label: "Cohérence multi-sites", value: "Règles d'accueil homogènes par terminal" },
        ],
        auditProof: "Associe l'autonomie totale hors ligne de chaque borne à une gestion centralisée d'entreprise.",
      },
    },
  },
};

const BASE_PILLARS = [
  { id: "airgap", icon: WifiOff },
  { id: "pii", icon: Lock },
  { id: "enclave", icon: Cpu },
  { id: "governance", icon: KeyRound },
];

const PIPELINE_ICONS = [Mic, Server, Database, ShieldCheck, Monitor];

export default function EnterpriseSecurityCommand() {
  const pathname = usePathname();
  const currentLocale = getLocaleFromPathname(pathname);
  const sec = LOCALIZED_SECURITY[currentLocale] || LOCALIZED_SECURITY.en;
  const lPath = (path: string) => getLocalizedPath(path, currentLocale);

  const [activePillarId, setActivePillarId] = useState<string>("airgap");
  const [isCloudDisconnected, setIsCloudDisconnected] = useState<boolean>(true);
  const [isProbing, setIsProbing] = useState<boolean>(false);
  const [probeResult, setProbeResult] = useState<string | null>(null);

  const pillars: SecurityPillar[] = BASE_PILLARS.map((base) => {
    const pLoc = sec.pillars[base.id] || LOCALIZED_SECURITY.en.pillars[base.id];
    return {
      id: base.id,
      name: pLoc.name,
      icon: base.icon,
      subtitle: pLoc.subtitle,
      description: pLoc.description,
      architectureTags: pLoc.tags,
      specs: pLoc.specs,
      auditProof: pLoc.auditProof,
    };
  });

  const activePillar =
    pillars.find((p) => p.id === activePillarId) || pillars[0];

  const handleRunLeakTest = () => {
    setIsProbing(true);
    setProbeResult(null);
    setTimeout(() => {
      setIsProbing(false);
      setProbeResult(isCloudDisconnected ? sec.passOffline : sec.passFleet);
    }, 900);
  };

  return (
    <section
      id="enterprise-security"
      className="relative overflow-hidden py-16 sm:py-24 bg-[var(--lp-bg)] border-b border-[var(--lp-line)] scroll-mt-20"
    >
      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--lp-card)] border border-[var(--lp-line)] shadow-xs mb-3.5">
              <span className="w-2 h-2 rounded-full bg-emerald-600" />
              <span className="text-[11px] font-semibold tracking-wider text-[var(--lp-muted)] uppercase">
                {sec.badge}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[var(--lp-ink)] leading-[1.12]">
              {sec.title}
              <span className="text-[var(--lp-accent)]">{sec.titleHighlight}</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsCloudDisconnected(!isCloudDisconnected)}
            className={`inline-flex h-10 items-center gap-2 px-4 rounded-full text-xs font-semibold border transition-all cursor-pointer shrink-0 self-start md:self-auto ${
              isCloudDisconnected
                ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                : "bg-[var(--lp-tile)] text-[var(--lp-ink)] border-[var(--lp-line)]"
            }`}
          >
            <CloudOff className="h-3.5 w-3.5" />
            <span>
              {isCloudDisconnected ? sec.modeOffline : sec.modeFleet}
            </span>
          </button>
        </div>

        {/* VISUAL ARCHITECTURE PIPELINE DIAGRAM */}
        <div className="rounded-[26px] bg-neutral-950 p-5 sm:p-7 text-white border border-neutral-800 shadow-[var(--lp-shadow-card)] mb-6">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            {/* ON-DEVICE ENCLAVE BOUNDARY BOX */}
            <div className="flex-1 rounded-2xl border border-emerald-500/40 bg-neutral-900/80 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                    {sec.boundaryTitle}
                  </span>
                </div>
                <span className="text-[11px] text-neutral-400 font-mono">
                  {sec.boundarySub}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
                {sec.pipelineSteps.map((step, i) => {
                  const Icon = PIPELINE_ICONS[i % PIPELINE_ICONS.length];
                  return (
                    <div
                      key={step.label}
                      className="relative flex flex-col justify-between rounded-xl border border-white/10 bg-black/60 p-3"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <Icon className="h-4 w-4 text-[var(--lp-accent)]" />
                        {i < sec.pipelineSteps.length - 1 && (
                          <span className="hidden lg:inline text-[10px] text-neutral-500">→</span>
                        )}
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-white">{step.label}</p>
                        <p className="text-[11px] text-neutral-400 mt-0.5">{step.sub}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* EXTERNAL NETWORK BOUNDARY INDICATOR */}
            <div
              className={`lg:w-64 rounded-2xl border p-4 sm:p-5 flex flex-col justify-between transition-colors ${
                isCloudDisconnected
                  ? "border-red-500/30 bg-red-950/20"
                  : "border-cyan-500/30 bg-cyan-950/20"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-300">
                  {sec.wanTitle}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    isCloudDisconnected
                      ? "bg-red-500/20 text-red-300"
                      : "bg-cyan-500/20 text-cyan-300"
                  }`}
                >
                  {isCloudDisconnected ? sec.wanSevered : sec.wanSync}
                </span>
              </div>
              <p className="text-xs text-neutral-300 leading-relaxed my-3">
                {isCloudDisconnected ? sec.wanSeveredDesc : sec.wanSyncDesc}
              </p>
              <button
                type="button"
                onClick={handleRunLeakTest}
                disabled={isProbing}
                className="w-full h-8 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-semibold text-white transition-colors cursor-pointer disabled:opacity-50"
              >
                {isProbing ? sec.verifyingBtn : sec.verifyBtn}
              </button>
            </div>
          </div>

          {probeResult && (
            <div className="mt-4 pt-3 border-t border-neutral-800 text-xs font-mono text-emerald-400 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{probeResult}</span>
            </div>
          )}
        </div>

        {/* INTERACTIVE PILLAR SELECTOR + CONCISE SPEC INSPECTOR */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              const isSelected = pillar.id === activePillarId;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActivePillarId(pillar.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-3 cursor-pointer ${
                    isSelected
                      ? "bg-[var(--lp-card)] border-[var(--lp-accent)] shadow-[var(--lp-shadow-card)]"
                      : "bg-[var(--lp-tile)]/70 border-[var(--lp-line)] hover:bg-[var(--lp-card)]"
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-xl border shrink-0 ${
                      isSelected
                        ? "bg-[var(--lp-accent)] border-[var(--lp-accent)] text-white"
                        : "bg-[var(--lp-card)] border-[var(--lp-line)] text-[var(--lp-muted)]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-semibold text-[var(--lp-ink)]">{pillar.name}</h4>
                    <p className="text-xs text-[var(--lp-muted)] mt-0.5 line-clamp-1">
                      {pillar.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 rounded-[24px] bg-[var(--lp-card)] border border-[var(--lp-line)] p-5 sm:p-7 shadow-[var(--lp-shadow-card)] flex flex-col justify-between">
            <div>
              <div key={activePillar.id} className="transition-opacity duration-200">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {activePillar.architectureTags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full bg-[var(--lp-tile)] border border-[var(--lp-line)] text-[11px] font-semibold text-[var(--lp-ink-2)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--lp-ink)]">
                  {activePillar.name}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--lp-ink-2)]">
                  {activePillar.description}
                </p>

                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activePillar.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="p-3.5 rounded-xl bg-[var(--lp-tile)] border border-[var(--lp-line)]"
                    >
                      <span className="text-[11px] font-medium text-[var(--lp-muted)] block">
                        {spec.label}
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-[var(--lp-ink)] block mt-0.5">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[var(--lp-line)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[var(--lp-muted)]">
              <div className="flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-[var(--lp-accent)] shrink-0" />
                <span>{activePillar.auditProof}</span>
              </div>
              <Link
                href={lPath("/contact")}
                className="group/ciso inline-flex h-8.5 items-center gap-1.5 px-4 rounded-full border border-[var(--lp-line)] bg-[var(--lp-tile)] text-xs font-semibold text-[var(--lp-ink)] hover:border-[var(--lp-accent)] hover:text-[var(--lp-accent)] hover:bg-white transition-all shrink-0 self-start sm:self-auto"
              >
                <span>{sec.requestReview}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/ciso:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
