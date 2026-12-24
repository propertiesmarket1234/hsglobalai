"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getDictionary } from "@/i18n/getDictionary";
import { Locale, nonDefaultLocales, getLocalizedPath, getLocaleFromPathname } from "@/i18n/config";
import { pushLeadPersistedEvent } from "@/lib/analytics";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Download,
  MapPin,
  Building2,
  Phone,
  Clock,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  FileText,
  ShieldCheck,
  Copy,
  Check,
  Navigation,
  AlertCircle,
  Loader2,
  X,
} from "lucide-react";

export interface SheetItem {
  title: string;
  filename: string;
  lang?: string;
}

const dataSheetsAndPriceList: SheetItem[] = [
  { title: "86 Inch HOLOGRAM BOX DATA SHEET", filename: "86_Inch_Hologram_Box_Data_Sheet.pdf" },
  { title: "Hologram Box With Software Specification Sheet", filename: "Hologram_Box_Software_Data_Sheet.pdf" },
  { title: "Hologram Box Product Comparison Sheet", filename: "Hologram_Box_Product_Comparison_Sheet.pdf" },
  { title: "OEM License Specification Sheet", filename: "OEM_License_Data_Sheet_ZH.pdf", lang: "Chinese" },
  { title: "86 Inch SPATIAL DISPLAY Data Sheet", filename: "86_Inch_Spatial_Display_Data_Sheet.pdf" },
  { title: "32 Inch SPATIAL DISPLAY Data Sheet", filename: "32_Inch_Spatial_Display_Data_Sheet.pdf" },
  { title: "43 Inch LED Display Data Sheet", filename: "43_Inch_LED_Display_Data_Sheet.pdf" },
  { title: "DIHUAVA Product Brochure 2026 JUN", filename: "Dihuava_Product_Brochure_2026_JUN.pdf" },
  { title: "AI Digital Human Software Guide", filename: "AI_Digital_Human_Software_Intro_2026_JUN_Bilingual.pdf", lang: "Bilingual" },
  { title: "Spatial Display Engineering Sheet", filename: "Spatial_Display_Data_Sheet_ZH.pdf", lang: "Chinese" },
  { title: "HS International Business Profile", filename: "HS_International_Business_Card.pdf" },
];

const dihuavaBrochures: SheetItem[] = [
  { title: "DIHUAVA Platform Brochure", filename: "Dihuava_Brochure_Overview.pdf" },
  { title: "DIHUAVA Digital Human Avatar Brochure", filename: "Dihuava_Digital_Human_Avatar_Product_Brochure.pdf" },
  { title: "HS Global AI Education Brochure", filename: "HS_Global_AI_Education_Brochure.pdf" },
];

const dihuavaTemplates: SheetItem[] = [
  { title: "Template For Commercial Partners", filename: "Dihuava_Template_For_Traders.pdf" },
  { title: "Enterprise Inquiry Template", filename: "Dihuava_General_Inquiry_Templates.pdf" },
  { title: "Hardware OEM Partner Template", filename: "Dihuava_Template_For_Hardware_Manufacturers.pdf" },
  { title: "System Integrator Deployment Template", filename: "Dihuava_Template_For_System_Integrators.pdf" },
];

export interface CountryCodeItem {
  code: string;
  country: string;
  iso: string;
}

const countryCodes: CountryCodeItem[] = [
  { code: "+65", country: "Singapore", iso: "SG" },
  { code: "+91", country: "India", iso: "IN" },
  { code: "+86", country: "China", iso: "CN" },
  { code: "+1", country: "United States / Canada", iso: "US" },
  { code: "+44", country: "United Kingdom", iso: "GB" },
  { code: "+971", country: "United Arab Emirates", iso: "AE" },
  { code: "+61", country: "Australia", iso: "AU" },
  { code: "+49", country: "Germany", iso: "DE" },
  { code: "+33", country: "France", iso: "FR" },
  { code: "+81", country: "Japan", iso: "JP" },
  { code: "+82", country: "South Korea", iso: "KR" },
];

export interface FacilityLocation {
  id: "singapore" | "india" | "china";
  country: string;
  city: string;
  label: string;
  shortTab: string;
  badge: string;
  companyName: string;
  rating?: string;
  category?: string;
  plusCode?: string;
  address: string;
  fullPostalAddress?: string;
  landmarkTransit: string;
  email?: string;
  phone?: string;
  hours?: string;
  facilitiesNote?: string;
  mapsSearchUrl: string;
  mapsEmbedUrl: string;
}

export const FACILITY_LOCATIONS: FacilityLocation[] = [
  {
    id: "singapore",
    country: "Singapore",
    city: "Singapore",
    label: "Singapore Global Headquarters",
    shortTab: "Singapore HQ",
    badge: "GLOBAL HEADQUARTERS",
    companyName: "HS GLOBAL SG PTE LTD",
    address: "60 Paya Lebar Road, #07-54, Paya Lebar Square, Singapore 409051",
    fullPostalAddress: "60 Paya Lebar Road, #07-54, Paya Lebar Square, Singapore 409051",
    landmarkTransit: "Direct internal lift access via Paya Lebar MRT (East-West EW8 / Circle Line CC9)",
    email: "sales@hsglobalai.com",
    hours: "Mon–Fri: 9:00 AM – 6:00 PM (SGT)",
    mapsSearchUrl: "https://www.google.com/maps/search/?api=1&query=60+Paya+Lebar+Road,+%2307-54,+Paya+Lebar+Square,+Singapore+409051",
    mapsEmbedUrl: "https://maps.google.com/maps?q=60+Paya+Lebar+Road,+%2307-54,+Paya+Lebar+Square,+Singapore+409051&t=&z=17&ie=UTF8&iwloc=&output=embed",
  },
  {
    id: "india",
    country: "India",
    city: "Vijayawada",
    label: "India Engineering Center",
    shortTab: "India",
    badge: "INDIA ENGINEERING CENTER",
    companyName: "HS GLOBAL SG PTE LTD(INDIA)",
    rating: "5.0 ★★★★★ (3 Google Reviews)",
    category: "Software company",
    plusCode: "GMHC+QC Kanuru, Andhra Pradesh",
    address: "Vijayawada, Andhra Pradesh, India",
    fullPostalAddress: "49-4-1, 17/3E, Prasanth Colony, 1st line, Gunadala, Kanuru, Andhra Pradesh 520004",
    landmarkTransit: "Kanuru / Gunadala Innovation Corridor · Plus Code: GMHC+QC",
    phone: "+91 84649 77333",
    hours: "Mon–Sat: 9:30 AM – 6:30 PM (IST)",
    mapsSearchUrl: "https://www.google.com/maps/place/HS+GLOBAL+SG+PTE+LTD(INDIA)/@16.5294115,80.6710744,17z/data=!4m6!3m5!1s0x3a35e5b4fd9dfb2d:0xa85104746b554b94!8m2!3d16.5294115!4d80.6710744!16s%2Fg%2F11x82y6fb3",
    mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3825.267!2d80.6710744!3d16.5294115!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35e5b4fd9dfb2d%3A0xa85104746b554b94!2sHS%20GLOBAL%20SG%20PTE%20LTD(INDIA)!5e0!3m2!1sen!2sin!4v1729148000000!5m2!1sen!2sin",
  },
  {
    id: "china",
    country: "China",
    city: "Shenzhen",
    label: "China Hardware Lab",
    shortTab: "China",
    badge: "CHINA HARDWARE LAB",
    companyName: "HS GLOBAL AI CHINA",
    address: "Bao'an District, Shenzhen, China",
    fullPostalAddress: "Bao'an District, Shenzhen, Guangdong, China",
    landmarkTransit: "Shenzhen Bao'an International Tech & Display Manufacturing Corridor",
    facilitiesNote: "Optical Precision & Holographic Display Manufacturing Facility",
    mapsSearchUrl: "https://www.google.com/maps/search/?api=1&query=Bao'an+District,+Shenzhen,+China",
    mapsEmbedUrl: "https://maps.google.com/maps?q=Bao'an+District,+Shenzhen,+China&t=&z=14&ie=UTF8&iwloc=&output=embed",
  },
];

const LOCALIZED_CONTACT: Record<Locale, {
  heroBadge: string;
  heroTitle: string;
  heroTitleHighlight: string;
  heroDescription: string;
  tabContact: string;
  tabDownloads: string;
  presenceBadge: string;
  officesTitle: string;
  officesDescription: string;
  hqBadge: string;
  indiaBadge: string;
  chinaBadge: string;
  officialEmail: string;
  website: string;
  supportLine: string;
  officeHours: string;
  plusCode: string;
  facilities: string;
  facilitiesVal: string;
  viewOnMap: string;
  directions: string;
  formBadge: string;
  formTitle: string;
  formSubtitle: string;
  successTitle: string;
  successDesc: string;
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  phone: string;
  industry: string;
  industries: {
    retail: string;
    healthcare: string;
    defence: string;
    events: string;
    banking: string;
    corporate: string;
  };
  objectives: string;
  objectivesPlaceholder: string;
  submitBtn: string;
  submittingBtn: string;
  facilityLocationsBadge: string;
  openPin: string;
  exactAddress: string;
  openInMaps: string;
  copyAddress: string;
  addressCopied: string;
  downloadBadge: string;
  downloadTitle: string;
  commercialBadge: string;
  commercialTitle: string;
  downloadPdf: string;
  downloading: string;
  requestPdfByEmail: string;
  emailDeliveryBadge: string;
  directPdfBadge: string;
  submitAnother: string;
  requestingDocLabel: string;
  referenceLabel: string;
  queuedNotice: string;
  directSalesEmailLabel: string;
  validationSummary: string;
  errFirstName: string;
  errLastName: string;
  errEmail: string;
  errCompany: string;
  errPhone: string;
  errMessage: string;
  errGeneric: string;
  errNetwork: string;
  errRateLimited: string;
}> = {
  en: {
    heroBadge: "Enterprise Engagement & Engineering Pilots",
    heroTitle: "Start your digital human journey with ",
    heroTitleHighlight: "HS Global AI.",
    heroDescription: "Connect with our solution engineers in Singapore Global HQ, India, or China to schedule an on-premise pilot, download technical datasheets, or discuss enterprise fleet pricing.",
    tabContact: "Contact & Architecture Pilot",
    tabDownloads: "Download Spec Sheets (PDF)",
    presenceBadge: "Global Engineering Presence",
    officesTitle: "Our Global Headquarters",
    officesDescription: "HS Global AI serves clients globally with headquarters in Singapore, engineering development in India, and hardware R&D in China.",
    hqBadge: "GLOBAL HEADQUARTERS",
    indiaBadge: "INDIA ENGINEERING CENTER",
    chinaBadge: "CHINA HARDWARE LAB",
    officialEmail: "Official Email:",
    website: "Website:",
    supportLine: "Support Line:",
    officeHours: "Office Hours:",
    plusCode: "Plus Code:",
    facilities: "Facilities:",
    facilitiesVal: "Optical & Volumetric Display Assembly",
    viewOnMap: "View On Map ↓",
    directions: "Directions",
    formBadge: "Direct Architecture Pilot",
    formTitle: "Schedule a Consultation",
    formSubtitle: "Tell us about your physical space, domain, or digital human requirements. Our solutions team responds within 24 hours.",
    successTitle: "Inquiry Received",
    successDesc: "Thank you for contacting HS Global AI. An enterprise deployment specialist will reach out shortly.",
    firstName: "First Name *",
    lastName: "Last Name *",
    email: "Corporate Email *",
    company: "Company / Organization *",
    phone: "Phone Number",
    industry: "Target Industry / Domain",
    industries: {
      retail: "Retail & Luxury Stores",
      healthcare: "Hospitals & Healthcare Clinics",
      defence: "Defence & High-Security Facilities",
      events: "Events, Expos & Museums",
      banking: "Banking & Financial Services",
      corporate: "Corporate Lobbies & Headquarters",
    },
    objectives: "Project Objectives & Requirements *",
    objectivesPlaceholder: "Describe your target deployment setting (e.g. 5 retail stores, 86'' hologram box in reception, air-gapped requirement)...",
    submitBtn: "Submit Enterprise Pilot Request",
    submittingBtn: "Submitting Pilot Request...",
    facilityLocationsBadge: "Global Facility Locations",
    openPin: "Open Exact Pin",
    exactAddress: "Exact Company Address",
    openInMaps: "Open Exact Location in Google Maps",
    copyAddress: "Copy Full Address",
    addressCopied: "Address Copied to Clipboard!",
    downloadBadge: "Engineering Datasheets & Technical Specifications",
    downloadTitle: "Official Hardware & Platform Literature",
    commercialBadge: "DIHUAVA Brochures & Partner Templates",
    commercialTitle: "Commercial & Integration Kits",
    downloadPdf: "Download PDF",
    downloading: "Downloading...",
    requestPdfByEmail: "Request PDF by Email",
    emailDeliveryBadge: "Sent via Email",
    directPdfBadge: "Direct PDF",
    submitAnother: "Submit Another Inquiry",
    requestingDocLabel: "Requesting specification document:",
    referenceLabel: "Reference Code",
    queuedNotice: "Your inquiry is saved safely in our system, and email notification to our sales team is currently being processed.",
    directSalesEmailLabel: "Direct sales email:",
    validationSummary: "Please review the highlighted fields below and try again.",
    errFirstName: "First name is required.",
    errLastName: "Last name is required.",
    errEmail: "Please enter a valid corporate email address.",
    errCompany: "Company or organization name is required.",
    errPhone: "Please enter a valid phone number (at least 6 digits).",
    errMessage: "Please describe your project objectives or inquiry (at least 10 characters).",
    errGeneric: "We could not submit your inquiry right now. Please try again or email sales@hsglobalai.com directly.",
    errNetwork: "A network error prevented your inquiry from being sent. Please check your connection and try again, or email sales@hsglobalai.com directly.",
    errRateLimited: "Too many inquiries were submitted in a short period. Please wait a few minutes or email sales@hsglobalai.com directly.",
  },
  zh: {
    heroBadge: "企业合作与技术试点",
    heroTitle: "开启您的数字人之旅，携手 ",
    heroTitleHighlight: "HS Global AI。",
    heroDescription: "与我们在新加坡全球总部、印度或中国的解决方案工程师取得联系，预约现场端侧试点、索取技术规格表或咨询企业批量部署方案。",
    tabContact: "联系与架构试点",
    tabDownloads: "下载规格表 (PDF)",
    presenceBadge: "全球工程实力",
    officesTitle: "我们的全球办事处",
    officesDescription: "HS Global AI 在新加坡设立全球总部，在印度设立工程中心，在中国设立硬件研发实验室，为全球客户提供专业服务。",
    hqBadge: "全球总部",
    indiaBadge: "印度工程中心",
    chinaBadge: "中国硬件实验室",
    officialEmail: "官方邮箱:",
    website: "官方网站:",
    supportLine: "支持热线:",
    officeHours: "工作时间:",
    plusCode: "Google Plus Code:",
    facilities: "设施与职能:",
    facilitiesVal: "光学与全息显示制造中心",
    viewOnMap: "在地图上查看 ↓",
    directions: "路线导航",
    formBadge: "直接技术咨询",
    formTitle: "预约咨询与试点",
    formSubtitle: "请描述您的应用场景、所属行业或数字人需求。我们的技术团队将在 24 小时内回复。",
    successTitle: "咨询信息已提交",
    successDesc: "感谢您联系 HS Global AI。企业部署专员将尽快与您沟通。",
    firstName: "名字 *",
    lastName: "姓氏 *",
    email: "企业邮箱 *",
    company: "公司 / 机构 *",
    phone: "联系电话",
    industry: "目标行业 / 领域",
    industries: {
      retail: "零售与奢品门店",
      healthcare: "医院与医疗诊所",
      defence: "国防与高安全级设施",
      events: "会展、文旅与博物馆",
      banking: "银行与金融服务",
      corporate: "企业大堂与总部",
    },
    objectives: "项目目标与具体需求 *",
    objectivesPlaceholder: "请描述您的目标部署环境（例如：5 家零售店、前台 86 英寸全息舱、端侧物理隔离要求）...",
    submitBtn: "提交企业试点申请",
    submittingBtn: "正在提交试点申请...",
    facilityLocationsBadge: "全球设施与据点",
    openPin: "查看精准坐标",
    exactAddress: "详细办公地址",
    openInMaps: "在 Google 地图打开位置",
    copyAddress: "复制完整地址",
    addressCopied: "地址已复制到剪贴板！",
    downloadBadge: "工程规格书与技术参数",
    downloadTitle: "官方硬件与平台文档",
    commercialBadge: "DIHUAVA 手册与合作模版",
    commercialTitle: "商业与系统集成套件",
    downloadPdf: "下载 PDF",
    downloading: "下载中...",
    requestPdfByEmail: "通过邮件获取 PDF",
    emailDeliveryBadge: "邮件发送",
    directPdfBadge: "直接下载 PDF",
    submitAnother: "提交另一条咨询",
    requestingDocLabel: "正在索取技术文档：",
    referenceLabel: "咨询编号",
    queuedNotice: "您的咨询已永久保存，系统正在自动向我们的销售团队发送通知。",
    directSalesEmailLabel: "官方销售邮箱：",
    validationSummary: "请检查下方高亮显示的字段后重试。",
    errFirstName: "请填写名字。",
    errLastName: "请填写姓氏。",
    errEmail: "请输入有效的企业邮箱地址。",
    errCompany: "请填写公司或机构名称。",
    errPhone: "请输入有效的联系电话（至少 6 位数字）。",
    errMessage: "请描述您的项目目标或咨询需求（至少 10 个字符）。",
    errGeneric: "暂时无法提交您的咨询，请稍后重试或直接发送邮件至 sales@hsglobalai.com。",
    errNetwork: "网络错误导致提交失败，请检查网络连接后重试，或直接发送邮件至 sales@hsglobalai.com。",
    errRateLimited: "短时间内提交次数过多，请稍候几分钟再试，或直接发送邮件至 sales@hsglobalai.com。",
  },
  ru: {
    heroBadge: "Корпоративное сотрудничество и пилотные проекты",
    heroTitle: "Начните путь в мир ИИ-аватаров с ",
    heroTitleHighlight: "HS Global AI.",
    heroDescription: "Свяжитесь с нашими инженерами в штаб-квартире в Сингапуре, Индии или Китае, чтобы заказать локальную демонстрацию, скачать спецификации или обсудить корпоративное внедрение.",
    tabContact: "Контакты и пилотный проект",
    tabDownloads: "Скачать спецификации (PDF)",
    presenceBadge: "Глобальное инженерное присутствие",
    officesTitle: "Наши международные офисы",
    officesDescription: "HS Global AI обслуживает корпоративных клиентов по всему миру со штаб-квартирой в Сингапуре, разработкой в Индии и аппаратными лабораториями в Китае.",
    hqBadge: "ГЛОБАЛЬНАЯ ШТАБ-КВАРТИРА",
    indiaBadge: "ИНЖЕНЕРНЫЙ ЦЕНТР В ИНДИИ",
    chinaBadge: "АППАРАТНАЯ ЛАБОРАТОРИЯ В КИТАЕ",
    officialEmail: "Официальный Email:",
    website: "Веб-сайт:",
    supportLine: "Линия поддержки:",
    officeHours: "Часы работы:",
    plusCode: "Код Plus Code:",
    facilities: "Возможности:",
    facilitiesVal: "Производство оптических и голографических систем",
    viewOnMap: "Смотреть на карте ↓",
    directions: "Маршрут",
    formBadge: "Прямой пилотный проект",
    formTitle: "Запланировать консультацию",
    formSubtitle: "Расскажите нам о вашем пространстве, отрасли или требованиях к цифровым людям. Наша команда ответит в течение 24 часов.",
    successTitle: "Запрос успешно принят",
    successDesc: "Спасибо за обращение в HS Global AI. Специалист по корпоративному внедрению свяжется с вами в ближайшее время.",
    firstName: "Имя *",
    lastName: "Фамилия *",
    email: "Корпоративный Email *",
    company: "Компания / Организация *",
    phone: "Номер телефона",
    industry: "Целевая отрасль",
    industries: {
      retail: "Ритейл и магазины роскоши",
      healthcare: "Больницы и медицинские центры",
      defence: "Оборонные и режимные объекты",
      events: "Выставки, форумы и музеи",
      banking: "Банки и финансовые услуги",
      corporate: "Корпоративные офисы и холлы",
    },
    objectives: "Цели и требования проекта *",
    objectivesPlaceholder: "Опишите желаемое развертывание (например, 5 розничных магазинов, 86-дюймовый голографический бокс на ресепшн, автономный режим без облака)...",
    submitBtn: "Отправить корпоративный запрос",
    submittingBtn: "Отправка запроса...",
    facilityLocationsBadge: "Глобальные локации и объекты",
    openPin: "Открыть точную точку",
    exactAddress: "Точный адрес офиса",
    openInMaps: "Открыть в Google Maps",
    copyAddress: "Скопировать полный адрес",
    addressCopied: "Адрес скопирован в буфер обмена!",
    downloadBadge: "Инженерные спецификации и технические данные",
    downloadTitle: "Официальная документация по оборудованию и ПО",
    commercialBadge: "Брошюры DIHUAVA и партнерские шаблоны",
    commercialTitle: "Коммерческие и интеграционные комплекты",
    downloadPdf: "Скачать PDF",
    downloading: "Загрузка...",
    requestPdfByEmail: "Запросить PDF по Email",
    emailDeliveryBadge: "Отправка на Email",
    directPdfBadge: "Прямой PDF",
    submitAnother: "Отправить еще один запрос",
    requestingDocLabel: "Запрашиваемый документ:",
    referenceLabel: "Номер обращения",
    queuedNotice: "Ваш запрос надежно сохранен и поставлен в очередь на немедленное уведомление отдела продаж.",
    directSalesEmailLabel: "Прямой email отдела продаж:",
    validationSummary: "Пожалуйста, проверьте выделенные поля ниже и попробуйте снова.",
    errFirstName: "Укажите имя.",
    errLastName: "Укажите фамилию.",
    errEmail: "Введите корректный корпоративный email.",
    errCompany: "Укажите название компании или организации.",
    errPhone: "Введите корректный номер телефона (минимум 6 цифр).",
    errMessage: "Опишите цели проекта или запрос (минимум 10 символов).",
    errGeneric: "Не удалось отправить запрос прямо сейчас. Попробуйте позже или напишите напрямую на sales@hsglobalai.com.",
    errNetwork: "Сетевая ошибка помешала отправке запроса. Проверьте подключение и повторите попытку или напишите на sales@hsglobalai.com.",
    errRateLimited: "Слишком много запросов за короткое время. Подождите несколько минут или напишите на sales@hsglobalai.com.",
  },
  es: {
    heroBadge: "Compromiso empresarial y pilotos técnicos",
    heroTitle: "Comience su viaje hacia humanos digitales con ",
    heroTitleHighlight: "HS Global AI.",
    heroDescription: "Conéctese con nuestros ingenieros de soluciones en Singapur, India o China para programar un piloto local, descargar fichas técnicas o consultar precios corporativos.",
    tabContact: "Contacto y piloto arquitectónico",
    tabDownloads: "Descargar fichas técnicas (PDF)",
    presenceBadge: "Presencia global de ingeniería",
    officesTitle: "Nuestras sedes internacionales",
    officesDescription: "HS Global AI atiende a clientes globales con sede central en Singapur, centro de desarrollo en India y laboratorio de hardware en China.",
    hqBadge: "SEDE GLOBAL",
    indiaBadge: "CENTRO DE INGENIERÍA EN INDIA",
    chinaBadge: "LABORATORIO DE HARDWARE EN CHINA",
    officialEmail: "Correo oficial:",
    website: "Sitio web:",
    supportLine: "Línea de soporte:",
    officeHours: "Horario de atención:",
    plusCode: "Código Plus Code:",
    facilities: "Instalaciones:",
    facilitiesVal: "Ensamblaje óptico y de pantallas holográficas",
    viewOnMap: "Ver en el mapa ↓",
    directions: "Cómo llegar",
    formBadge: "Piloto arquitectónico directo",
    formTitle: "Solicitar una consulta",
    formSubtitle: "Cuéntenos sobre su espacio físico, sector o requisitos de avatar interactivo. Nuestro equipo responderá en 24 horas.",
    successTitle: "Consulta recibida",
    successDesc: "Gracias por contactar a HS Global AI. Un especialista en implementación empresarial se comunicará con usted en breve.",
    firstName: "Nombre *",
    lastName: "Apellido *",
    email: "Correo corporativo *",
    company: "Empresa / Organización *",
    phone: "Teléfono de contacto",
    industry: "Sector / Industria objetivo",
    industries: {
      retail: "Tiendas minoristas y marcas de lujo",
      healthcare: "Hospitales y clínicas de salud",
      defence: "Defensa e instalaciones de alta seguridad",
      events: "Exposiciones, ferias y museos",
      banking: "Banca y servicios financieros",
      corporate: "Vestíbulos y sedes corporativas",
    },
    objectives: "Objetivos y requisitos del proyecto *",
    objectivesPlaceholder: "Describa su entorno de implementación (ej. 5 tiendas minoristas, caja holográfica de 86'' en recepción, modo sin conexión)...",
    submitBtn: "Enviar solicitud empresarial",
    submittingBtn: "Enviando solicitud...",
    facilityLocationsBadge: "Ubicaciones de instalaciones globales",
    openPin: "Abrir ubicación exacta",
    exactAddress: "Dirección oficial",
    openInMaps: "Abrir en Google Maps",
    copyAddress: "Copiar dirección completa",
    addressCopied: "¡Dirección copiada al portapapeles!",
    downloadBadge: "Fichas técnicas y especificaciones de ingeniería",
    downloadTitle: "Documentación oficial de hardware y plataforma",
    commercialBadge: "Folletos DIHUAVA y plantillas para socios",
    commercialTitle: "Kits comerciales y de integración",
    downloadPdf: "Descargar PDF",
    downloading: "Descargando...",
    requestPdfByEmail: "Solicitar PDF por correo",
    emailDeliveryBadge: "Envío por correo",
    directPdfBadge: "PDF directo",
    submitAnother: "Enviar otra consulta",
    requestingDocLabel: "Documento técnico solicitado:",
    referenceLabel: "Código de referencia",
    queuedNotice: "Su consulta ha sido guardada de forma segura y está en cola para notificar inmediatamente a nuestro equipo de ventas.",
    directSalesEmailLabel: "Correo directo de ventas:",
    validationSummary: "Por favor, revise los campos resaltados e inténtelo de nuevo.",
    errFirstName: "El nombre es obligatorio.",
    errLastName: "El apellido es obligatorio.",
    errEmail: "Introduzca un correo corporativo válido.",
    errCompany: "El nombre de la empresa u organización es obligatorio.",
    errPhone: "Introduzca un número de teléfono válido (al menos 6 dígitos).",
    errMessage: "Describa los objetivos del proyecto o su consulta (al menos 10 caracteres).",
    errGeneric: "No pudimos enviar su consulta en este momento. Inténtelo de nuevo o escriba directamente a sales@hsglobalai.com.",
    errNetwork: "Un error de red impidió enviar su consulta. Verifique su conexión e inténtelo de nuevo, o escriba a sales@hsglobalai.com.",
    errRateLimited: "Se han enviado demasiadas consultas en poco tiempo. Espere unos minutos o escriba directamente a sales@hsglobalai.com.",
  },
  fr: {
    heroBadge: "Engagement entreprise et projets pilotes",
    heroTitle: "Démarrez votre transition vers les humains virtuels avec ",
    heroTitleHighlight: "HS Global AI.",
    heroDescription: "Contactez nos ingénieurs à Singapour, en Inde ou en Chine pour planifier un pilote sur site, télécharger les fiches techniques ou discuter de déploiements d'entreprise.",
    tabContact: "Contact et pilote technique",
    tabDownloads: "Fiches techniques (PDF)",
    presenceBadge: "Présence mondiale en ingénierie",
    officesTitle: "Nos bureaux internationaux",
    officesDescription: "HS Global AI accompagne les entreprises du monde entier avec son siège à Singapour, son centre de développement en Inde et son laboratoire R&D en Chine.",
    hqBadge: "SIÈGE MONDIAL",
    indiaBadge: "CENTRE D'INGÉNIERIE EN INDE",
    chinaBadge: "LABORATOIRE MATÉRIEL EN CHINE",
    officialEmail: "E-mail officiel :",
    website: "Site web :",
    supportLine: "Ligne d'assistance :",
    officeHours: "Heures d'ouverture :",
    plusCode: "Code Plus Code :",
    facilities: "Infrastructures :",
    facilitiesVal: "Assemblage optique et d'affichages holographiques",
    viewOnMap: "Voir sur la carte ↓",
    directions: "Itinéraire",
    formBadge: "Pilote direct d'architecture",
    formTitle: "Planifier une consultation",
    formSubtitle: "Décrivez votre espace physique, votre domaine ou vos besoins en avatars virtuels. Notre équipe répond sous 24 heures.",
    successTitle: "Demande reçue",
    successDesc: "Merci d'avoir contacté HS Global AI. Un spécialiste du déploiement entreprise prendra contact très prochainement.",
    firstName: "Prénom *",
    lastName: "Nom *",
    email: "E-mail professionnel *",
    company: "Entreprise / Organisation *",
    phone: "Numéro de téléphone",
    industry: "Secteur d'activité cible",
    industries: {
      retail: "Commerce de luxe et points de vente",
      healthcare: "Hôpitaux et centres médicaux",
      defence: "Défense et installations ultra-sécurisées",
      events: "Salons, expositions et musées",
      banking: "Banque et services financiers",
      corporate: "Halls d'accueil et sièges d'entreprise",
    },
    objectives: "Objectifs et spécifications du projet *",
    objectivesPlaceholder: "Décrivez votre déploiement cible (ex. 5 boutiques de vente, vitrine holographique 86'' à l'accueil, exigence 100% hors-ligne)...",
    submitBtn: "Soumettre la demande de pilote",
    submittingBtn: "Envoi de la demande...",
    facilityLocationsBadge: "Sites et installations à travers le monde",
    openPin: "Voir le point exact",
    exactAddress: "Adresse précise de l'entreprise",
    openInMaps: "Ouvrir dans Google Maps",
    copyAddress: "Copier l'adresse complète",
    addressCopied: "Adresse copiée dans le presse-papier !",
    downloadBadge: "Fichas techniques et spécifications d'ingénierie",
    downloadTitle: "Documentation officielle matériel et plateforme",
    commercialBadge: "Brochures DIHUAVA et modèles partenaires",
    commercialTitle: "Kits commerciaux et d'intégration",
    downloadPdf: "Télécharger le PDF",
    downloading: "Téléchargement...",
    requestPdfByEmail: "Recevoir le PDF par e-mail",
    emailDeliveryBadge: "Envoi par e-mail",
    directPdfBadge: "PDF direct",
    submitAnother: "Envoyer une autre demande",
    requestingDocLabel: "Document technique demandé :",
    referenceLabel: "Code de référence",
    queuedNotice: "Votre demande a été enregistrée en toute sécurité et est en file d'attente pour notification immédiate à notre équipe commerciale.",
    directSalesEmailLabel: "E-mail commercial direct :",
    validationSummary: "Veuillez vérifier les champs surlignés ci-dessous et réessayer.",
    errFirstName: "Le prénom est requis.",
    errLastName: "Le nom est requis.",
    errEmail: "Veuillez saisir une adresse e-mail professionnelle valide.",
    errCompany: "Le nom de l'entreprise ou de l'organisation est requis.",
    errPhone: "Veuillez saisir un numéro de téléphone valide (au moins 6 chiffres).",
    errMessage: "Veuillez décrire les objectifs de votre projet ou votre demande (au moins 10 caractères).",
    errGeneric: "Nous n'avons pas pu envoyer votre demande pour le moment. Veuillez réessayer ou écrire directement à sales@hsglobalai.com.",
    errNetwork: "Une erreur réseau a empêché l'envoi de votre demande. Vérifiez votre connexion et réessayez, ou écrivez à sales@hsglobalai.com.",
    errRateLimited: "Trop de demandes ont été envoyées en peu de temps. Veuillez patienter quelques minutes ou écrire à sales@hsglobalai.com.",
  },
};

export default function ContactClient({
  defaultTab = "contact",
  availablePdfFilenames = [],
}: {
  defaultTab?: "contact" | "downloads";
  availablePdfFilenames?: string[];
} = {}) {
  const [activeTab, setActiveTab] = useState<"contact" | "downloads">(defaultTab);
  const [activeLocationMap, setActiveLocationMap] = useState<"singapore" | "india" | "china">("singapore");
  const [selectedCountryCode, setSelectedCountryCode] = useState("+65");
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [requestedDocument, setRequestedDocument] = useState<string | null>(null);

  const availablePdfSet = new Set(availablePdfFilenames);
  const activeFacility = FACILITY_LOCATIONS.find((f) => f.id === activeLocationMap) || FACILITY_LOCATIONS[0];

  const handleSelectAndScrollLocation = (locId: "singapore" | "india" | "china") => {
    setActiveLocationMap(locId);
    const element = document.getElementById("facility-locations");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleCopyAddress = (text: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2000);
    }
  };

  const initialFormState = {
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    phone: "",
    industry: "Retail",
    message: "",
  };

  const [formData, setFormData] = useState(initialFormState);
  const [honeypot, setHoneypot] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof typeof initialFormState, string>>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [referenceCode, setReferenceCode] = useState<string | null>(null);
  const [emailDeliveryStatus, setEmailDeliveryStatus] = useState<"sent" | "pending_retry" | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const isSubmittingRef = useRef(false);
  const formLoadedAtRef = useRef<number>(0);
  const idempotencyKeyRef = useRef<string>("");

  const generateDraftKey = () => {
    if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
      return crypto.randomUUID();
    }
    return `hsg_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 12)}`;
  };

  useEffect(() => {
    formLoadedAtRef.current = Date.now();
    idempotencyKeyRef.current = generateDraftKey();
  }, []);

  const pathname = usePathname();
  const currentLocale: Locale = getLocaleFromPathname(pathname);
  const t = LOCALIZED_CONTACT[currentLocale] || LOCALIZED_CONTACT.en;

  const updateField = <K extends keyof typeof initialFormState>(field: K, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const validateForm = () => {
    const errors: Partial<Record<keyof typeof initialFormState, string>> = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!formData.firstName.trim()) {
      errors.firstName = t.errFirstName;
    }
    if (!formData.lastName.trim()) {
      errors.lastName = t.errLastName;
    }
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errors.email = t.errEmail;
    }
    if (!formData.company.trim()) {
      errors.company = t.errCompany;
    }
    if (formData.phone.trim() && formData.phone.replace(/\D/g, "").length < 6) {
      errors.phone = t.errPhone;
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errors.message = t.errMessage;
    }

    return errors;
  };

  const readUtmParams = () => {
    if (typeof window === "undefined") {
      return {};
    }
    const params = new URLSearchParams(window.location.search);
    return {
      utmSource: params.get("utm_source") || undefined,
      utmMedium: params.get("utm_medium") || undefined,
      utmCampaign: params.get("utm_campaign") || undefined,
      utmTerm: params.get("utm_term") || undefined,
      utmContent: params.get("utm_content") || undefined,
    };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Prevent duplicate concurrent submissions (double-click / rapid Enter)
    if (isSubmittingRef.current || isSubmitting) {
      return;
    }

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setSubmitError(t.validationSummary);
      return;
    }

    if (!idempotencyKeyRef.current) {
      idempotencyKeyRef.current = generateDraftKey();
    }

    isSubmittingRef.current = true;
    setIsSubmitting(true);
    setSubmitError(null);
    setFieldErrors({});

    try {
      const fullName = `${formData.firstName.trim()} ${formData.lastName.trim()}`.trim();
      const submittedIndustry = formData.industry;
      const submittedDoc = requestedDocument || undefined;

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          name: fullName,
          email: formData.email.trim(),
          company: formData.company.trim(),
          countryCode: selectedCountryCode,
          phone: formData.phone.trim(),
          industry: submittedIndustry,
          message: formData.message.trim(),
          requestedDocument: submittedDoc,
          locale: currentLocale,
          sourcePath: pathname,
          referrer: typeof document !== "undefined" ? document.referrer || undefined : undefined,
          utm: readUtmParams(),
          idempotencyKey: idempotencyKeyRef.current,
          website: honeypot,
          formLoadedAt: formLoadedAtRef.current || undefined,
        }),
      });

      let data: {
        success?: boolean;
        persisted?: boolean;
        duplicate?: boolean;
        leadId?: string;
        referenceCode?: string;
        emailStatus?: "sent" | "pending_retry";
        code?: string;
        message?: string;
        error?: string;
      } = {};
      try {
        data = await response.json();
      } catch {
        data = {};
      }

      if (!response.ok || data.success !== true) {
        setSubmitted(false);
        setReferenceCode(null);
        setEmailDeliveryStatus(null);
        if (response.status === 429 || data.code === "RATE_LIMITED") {
          setSubmitError(t.errRateLimited);
        } else {
          setSubmitError(data.error || t.errGeneric);
        }
        return;
      }

      // Fire GA4/GTM generate_lead event STRICTLY after confirmed database persistence (non-duplicate)
      if (data.persisted === true && data.leadId && data.referenceCode) {
        if (!data.duplicate) {
          pushLeadPersistedEvent({
            leadId: data.leadId,
            referenceCode: data.referenceCode,
            formType: submittedDoc ? "document_request" : "contact_inquiry",
            industry: submittedIndustry,
            locale: currentLocale,
            pagePath: pathname,
            emailDeliveryStatus: data.emailStatus || "sent",
            requestedDocument: submittedDoc,
          });
        }
        setReferenceCode(data.referenceCode);
        setEmailDeliveryStatus(data.emailStatus || "sent");
      } else {
        setReferenceCode(null);
        setEmailDeliveryStatus(null);
      }

      setSuccessMessage(data.message || t.successDesc);
      setSubmitted(true);
      setFormData(initialFormState);
      setHoneypot("");
      setRequestedDocument(null);
      // Prepare fresh draft idempotency key for any future inquiry
      idempotencyKeyRef.current = generateDraftKey();
      formLoadedAtRef.current = Date.now();
    } catch {
      setSubmitted(false);
      setReferenceCode(null);
      setEmailDeliveryStatus(null);
      setSubmitError(t.errNetwork);
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const handleRequestDocument = (item: SheetItem) => {
    setRequestedDocument(item.title);
    setSubmitted(false);
    setSubmitError(null);
    setFormData((prev) => ({
      ...prev,
      message: `I would like to request the official technical specification document: "${item.title}" (${item.filename}). Please send the PDF to my work email.`,
    }));
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next.message;
      return next;
    });
    setActiveTab("contact");
    setTimeout(() => {
      const formElement = document.getElementById("inquiry-form");
      if (formElement) {
        formElement.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 80);
  };

  return (
    <main className="min-h-screen bg-[var(--lp-bg)] text-[var(--lp-ink)] selection:bg-[var(--lp-accent)] selection:text-white">
      <Header />

      {/* HERO SECTION: SWIPECRAFT STYLE */}
      <section className="relative px-4 pt-32 pb-16 sm:px-6 md:pt-40 md:pb-20 border-b border-[var(--lp-line)]">
        <div className="relative mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--lp-line)] bg-[var(--lp-tile)] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--lp-ink-2)] mb-6">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--lp-accent)] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--lp-accent)]" />
              </span>
              {t.heroBadge}
            </span>

            <h1 className="text-balance text-[40px] font-semibold leading-[1.04] tracking-[-0.04em] text-[var(--lp-ink)] sm:text-[54px] lg:text-[64px]">
              {t.heroTitle}
              <span className="text-[var(--lp-muted)]">
                {t.heroTitleHighlight}
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-[16px] leading-[1.65] text-[var(--lp-ink-2)] sm:text-[18px]">
              {t.heroDescription}
            </p>

            {/* TAB SELECTOR BUTTONS */}
            <div className="mt-8 inline-flex max-w-full flex-wrap sm:flex-nowrap items-center justify-center gap-1.5 sm:gap-2 rounded-2xl sm:rounded-full border border-[var(--lp-line)] bg-[var(--lp-card)] p-1.5 shadow-xs">
              <button
                type="button"
                onClick={() => setActiveTab("contact")}
                className={`relative inline-flex min-h-10 items-center justify-center gap-2 rounded-xl sm:rounded-full px-4 sm:px-5 py-2 text-xs font-bold uppercase tracking-wider transition-all active:scale-[0.98] cursor-pointer ${
                  activeTab === "contact"
                    ? "text-[var(--lp-ink)]"
                    : "text-[var(--lp-muted)] hover:text-[var(--lp-ink)]"
                }`}
              >
                {activeTab === "contact" && (
                  <motion.span
                    layoutId="contactTabIndicator"
                    className="absolute inset-0 rounded-xl sm:rounded-full bg-[var(--lp-tile)] shadow-xs"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[var(--lp-accent)]" />
                  <span>{t.tabContact}</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("downloads")}
                className={`relative inline-flex min-h-10 items-center justify-center gap-2 rounded-xl sm:rounded-full px-4 sm:px-5 py-2 text-xs font-bold uppercase tracking-wider transition-all active:scale-[0.98] cursor-pointer ${
                  activeTab === "downloads"
                    ? "text-[var(--lp-ink)]"
                    : "text-[var(--lp-muted)] hover:text-[var(--lp-ink)]"
                }`}
              >
                {activeTab === "downloads" && (
                  <motion.span
                    layoutId="contactTabIndicator"
                    className="absolute inset-0 rounded-xl sm:rounded-full bg-[var(--lp-tile)] shadow-xs"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  <Download className="h-3.5 w-3.5 shrink-0 text-[var(--lp-accent)]" />
                  <span>{t.tabDownloads}</span>
                </span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TAB CONTENT 1: CONTACT FORM & GLOBAL LOCATIONS */}
      {activeTab === "contact" && (
        <>
          <section className="relative px-4 py-20 sm:px-6 md:py-28 bg-[var(--lp-bg)]">
            <div className="mx-auto max-w-[1200px]">
              <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                {/* LEFT COLUMN: GLOBAL HEADQUARTERS & REGIONAL OFFICES */}
                <div className="lg:col-span-5 space-y-6">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-[var(--lp-accent-ink)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--lp-accent)]" />
                      {t.presenceBadge}
                    </span>
                    <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--lp-ink)] sm:text-3xl">
                      {t.officesTitle}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--lp-ink-2)]">
                      {t.officesDescription}
                    </p>
                  </div>

                  {/* SINGAPORE HEADQUARTERS CARD */}
                  <div
                    className={`rounded-[28px] border bg-[var(--lp-card)] p-7 shadow-[var(--lp-shadow-card)] transition-all ${
                      activeLocationMap === "singapore" ? "border-[var(--lp-accent)] ring-1 ring-[var(--lp-accent)]" : "border-[var(--lp-line)] hover:border-[var(--lp-line-strong)]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 rounded-full bg-[rgba(255,90,31,0.08)] px-3 py-1 text-xs font-bold text-[var(--lp-accent-ink)]">
                        <Building2 className="h-3.5 w-3.5 text-[var(--lp-accent)]" />
                        {t.hqBadge}
                      </span>
                      <span className="text-xs font-medium text-[var(--lp-muted)]">SINGAPORE</span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-[var(--lp-ink)]">HS GLOBAL SG PTE LTD</h3>
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=60+Paya+Lebar+Road,+%2307-54,+Paya+Lebar+Square,+Singapore+409051"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 block text-xs leading-5 text-[var(--lp-ink-2)] hover:text-[var(--lp-accent)] transition-colors group/addr"
                    >
                      <span className="underline decoration-dotted underline-offset-2">60 Paya Lebar Road, #07-54, Paya Lebar Square, Singapore 409051</span>
                      <ArrowUpRight className="inline-block h-3 w-3 ml-1 opacity-70 group-hover/addr:opacity-100" />
                    </a>

                    <div className="mt-4 space-y-2 border-t border-[var(--lp-line)] pt-3.5 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-[var(--lp-muted)]">{t.officialEmail}</span>
                        <a href="mailto:sales@hsglobalai.com" className="font-semibold text-[var(--lp-ink)] hover:text-[var(--lp-accent)]">
                          sales@hsglobalai.com
                        </a>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-[var(--lp-muted)]">{t.website}</span>
                        <span className="font-semibold text-[var(--lp-ink)]">hsglobalai.com</span>
                      </div>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-[var(--lp-line)] flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => handleSelectAndScrollLocation("singapore")}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--lp-accent)] hover:text-[var(--lp-accent-ink)] transition-colors cursor-pointer"
                      >
                        <MapPin className="h-3.5 w-3.5" />
                        <span>{t.viewOnMap}</span>
                      </button>
                      <a
                        href="https://www.google.com/maps/search/?api=1&query=60+Paya+Lebar+Road,+%2307-54,+Paya+Lebar+Square,+Singapore+409051"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--lp-muted)] hover:text-[var(--lp-ink)] transition-colors"
                      >
                        <span>{t.directions}</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>

                  {/* INDIA OFFICE CARD */}
                  <div
                    className={`rounded-[28px] border bg-[var(--lp-card)] p-7 shadow-[var(--lp-shadow-card)] transition-all ${
                      activeLocationMap === "india" ? "border-[var(--lp-accent)] ring-1 ring-[var(--lp-accent)]" : "border-[var(--lp-line)] hover:border-[var(--lp-line-strong)]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 rounded-full bg-[var(--lp-tile)] px-3 py-1 text-xs font-bold text-[var(--lp-ink)]">
                        <Building2 className="h-3.5 w-3.5 text-[var(--lp-accent)]" />
                        {t.indiaBadge}
                      </span>
                      <span className="text-xs font-medium text-[var(--lp-muted)]">ANDHRA PRADESH</span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-[var(--lp-ink)]">HS GLOBAL SG PTE LTD(INDIA)</h3>
                    <div className="mt-1 flex items-center gap-2 text-xs text-[var(--lp-muted)]">
                      <span className="inline-flex items-center gap-1 font-semibold text-amber-500">
                        ★ 5.0 (3)
                      </span>
                      <span>•</span>
                      <span>Software company</span>
                    </div>

                    <a
                      href="https://www.google.com/maps/place/HS+GLOBAL+SG+PTE+LTD(INDIA)/@16.5294115,80.6710744,17z/data=!4m6!3m5!1s0x3a35e5b4fd9dfb2d:0xa85104746b554b94!8m2!3d16.5294115!4d80.6710744!16s%2Fg%2F11x82y6fb3"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 block text-xs leading-5 text-[var(--lp-ink-2)] hover:text-[var(--lp-accent)] transition-colors group/addr"
                    >
                      <span className="underline decoration-dotted underline-offset-2">Vijayawada, Andhra Pradesh, India</span>
                      <ArrowUpRight className="inline-block h-3 w-3 ml-1 opacity-70 group-hover/addr:opacity-100" />
                    </a>

                    <div className="mt-4 space-y-2 border-t border-[var(--lp-line)] pt-3.5 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-[var(--lp-muted)]">{t.supportLine}</span>
                        <a href="tel:+918464977333" className="font-semibold text-[var(--lp-ink)] hover:text-[var(--lp-accent)]">
                          +91 84649 77333
                        </a>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-[var(--lp-muted)]">{t.officeHours}</span>
                        <span className="text-[var(--lp-ink)]">Mon–Sat: 9:30 AM – 6:30 PM (IST)</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-[var(--lp-muted)]">{t.plusCode}</span>
                        <span className="text-[var(--lp-ink)]">GMHC+QC Kanuru</span>
                      </div>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-[var(--lp-line)] flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => handleSelectAndScrollLocation("india")}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--lp-accent)] hover:text-[var(--lp-accent-ink)] transition-colors cursor-pointer"
                      >
                        <MapPin className="h-3.5 w-3.5" />
                        <span>{t.viewOnMap}</span>
                      </button>
                      <a
                        href="https://www.google.com/maps/place/HS+GLOBAL+SG+PTE+LTD(INDIA)/@16.5294115,80.6710744,17z/data=!4m6!3m5!1s0x3a35e5b4fd9dfb2d:0xa85104746b554b94!8m2!3d16.5294115!4d80.6710744!16s%2Fg%2F11x82y6fb3"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--lp-muted)] hover:text-[var(--lp-ink)] transition-colors"
                      >
                        <span>{t.directions}</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>

                  {/* CHINA OFFICE CARD */}
                  <div
                    className={`rounded-[28px] border bg-[var(--lp-card)] p-7 shadow-[var(--lp-shadow-card)] transition-all ${
                      activeLocationMap === "china" ? "border-[var(--lp-accent)] ring-1 ring-[var(--lp-accent)]" : "border-[var(--lp-line)] hover:border-[var(--lp-line-strong)]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 rounded-full bg-[var(--lp-tile)] px-3 py-1 text-xs font-bold text-[var(--lp-ink)]">
                        <Building2 className="h-3.5 w-3.5 text-[var(--lp-accent)]" />
                        {t.chinaBadge}
                      </span>
                      <span className="text-xs font-medium text-[var(--lp-muted)]">SHENZHEN</span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-[var(--lp-ink)]">HS GLOBAL AI CHINA</h3>
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=Bao'an+District,+Shenzhen,+China"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 block text-xs leading-5 text-[var(--lp-ink-2)] hover:text-[var(--lp-accent)] transition-colors group/addr"
                    >
                      <span className="underline decoration-dotted underline-offset-2">Bao&apos;an District, Shenzhen, China</span>
                      <ArrowUpRight className="inline-block h-3 w-3 ml-1 opacity-70 group-hover/addr:opacity-100" />
                    </a>

                    <div className="mt-4 border-t border-[var(--lp-line)] pt-3.5 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-[var(--lp-muted)]">{t.facilities}</span>
                        <span className="text-[var(--lp-ink)]">{t.facilitiesVal}</span>
                      </div>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-[var(--lp-line)] flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => handleSelectAndScrollLocation("china")}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--lp-accent)] hover:text-[var(--lp-accent-ink)] transition-colors cursor-pointer"
                      >
                        <MapPin className="h-3.5 w-3.5" />
                        <span>{t.viewOnMap}</span>
                      </button>
                      <a
                        href="https://www.google.com/maps/search/?api=1&query=Bao'an+District,+Shenzhen,+China"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[var(--lp-muted)] hover:text-[var(--lp-ink)] transition-colors"
                      >
                        <span>{t.directions}</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* RIGHT COLUMN: ENTERPRISE CONTACT & DEMO REQUEST FORM */}
                <div className="lg:col-span-7">
                  <div id="inquiry-form" className="rounded-[32px] border border-[var(--lp-line)] bg-[var(--lp-card)] p-8 sm:p-10 shadow-[var(--lp-shadow-card)]">
                    <div className="mb-8">
                      <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-[var(--lp-accent-ink)]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--lp-accent)]" />
                        {t.formBadge}
                      </span>
                      <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--lp-ink)] sm:text-3xl">
                        {t.formTitle}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--lp-ink-2)]">
                        {t.formSubtitle}
                      </p>
                    </div>

                    {submitted ? (
                      <div
                        role="status"
                        aria-live="polite"
                        className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-8 text-center"
                      >
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[rgba(22,163,74,0.12)] text-[#16a34a]">
                          <CheckCircle2 className="h-7 w-7" />
                        </div>
                        <h3 className="mt-4 text-xl font-bold text-[var(--lp-ink)]">
                          {t.successTitle}
                        </h3>
                        <p className="mt-2 text-sm text-[var(--lp-ink-2)] max-w-md mx-auto">
                          {successMessage || t.successDesc}
                        </p>
                        {referenceCode && (
                          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-1.5 text-xs font-semibold text-[var(--lp-ink)]">
                            <span className="text-[var(--lp-muted)]">{t.referenceLabel}:</span>
                            <span className="font-mono tracking-tight">{referenceCode}</span>
                          </div>
                        )}
                        {emailDeliveryStatus === "pending_retry" && (
                          <div className="mt-4 mx-auto max-w-md rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900">
                            <p className="font-semibold">{t.queuedNotice}</p>
                            <p className="mt-1 text-amber-800">
                              {t.directSalesEmailLabel}{" "}
                              <a
                                href="mailto:sales@hsglobalai.com"
                                className="font-semibold underline hover:text-amber-950"
                              >
                                sales@hsglobalai.com
                              </a>
                            </p>
                          </div>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setSubmitted(false);
                            setSuccessMessage(null);
                            setSubmitError(null);
                            setReferenceCode(null);
                            setEmailDeliveryStatus(null);
                            idempotencyKeyRef.current = generateDraftKey();
                            formLoadedAtRef.current = Date.now();
                          }}
                          className="mt-6 inline-flex h-10 items-center justify-center rounded-full border border-[var(--lp-line)] bg-white px-5 text-xs font-semibold text-[var(--lp-ink)] hover:bg-[var(--lp-tile)] transition-colors cursor-pointer"
                        >
                          {t.submitAnother}
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} noValidate className="space-y-4">
                        {/* Off-screen honeypot field for automated spam filtering (invisible to users) */}
                        <div className="sr-only" aria-hidden="true">
                          <label htmlFor="contact-website">Website</label>
                          <input
                            id="contact-website"
                            name="website"
                            type="text"
                            tabIndex={-1}
                            autoComplete="off"
                            value={honeypot}
                            onChange={(e) => setHoneypot(e.target.value)}
                          />
                        </div>
                        {requestedDocument && (
                          <div className="flex items-start justify-between gap-3 rounded-xl border border-[rgba(255,90,31,0.25)] bg-[rgba(255,90,31,0.06)] px-4 py-3 text-xs text-[var(--lp-ink)]">
                            <div className="flex items-start gap-2">
                              <FileText className="h-4 w-4 text-[var(--lp-accent)] shrink-0 mt-0.5" />
                              <div>
                                <span className="font-semibold text-[var(--lp-accent-ink)]">
                                  {t.requestingDocLabel}{" "}
                                </span>
                                <span className="font-semibold">{requestedDocument}</span>
                              </div>
                            </div>
                            <button
                              type="button"
                              aria-label="Clear requested document"
                              onClick={() => setRequestedDocument(null)}
                              className="text-[var(--lp-muted)] hover:text-[var(--lp-ink)] cursor-pointer"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        )}

                        {submitError && (
                          <div
                            role="alert"
                            aria-live="assertive"
                            className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3.5 text-sm text-red-900"
                          >
                            <AlertCircle className="h-4 w-4 text-red-600 shrink-0 mt-0.5" />
                            <div className="space-y-1">
                              <p className="font-medium leading-snug">{submitError}</p>
                              <p className="text-xs text-red-700">
                                {t.directSalesEmailLabel}{" "}
                                <a
                                  href="mailto:sales@hsglobalai.com"
                                  className="font-semibold underline hover:text-red-950"
                                >
                                  sales@hsglobalai.com
                                </a>
                              </p>
                            </div>
                          </div>
                        )}

                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label htmlFor="contact-firstName" className="block text-xs font-semibold text-[var(--lp-ink)] uppercase tracking-wider mb-1.5">
                              {t.firstName}
                            </label>
                            <input
                              id="contact-firstName"
                              name="firstName"
                              required
                              type="text"
                              autoComplete="given-name"
                              aria-invalid={Boolean(fieldErrors.firstName)}
                              value={formData.firstName}
                              onChange={(e) => updateField("firstName", e.target.value)}
                              placeholder="Elena"
                              className={`w-full rounded-xl border bg-[var(--lp-tile)] px-4 py-3 text-sm text-[var(--lp-ink)] placeholder-[var(--lp-muted)] focus:outline-none ${
                                fieldErrors.firstName
                                  ? "border-red-400 focus:border-red-500"
                                  : "border-[var(--lp-line)] focus:border-[var(--lp-accent)]"
                              }`}
                            />
                            {fieldErrors.firstName && (
                              <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.firstName}</p>
                            )}
                          </div>

                          <div>
                            <label htmlFor="contact-lastName" className="block text-xs font-semibold text-[var(--lp-ink)] uppercase tracking-wider mb-1.5">
                              {t.lastName}
                            </label>
                            <input
                              id="contact-lastName"
                              name="lastName"
                              required
                              type="text"
                              autoComplete="family-name"
                              aria-invalid={Boolean(fieldErrors.lastName)}
                              value={formData.lastName}
                              onChange={(e) => updateField("lastName", e.target.value)}
                              placeholder="Vance"
                              className={`w-full rounded-xl border bg-[var(--lp-tile)] px-4 py-3 text-sm text-[var(--lp-ink)] placeholder-[var(--lp-muted)] focus:outline-none ${
                                fieldErrors.lastName
                                  ? "border-red-400 focus:border-red-500"
                                  : "border-[var(--lp-line)] focus:border-[var(--lp-accent)]"
                              }`}
                            />
                            {fieldErrors.lastName && (
                              <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.lastName}</p>
                            )}
                          </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <div>
                            <label htmlFor="contact-email" className="block text-xs font-semibold text-[var(--lp-ink)] uppercase tracking-wider mb-1.5">
                              {t.email}
                            </label>
                            <input
                              id="contact-email"
                              name="email"
                              required
                              type="email"
                              autoComplete="email"
                              aria-invalid={Boolean(fieldErrors.email)}
                              value={formData.email}
                              onChange={(e) => updateField("email", e.target.value)}
                              placeholder="elena@enterprise.com"
                              className={`w-full rounded-xl border bg-[var(--lp-tile)] px-4 py-3 text-sm text-[var(--lp-ink)] placeholder-[var(--lp-muted)] focus:outline-none ${
                                fieldErrors.email
                                  ? "border-red-400 focus:border-red-500"
                                  : "border-[var(--lp-line)] focus:border-[var(--lp-accent)]"
                              }`}
                            />
                            {fieldErrors.email && (
                              <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.email}</p>
                            )}
                          </div>

                          <div>
                            <label htmlFor="contact-company" className="block text-xs font-semibold text-[var(--lp-ink)] uppercase tracking-wider mb-1.5">
                              {t.company}
                            </label>
                            <input
                              id="contact-company"
                              name="company"
                              required
                              type="text"
                              autoComplete="organization"
                              aria-invalid={Boolean(fieldErrors.company)}
                              value={formData.company}
                              onChange={(e) => updateField("company", e.target.value)}
                              placeholder="Global Luxury Retail Group"
                              className={`w-full rounded-xl border bg-[var(--lp-tile)] px-4 py-3 text-sm text-[var(--lp-ink)] placeholder-[var(--lp-muted)] focus:outline-none ${
                                fieldErrors.company
                                  ? "border-red-400 focus:border-red-500"
                                  : "border-[var(--lp-line)] focus:border-[var(--lp-accent)]"
                              }`}
                            />
                            {fieldErrors.company && (
                              <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.company}</p>
                            )}
                          </div>
                        </div>

                        <div>
                          <label htmlFor="contact-phone" className="block text-xs font-semibold text-[var(--lp-ink)] uppercase tracking-wider mb-1.5">
                            {t.phone}
                          </label>
                          <div className="flex gap-2">
                            <select
                              aria-label="Country code"
                              value={selectedCountryCode}
                              onChange={(e) => setSelectedCountryCode(e.target.value)}
                              className="rounded-xl border border-[var(--lp-line)] bg-[var(--lp-tile)] px-3 py-3 text-sm text-[var(--lp-ink)] focus:border-[var(--lp-accent)] focus:outline-none"
                            >
                              {countryCodes.map((c) => (
                                <option key={c.country} value={c.code}>
                                  {c.iso} ({c.code})
                                </option>
                              ))}
                            </select>
                            <input
                              id="contact-phone"
                              name="phone"
                              type="tel"
                              autoComplete="tel-national"
                              aria-invalid={Boolean(fieldErrors.phone)}
                              value={formData.phone}
                              onChange={(e) => updateField("phone", e.target.value)}
                              placeholder="84649 77333"
                              className={`min-w-0 flex-1 rounded-xl border bg-[var(--lp-tile)] px-4 py-3 text-sm text-[var(--lp-ink)] placeholder-[var(--lp-muted)] focus:outline-none ${
                                fieldErrors.phone
                                  ? "border-red-400 focus:border-red-500"
                                  : "border-[var(--lp-line)] focus:border-[var(--lp-accent)]"
                              }`}
                            />
                          </div>
                          {fieldErrors.phone && (
                            <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.phone}</p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="contact-industry" className="block text-xs font-semibold text-[var(--lp-ink)] uppercase tracking-wider mb-1.5">
                            {t.industry}
                          </label>
                          <select
                            id="contact-industry"
                            name="industry"
                            value={formData.industry}
                            onChange={(e) => updateField("industry", e.target.value)}
                            className="w-full rounded-xl border border-[var(--lp-line)] bg-[var(--lp-tile)] px-4 py-3 text-sm text-[var(--lp-ink)] focus:border-[var(--lp-accent)] focus:outline-none"
                          >
                            <option value="Retail">{t.industries.retail}</option>
                            <option value="Healthcare">{t.industries.healthcare}</option>
                            <option value="Defence">{t.industries.defence}</option>
                            <option value="Events">{t.industries.events}</option>
                            <option value="Banking">{t.industries.banking}</option>
                            <option value="Corporate">{t.industries.corporate}</option>
                          </select>
                        </div>

                        <div>
                          <label htmlFor="contact-message" className="block text-xs font-semibold text-[var(--lp-ink)] uppercase tracking-wider mb-1.5">
                            {t.objectives}
                          </label>
                          <textarea
                            id="contact-message"
                            name="message"
                            required
                            rows={4}
                            aria-invalid={Boolean(fieldErrors.message)}
                            value={formData.message}
                            onChange={(e) => updateField("message", e.target.value)}
                            placeholder={t.objectivesPlaceholder}
                            className={`w-full rounded-xl border bg-[var(--lp-tile)] px-4 py-3 text-sm text-[var(--lp-ink)] placeholder-[var(--lp-muted)] focus:outline-none ${
                              fieldErrors.message
                                ? "border-red-400 focus:border-red-500"
                                : "border-[var(--lp-line)] focus:border-[var(--lp-accent)]"
                            }`}
                          />
                          {fieldErrors.message && (
                            <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.message}</p>
                          )}
                        </div>

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          aria-busy={isSubmitting}
                          className="w-full inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[var(--lp-ink)] px-6 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_1px_2px_rgba(17,17,19,0.24)] transition-all hover:bg-[#2A2A2F] active:scale-[0.98] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {isSubmitting ? (
                            <>
                              <Loader2 className="h-4 w-4 animate-spin" />
                              <span>{t.submittingBtn}</span>
                            </>
                          ) : (
                            <>
                              <span>{t.submitBtn}</span>
                              <ArrowRight className="h-4 w-4" />
                            </>
                          )}
                        </button>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* INTERACTIVE LOCATION MAPS SECTION */}
          <section id="facility-locations" className="px-4 py-16 sm:px-6 md:py-24 bg-[var(--lp-tile)] border-t border-[var(--lp-line)]">
            <div className="mx-auto max-w-[1200px]">
              {/* SECTION HEADER */}
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wider text-[var(--lp-accent-ink)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--lp-accent)]" />
                    {t.facilityLocationsBadge}
                  </span>
                  <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--lp-ink)] sm:text-3xl">
                    {activeFacility.label}
                  </h2>
                </div>

                <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
                  <div className="inline-flex rounded-full border border-[var(--lp-line)] bg-[var(--lp-card)] p-1 shadow-2xs">
                    {FACILITY_LOCATIONS.map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setActiveLocationMap(f.id)}
                        className={`inline-flex h-8 items-center justify-center rounded-full px-4 text-xs font-semibold transition-all active:scale-[0.98] cursor-pointer ${
                          activeLocationMap === f.id
                            ? "bg-[var(--lp-ink)] text-white shadow-xs"
                            : "text-[var(--lp-muted)] hover:text-[var(--lp-ink)]"
                        }`}
                      >
                        {f.shortTab}
                      </button>
                    ))}
                  </div>

                  <a
                    href={activeFacility.mapsSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 items-center justify-center gap-1.5 rounded-full border border-[var(--lp-line)] bg-[var(--lp-card)] px-4 text-xs font-semibold text-[var(--lp-ink)] hover:bg-[var(--lp-tile)] shadow-2xs transition-all active:scale-[0.98] cursor-pointer"
                  >
                    <span>{t.directions}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* INTEGRATED MAP & EXACT COMPANY LOCATION CARD GRID */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* MAP IFRAME CONTAINER */}
                <div className="lg:col-span-7 xl:col-span-8 relative overflow-hidden rounded-[28px] border border-[var(--lp-line)] bg-[var(--lp-card)] shadow-[var(--lp-shadow-card)] min-h-[380px] sm:min-h-[440px] lg:min-h-[500px]">
                  {/* FLOATING TOP-LEFT LOCATION BADGE OVER MAP */}
                  <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 pointer-events-none">
                    <div className="flex items-center gap-2 rounded-full border border-[var(--lp-line)] bg-white/95 px-3.5 py-1.5 shadow-sm backdrop-blur-md">
                      <span className="h-2 w-2 rounded-full bg-[var(--lp-accent)] animate-pulse" />
                      <span className="text-xs font-bold text-[var(--lp-ink)]">
                        {activeFacility.companyName}
                      </span>
                    </div>
                  </div>

                  {/* FLOATING TOP-RIGHT OPEN IN MAPS BUTTON */}
                  <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10">
                    <a
                      href={activeFacility.mapsSearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--lp-line)] bg-white/95 px-3 py-1.5 text-xs font-semibold text-[var(--lp-ink)] hover:text-[var(--lp-accent)] hover:border-[var(--lp-accent)] shadow-sm backdrop-blur-md transition-all active:scale-[0.98] cursor-pointer"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[var(--lp-accent)]" />
                      <span>{t.openPin}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>

                  <iframe
                    key={activeFacility.id}
                    title={`${activeFacility.companyName} Exact Location Map`}
                    src={activeFacility.mapsEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    className="w-full h-full min-h-[380px] sm:min-h-[440px] lg:min-h-[500px]"
                  />
                </div>

                {/* EXACT COMPANY LOCATION DETAIL CARD */}
                <div className="lg:col-span-5 xl:col-span-4 rounded-[28px] border border-[var(--lp-line)] bg-[var(--lp-card)] p-6 sm:p-7 shadow-[var(--lp-shadow-card)] flex flex-col justify-between">
                  <div>
                    {/* BADGE & CITY */}
                    <div className="flex items-center justify-between pb-4 border-b border-[var(--lp-line)]">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[rgba(255,90,31,0.08)] px-3 py-1 text-xs font-bold text-[var(--lp-accent-ink)]">
                        <Building2 className="h-3.5 w-3.5 text-[var(--lp-accent)]" />
                        {activeFacility.badge}
                      </span>
                      <span className="text-xs font-bold text-[var(--lp-muted)] uppercase">
                        {activeFacility.city}
                      </span>
                    </div>

                    {/* COMPANY TITLE */}
                    <h3 className="mt-5 text-xl font-bold tracking-tight text-[var(--lp-ink)]">
                      {activeFacility.companyName}
                    </h3>
                    {activeFacility.rating && (
                      <div className="mt-1.5 flex items-center gap-2 text-xs text-[var(--lp-muted)]">
                        <span className="inline-flex items-center gap-1 font-semibold text-amber-500">
                          {activeFacility.rating}
                        </span>
                        {activeFacility.category && (
                          <>
                            <span>•</span>
                            <span className="font-medium">{activeFacility.category}</span>
                          </>
                        )}
                      </div>
                    )}

                    {/* EXACT PHYSICAL ADDRESS BOX */}
                    <div className="mt-4 p-4 rounded-2xl bg-[var(--lp-tile)] border border-[var(--lp-line)]">
                      <div className="flex items-start gap-2.5">
                        <MapPin className="h-4 w-4 text-[var(--lp-accent)] shrink-0 mt-0.5" />
                        <div>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--lp-muted)] block">
                            {t.exactAddress}
                          </span>
                          <p className="mt-1 text-sm font-semibold text-[var(--lp-ink)] leading-snug">
                            {activeFacility.address}
                          </p>
                        </div>
                      </div>

                      {/* TRANSIT / LANDMARK DETAIL */}
                      <div className="mt-3.5 pt-3 border-t border-[var(--lp-line)] flex items-start gap-2 text-xs text-[var(--lp-ink-2)]">
                        <Navigation className="h-3.5 w-3.5 text-cyan-600 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{activeFacility.landmarkTransit}</span>
                      </div>
                    </div>

                    {/* FACILITY METRICS / CONTACT */}
                    <div className="mt-5 space-y-2.5 text-xs">
                      {activeFacility.plusCode && (
                        <div className="flex items-center justify-between py-1.5 border-b border-[var(--lp-line)]">
                          <span className="text-[var(--lp-muted)] font-medium">Google Plus Code:</span>
                          <span className="text-[var(--lp-ink)] font-semibold">{activeFacility.plusCode}</span>
                        </div>
                      )}
                      {activeFacility.email && (
                        <div className="flex items-center justify-between py-1.5 border-b border-[var(--lp-line)]">
                          <span className="text-[var(--lp-muted)] font-medium">Direct Inquiries:</span>
                          <a
                            href={`mailto:${activeFacility.email}`}
                            className="font-semibold text-[var(--lp-ink)] hover:text-[var(--lp-accent)] transition-colors"
                          >
                            {activeFacility.email}
                          </a>
                        </div>
                      )}
                      {activeFacility.phone && (
                        <div className="flex items-center justify-between py-1.5 border-b border-[var(--lp-line)]">
                          <span className="text-[var(--lp-muted)] font-medium">{t.supportLine}</span>
                          <a
                            href={`tel:${activeFacility.phone}`}
                            className="font-semibold text-[var(--lp-ink)] hover:text-[var(--lp-accent)] transition-colors"
                          >
                            {activeFacility.phone}
                          </a>
                        </div>
                      )}
                      {activeFacility.hours && (
                        <div className="flex items-center justify-between py-1.5 border-b border-[var(--lp-line)]">
                          <span className="text-[var(--lp-muted)] font-medium">{t.officeHours}</span>
                          <span className="text-[var(--lp-ink)] font-semibold">{activeFacility.hours}</span>
                        </div>
                      )}
                      {activeFacility.facilitiesNote && (
                        <div className="flex items-center justify-between py-1.5 border-b border-[var(--lp-line)]">
                          <span className="text-[var(--lp-muted)] font-medium">{t.facilities}</span>
                          <span className="text-[var(--lp-ink)] font-semibold">{activeFacility.facilitiesNote}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* BOTTOM ACTION BUTTONS */}
                  <div className="mt-6 pt-5 border-t border-[var(--lp-line)] space-y-2.5">
                    <a
                      href={activeFacility.mapsSearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full h-11 rounded-full bg-[var(--lp-ink)] text-white text-xs font-semibold hover:bg-[#2A2A2F] transition-all shadow-xs active:scale-[0.98] cursor-pointer"
                    >
                      <MapPin className="h-4 w-4 text-[var(--lp-accent)]" />
                      <span>{t.openInMaps}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopyAddress(activeFacility.fullPostalAddress || activeFacility.address)}
                      className="flex items-center justify-center gap-2 w-full h-9 rounded-full border border-[var(--lp-line)] bg-white text-xs font-medium text-[var(--lp-ink)] hover:bg-[var(--lp-tile)] transition-all active:scale-[0.98] cursor-pointer"
                    >
                      {copiedAddress ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          <span className="text-emerald-700 font-semibold">{t.addressCopied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-[var(--lp-muted)]" />
                          <span>{t.copyAddress}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* TAB CONTENT 2: DOWNLOAD CENTER */}
      {activeTab === "downloads" && (
        <section className="px-4 py-20 sm:px-6 md:py-28 bg-[var(--lp-bg)]">
          <div className="mx-auto max-w-[1200px] space-y-16">
            <div>
              <div className="text-center mb-10">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[rgba(255,90,31,0.08)] px-3.5 py-1 text-xs font-semibold text-[var(--lp-accent-ink)]">
                  <FileText className="h-3.5 w-3.5 text-[var(--lp-accent)]" />
                  {t.downloadBadge}
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--lp-ink)]">
                  {t.downloadTitle}
                </h2>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {dataSheetsAndPriceList.map((item) => {
                  const isAvailable = availablePdfSet.has(item.filename);
                  return (
                    <div
                      key={item.title}
                      className="flex flex-col justify-between rounded-[24px] border border-[var(--lp-line)] bg-[var(--lp-card)] p-6 shadow-[var(--lp-shadow-card)]"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5 mb-2">
                          {item.lang && (
                            <span className="rounded-full bg-[var(--lp-tile)] px-2.5 py-0.5 text-[10px] font-semibold text-[var(--lp-muted)] inline-block">
                              {item.lang} Edition
                            </span>
                          )}
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold inline-block ${
                              isAvailable
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-200/70"
                                : "bg-[var(--lp-tile)] text-[var(--lp-muted)]"
                            }`}
                          >
                            {isAvailable ? t.directPdfBadge : t.emailDeliveryBadge}
                          </span>
                        </div>
                        <h3 className="text-base font-semibold text-[var(--lp-ink)] leading-snug">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs text-[var(--lp-muted)] break-all">
                          {item.filename}
                        </p>
                      </div>

                      {isAvailable ? (
                        <a
                          href={`/downloads/${encodeURIComponent(item.filename)}`}
                          download={item.filename}
                          className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-full border border-[var(--lp-line)] bg-[var(--lp-tile)] px-5 text-xs font-semibold text-[var(--lp-ink)] hover:bg-[var(--lp-tile-2)] transition-all active:scale-[0.98]"
                        >
                          <Download className="h-3.5 w-3.5 text-[var(--lp-accent)]" />
                          <span>{t.downloadPdf}</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleRequestDocument(item)}
                          className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-full border border-[var(--lp-line)] bg-[var(--lp-tile)] px-5 text-xs font-semibold text-[var(--lp-ink)] hover:bg-[var(--lp-tile-2)] transition-all active:scale-[0.98] cursor-pointer"
                        >
                          <Mail className="h-3.5 w-3.5 text-[var(--lp-accent)]" />
                          <span>{t.requestPdfByEmail}</span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="text-center mb-10">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--lp-tile)] px-3.5 py-1 text-xs font-semibold text-[var(--lp-ink)]">
                  <Download className="h-3.5 w-3.5 text-[var(--lp-accent)]" />
                  {t.commercialBadge}
                </span>
                <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--lp-ink)]">
                  {t.commercialTitle}
                </h2>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {[...dihuavaBrochures, ...dihuavaTemplates].map((item) => {
                  const isAvailable = availablePdfSet.has(item.filename);
                  return (
                    <div
                      key={item.title}
                      className="flex flex-col justify-between rounded-[24px] border border-[var(--lp-line)] bg-[var(--lp-card)] p-6 shadow-[var(--lp-shadow-card)]"
                    >
                      <div>
                        <span
                          className={`mb-2 rounded-full px-2.5 py-0.5 text-[10px] font-semibold inline-block ${
                            isAvailable
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200/70"
                              : "bg-[var(--lp-tile)] text-[var(--lp-muted)]"
                          }`}
                        >
                          {isAvailable ? t.directPdfBadge : t.emailDeliveryBadge}
                        </span>
                        <h3 className="text-base font-semibold text-[var(--lp-ink)] leading-snug">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs text-[var(--lp-muted)] break-all">
                          {item.filename}
                        </p>
                      </div>

                      {isAvailable ? (
                        <a
                          href={`/downloads/${encodeURIComponent(item.filename)}`}
                          download={item.filename}
                          className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-full border border-[var(--lp-line)] bg-[var(--lp-tile)] px-5 text-xs font-semibold text-[var(--lp-ink)] hover:bg-[var(--lp-tile-2)] transition-all active:scale-[0.98]"
                        >
                          <Download className="h-3.5 w-3.5 text-[var(--lp-accent)]" />
                          <span>{t.downloadPdf}</span>
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleRequestDocument(item)}
                          className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-full border border-[var(--lp-line)] bg-[var(--lp-tile)] px-5 text-xs font-semibold text-[var(--lp-ink)] hover:bg-[var(--lp-tile-2)] transition-all active:scale-[0.98] cursor-pointer"
                        >
                          <Mail className="h-3.5 w-3.5 text-[var(--lp-accent)]" />
                          <span>{t.requestPdfByEmail}</span>
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </section>
      )}

      <CTA />
      <Footer />
    </main>
  );
}
