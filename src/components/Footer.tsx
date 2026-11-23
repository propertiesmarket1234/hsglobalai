"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Locale, getLocaleFromPathname, getLocalizedPath } from "@/i18n/config";
import { socialLinks } from "@/components/SocialLinks";

const LOCALIZED_FOOTER: Record<Locale, {
  description: string;
  hqLabel: string;
  indiaLabel: string;
  chinaLabel: string;
  productsHeader: string;
  dihuava: string;
  hologram: string;
  spatial: string;
  allProducts: string;
  domainsHeader: string;
  retail: string;
  healthcare: string;
  banking: string;
  corporate: string;
  tourism: string;
  education: string;
  companyHeader: string;
  about: string;
  events: string;
  contactSales: string;
  downloadCenter: string;
  resourcesHeader: string;
  blog: string;
  datasheets: string;
  faq: string;
  privacyAirgap: string;
  terms: string;
  refundPolicy: string;
  privacyPolicy: string;
  termsConditions: string;
  pilotInquiries: string;
  followUs: string;
  rightsReserved: string;
}> = {
  en: {
    description: "Enterprise AI digital humans, holographic concierge displays, and on-premise spatial intelligence for physical spaces.",
    hqLabel: "Singapore HQ:",
    indiaLabel: "India Office:",
    chinaLabel: "China Office:",
    productsHeader: "Products",
    dihuava: "AI Digital Human Software",
    hologram: "3D Hologram Box",
    spatial: "Spatial 3D Displays",
    allProducts: "All Products Overview →",
    domainsHeader: "Domains",
    retail: "Retail & Advertising",
    healthcare: "Healthcare & Hospital Navigation",
    banking: "Banking & Financial Services",
    corporate: "Corporate Services & HR",
    tourism: "Tourism & Exhibitions",
    education: "Education & Training",
    companyHeader: "Company",
    about: "About HS Global",
    events: "Events & Exhibitions",
    contactSales: "Contact Sales",
    downloadCenter: "Download Center",
    resourcesHeader: "Resources",
    blog: "Blog & Insights",
    datasheets: "Technical Datasheets",
    faq: "Deployment FAQ",
    privacyAirgap: "Privacy & Air-Gap",
    terms: "Terms of Service",
    refundPolicy: "Refund Policy",
    privacyPolicy: "Privacy Policy",
    termsConditions: "Terms & Conditions",
    pilotInquiries: "Pilot Inquiries",
    followUs: "Follow Us",
    rightsReserved: "HS Global AI. All rights reserved.",
  },
  zh: {
    description: "企业级 AI 数字人、全息礼宾显示屏以及专为实体空间设计的本地空间智能硬件系统。",
    hqLabel: "新加坡总部:",
    indiaLabel: "印度办公室:",
    chinaLabel: "中国办公室:",
    productsHeader: "产品与功能",
    dihuava: "AI 数字人软件平台",
    hologram: "3D 全息显示盒",
    spatial: "裸眼 3D 空间显示屏",
    allProducts: "所有产品概览 →",
    domainsHeader: "行业应用",
    retail: "智慧零售与广告",
    healthcare: "医疗健康与就医导诊",
    banking: "银行与金融财富服务",
    corporate: "企业服务与智慧前台",
    tourism: "文旅博览与全息导览",
    education: "高等教育与实训教学",
    companyHeader: "公司信息",
    about: "关于 HS Global",
    events: "全球展会活动",
    contactSales: "联系商务销售",
    downloadCenter: "下载中心",
    resourcesHeader: "实用资源",
    blog: "行业博客与洞察",
    datasheets: "技术规格书",
    faq: "部署常见问题",
    privacyAirgap: "隐私与物理隔离",
    terms: "服务条款",
    refundPolicy: "退款政策",
    privacyPolicy: "隐私政策",
    termsConditions: "条款与条件",
    pilotInquiries: "试点咨询",
    followUs: "关注我们",
    rightsReserved: "HS Global AI. 保留所有权利。",
  },
  ru: {
    description: "Корпоративные ИИ цифровые люди, голографические консьержи и локальные пространственные дисплеи для физических пространств.",
    hqLabel: "Штаб-квартира в Сингапуре:",
    indiaLabel: "Офис в Индии:",
    chinaLabel: "Офис в Китае:",
    productsHeader: "Продукты",
    dihuava: "ПО AI Цифровой Человек",
    hologram: "3D Голографический Куб",
    spatial: "Пространственные 3D Дисплеи",
    allProducts: "Обзор всех продуктов →",
    domainsHeader: "Отрасли",
    retail: "Ритейл и реклама",
    healthcare: "Здравоохранение и навигация",
    banking: "Банки и финансы",
    corporate: "Корпоративные сервисы и HR",
    tourism: "Туризм и выставки",
    education: "Образование и тренинги",
    companyHeader: "Компания",
    about: "О компании HS Global",
    events: "События и выставки",
    contactSales: "Связаться с отделом продаж",
    downloadCenter: "Центр загрузок",
    resourcesHeader: "Ресурсы",
    blog: "Блог и статьи",
    datasheets: "Технические спецификации",
    faq: "FAQ по внедрению",
    privacyAirgap: "Конфиденциальность и Air-Gap",
    terms: "Условия обслуживания",
    refundPolicy: "Политика возврата",
    privacyPolicy: "Политика конфиденциальности",
    termsConditions: "Условия и положения",
    pilotInquiries: "Запросы на пилот",
    followUs: "Мы в соцсетях",
    rightsReserved: "HS Global AI. Все права защищены.",
  },
  es: {
    description: "Humanos digitales con IA para empresas, pantallas holográficas de conserjería e inteligencia espacial en el dispositivo para espacios físicos.",
    hqLabel: "Sede en Singapur:",
    indiaLabel: "Oficina en India:",
    chinaLabel: "Oficina en China:",
    productsHeader: "Productos",
    dihuava: "Software de Humanos Digitales IA",
    hologram: "Caja Holográfica 3D",
    spatial: "Pantallas Espaciales 3D",
    allProducts: "Visión general de productos →",
    domainsHeader: "Sectores",
    retail: "Retail y Publicidad",
    healthcare: "Salud y Orientación Hospitalaria",
    banking: "Servicios Bancarios y Financieros",
    corporate: "Servicios Corporativos y RRHH",
    tourism: "Turismo y Exposiciones",
    education: "Educación y Capacitación",
    companyHeader: "Empresa",
    about: "Sobre HS Global",
    events: "Eventos y Exposiciones",
    contactSales: "Contactar Ventas",
    downloadCenter: "Centro de Descargas",
    resourcesHeader: "Recursos",
    blog: "Blog y Artículos",
    datasheets: "Fichas Técnicas",
    faq: "Preguntas Frecuentes",
    privacyAirgap: "Privacidad y Air-Gap",
    terms: "Términos de Servicio",
    refundPolicy: "Política de Reembolso",
    privacyPolicy: "Política de Privacidad",
    termsConditions: "Términos y Condiciones",
    pilotInquiries: "Consultas de Pilotos",
    followUs: "Síguenos",
    rightsReserved: "HS Global AI. Todos los derechos reservados.",
  },
  fr: {
    description: "Humains virtuels d'entreprise par IA, écrans concierges holographiques et intelligence spatiale sur site pour les espaces physiques.",
    hqLabel: "Siège à Singapour :",
    indiaLabel: "Bureau en Inde :",
    chinaLabel: "Bureau en Chine :",
    productsHeader: "Produits",
    dihuava: "Logiciel d'Humains Virtuels IA",
    hologram: "Boîte Holographique 3D",
    spatial: "Écrans Spatiaux 3D",
    allProducts: "Aperçu de tous les produits →",
    domainsHeader: "Domaines",
    retail: "Commerce et Publicité",
    healthcare: "Santé et Orientation Hospitalière",
    banking: "Banque et Services Financiers",
    corporate: "Services Entreprise et RH",
    tourism: "Tourisme et Expositions",
    education: "Éducation et Formation",
    companyHeader: "Entreprise",
    about: "À propos de HS Global",
    events: "Événements et Salons",
    contactSales: "Contacter les Ventes",
    downloadCenter: "Centre de Téléchargement",
    resourcesHeader: "Ressources",
    blog: "Blog et Actualités",
    datasheets: "Fiches Techniques",
    faq: "FAQ Déploiement",
    privacyAirgap: "Confidentialité et Air-Gap",
    terms: "Conditions de Service",
    refundPolicy: "Politique de Remboursement",
    privacyPolicy: "Politique de Confidentialité",
    termsConditions: "Conditions Générales",
    pilotInquiries: "Demandes de Pilotes",
    followUs: "Suivez-nous",
    rightsReserved: "HS Global AI. Tous droits réservés.",
  },
};

export default function Footer() {
  const pathname = usePathname();
  const currentLocale = getLocaleFromPathname(pathname);
  const lPath = (path: string) => getLocalizedPath(path, currentLocale);
  const loc = LOCALIZED_FOOTER[currentLocale] || LOCALIZED_FOOTER.en;

  return (
    <footer className="border-t border-[var(--lp-line)] bg-[var(--lp-bg)] px-4 py-12 sm:py-16 sm:px-6 text-[var(--lp-ink)]">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-8 sm:gap-10 grid-cols-2 md:grid-cols-2 lg:grid-cols-6">
          {/* BRAND & LOCATIONS (2 COLS) */}
          <div className="col-span-2 lg:col-span-2">
            <Link href={lPath("/")} className="inline-flex items-center gap-2 group">
              <Image
                src="/logo/hs-global-ai-logo.png"
                alt="HS Global AI"
                width={32}
                height={32}
                className="h-7 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <span className="text-[16px] font-semibold tracking-[-0.03em] text-[var(--lp-ink)]">
                HS Global AI
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-[var(--lp-ink-2)]">
              {loc.description}
            </p>

            <div className="mt-6 space-y-2 text-[12px] text-[var(--lp-muted)]">
              <p>
                <strong className="text-[var(--lp-ink)] font-semibold">{loc.hqLabel}</strong>{" "}
                <a
                  href="https://www.google.com/maps/search/?api=1&query=60+Paya+Lebar+Road,+%2307-54,+Paya+Lebar+Square,+Singapore+409051"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--lp-accent)] transition-colors inline-flex items-center gap-1 group"
                >
                  <span className="underline decoration-dotted underline-offset-2">60 Paya Lebar Road, #07-54, Paya Lebar Square, Singapore 409051</span>
                  <span className="text-[10px] text-[var(--lp-muted)] group-hover:text-[var(--lp-accent)]">↗</span>
                </a>
              </p>
              <p>
                <strong className="text-[var(--lp-ink)] font-semibold">{loc.indiaLabel}</strong>{" "}
                <a
                  href="https://www.google.com/maps/place/HS+GLOBAL+SG+PTE+LTD(INDIA)/@16.5294115,80.6710744,17z/data=!4m6!3m5!1s0x3a35e5b4fd9dfb2d:0xa85104746b554b94!8m2!3d16.5294115!4d80.6710744!16s%2Fg%2F11x82y6fb3"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--lp-accent)] transition-colors inline-flex items-center gap-1 group"
                >
                  <span className="underline decoration-dotted underline-offset-2">Vijayawada, Andhra Pradesh, India</span>
                  <span className="text-[10px] text-[var(--lp-muted)] group-hover:text-[var(--lp-accent)]">↗</span>
                </a>
              </p>
              <p>
                <strong className="text-[var(--lp-ink)] font-semibold">{loc.chinaLabel}</strong>{" "}
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Bao'an+District,+Shenzhen,+China"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--lp-accent)] transition-colors inline-flex items-center gap-1 group"
                >
                  <span className="underline decoration-dotted underline-offset-2">Bao&apos;an District, Shenzhen, China</span>
                  <span className="text-[10px] text-[var(--lp-muted)] group-hover:text-[var(--lp-accent)]">↗</span>
                </a>
              </p>
              <p className="pt-1">
                <a
                  href="mailto:sales@hsglobalai.com"
                  className="font-medium text-[var(--lp-ink)] hover:text-[var(--lp-accent)] transition-colors"
                >
                  sales@hsglobalai.com
                </a>
              </p>

              {/* SOCIAL MEDIA PROFILES */}
              <div className="pt-3">
                <span className="block text-[11px] uppercase tracking-wider text-[var(--lp-muted)] mb-2 font-medium">
                  {loc.followUs}
                </span>
                <div className="flex items-center gap-2">
                  {socialLinks.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.ariaLabel}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--lp-line)] bg-white text-[var(--lp-ink-2)] transition-all hover:bg-[var(--lp-tile)] hover:border-[var(--lp-accent)] hover:text-[var(--lp-ink)] hover:scale-105 shadow-2xs active:scale-95 cursor-pointer"
                    >
                      <item.icon className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* PRODUCTS */}
          <div>
            <h3 className="mb-4 text-[12px] font-semibold uppercase tracking-wider text-[var(--lp-muted)]">
              {loc.productsHeader}
            </h3>
            <div className="flex flex-col gap-2.5 text-[14px] text-[var(--lp-ink-2)]">
              <Link href={lPath("/products/ai-digital-human")} className="hover:text-[var(--lp-ink)] transition-colors">
                {loc.dihuava}
              </Link>
              <Link href={lPath("/products/holographic-display")} className="hover:text-[var(--lp-ink)] transition-colors">
                {loc.hologram}
              </Link>
              <Link href={lPath("/products/spatial-display")} className="hover:text-[var(--lp-ink)] transition-colors">
                {loc.spatial}
              </Link>
              <Link href={lPath("/products")} className="hover:text-[var(--lp-ink)] transition-colors text-xs text-[var(--lp-accent-ink)] font-semibold pt-1">
                {loc.allProducts}
              </Link>
              <a
                href="https://www.g2.com/products/dihuava/reviews"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--lp-accent)] transition-colors inline-flex items-center gap-1 text-[13px] text-[var(--lp-ink-2)] pt-0.5"
              >
                <span>DIHUAVA on G2</span>
                <span className="text-[10px] text-[var(--lp-muted)]">↗</span>
              </a>
            </div>
          </div>

          {/* DOMAINS */}
          <div>
            <h3 className="mb-4 text-[12px] font-semibold uppercase tracking-wider text-[var(--lp-muted)]">
              {loc.domainsHeader}
            </h3>
            <div className="flex flex-col gap-2.5 text-[14px] text-[var(--lp-ink-2)]">
              <Link href={lPath("/industries/retail")} className="hover:text-[var(--lp-ink)] transition-colors">
                {loc.retail}
              </Link>
              <Link href={lPath("/industries/healthcare")} className="hover:text-[var(--lp-ink)] transition-colors">
                {loc.healthcare}
              </Link>
              <Link href={lPath("/industries/banking")} className="hover:text-[var(--lp-ink)] transition-colors">
                {loc.banking}
              </Link>
              <Link href={lPath("/industries/corporate")} className="hover:text-[var(--lp-ink)] transition-colors">
                {loc.corporate}
              </Link>
              <Link href={lPath("/industries/tourism")} className="hover:text-[var(--lp-ink)] transition-colors">
                {loc.tourism}
              </Link>
              <Link href={lPath("/industries/education")} className="hover:text-[var(--lp-ink)] transition-colors">
                {loc.education}
              </Link>
            </div>
          </div>

          {/* COMPANY */}
          <div>
            <h3 className="mb-4 text-[12px] font-semibold uppercase tracking-wider text-[var(--lp-muted)]">
              {loc.companyHeader}
            </h3>
            <div className="flex flex-col gap-2.5 text-[14px] text-[var(--lp-ink-2)]">
              <Link href={lPath("/about")} className="hover:text-[var(--lp-ink)] transition-colors">
                {loc.about}
              </Link>
              <Link href={lPath("/events")} className="hover:text-[var(--lp-ink)] transition-colors">
                {loc.events}
              </Link>
              <Link href={lPath("/contact")} className="hover:text-[var(--lp-ink)] transition-colors">
                {loc.contactSales}
              </Link>
              <Link href={lPath("/contact/download-center")} className="hover:text-[var(--lp-ink)] transition-colors">
                {loc.downloadCenter}
              </Link>
            </div>
          </div>

          {/* LEGAL & SPEC SHEETS */}
          <div>
            <h3 className="mb-4 text-[12px] font-semibold uppercase tracking-wider text-[var(--lp-muted)]">
              {loc.resourcesHeader}
            </h3>
            <div className="flex flex-col gap-2.5 text-[14px] text-[var(--lp-ink-2)]">
              <Link href={lPath("/blog")} className="hover:text-[var(--lp-ink)] transition-colors">
                {loc.blog}
              </Link>
              <Link href={lPath("/contact/download-center")} className="hover:text-[var(--lp-ink)] transition-colors">
                {loc.datasheets}
              </Link>
              <Link href={lPath("/faq")} className="hover:text-[var(--lp-ink)] transition-colors">
                {loc.faq}
              </Link>
              <Link href={lPath("/privacy")} className="hover:text-[var(--lp-ink)] transition-colors">
                {loc.privacyAirgap}
              </Link>
              <Link href={lPath("/terms")} className="hover:text-[var(--lp-ink)] transition-colors">
                {loc.terms}
              </Link>
              <Link href="/refund-policy" className="hover:text-[var(--lp-ink)] transition-colors">
                {loc.refundPolicy}
              </Link>
            </div>
          </div>
        </div>

        {/* BOTTOM ROW */}
        <div className="mt-14 flex flex-col gap-4 border-t border-[var(--lp-line)] pt-8 text-[12px] text-[var(--lp-muted)] md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {loc.rightsReserved}</p>

          <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
            <Link href={lPath("/privacy")} className="hover:text-[var(--lp-ink)] transition-colors">
              {loc.privacyPolicy}
            </Link>
            <Link href={lPath("/terms")} className="hover:text-[var(--lp-ink)] transition-colors">
              {loc.termsConditions}
            </Link>
            <Link href="/refund-policy" className="hover:text-[var(--lp-ink)] transition-colors">
              {loc.refundPolicy}
            </Link>
            <Link href={lPath("/contact")} className="hover:text-[var(--lp-ink)] transition-colors">
              {loc.pilotInquiries}
            </Link>

            {/* SOCIAL LINKS (Footer Bottom) */}
            <div className="flex items-center gap-1.5 sm:border-l sm:border-[var(--lp-line)] sm:pl-4">
              {socialLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.ariaLabel}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--lp-muted)] hover:text-[var(--lp-ink)] hover:bg-[var(--lp-tile)] transition-all active:scale-95 cursor-pointer"
                >
                  <item.icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
