"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ReceiptText } from "lucide-react";
import { Locale, getLocaleFromPathname } from "@/i18n/config";

interface PolicySection {
  title: string;
  body: string[];
}

const LOCALIZED_REFUND_POLICY: Record<Locale, {
  badge: string;
  title: string;
  effectiveDate: string;
  sections: PolicySection[];
}> = {
  en: {
    badge: "Official Legal Policy",
    title: "Refund Policy",
    effectiveDate: "Effective Date: 2 November 2026 | HS GLOBAL SG PTE LTD",
    sections: [
      {
        title: "1. What this policy covers",
        body: [
          "This policy applies to avatar credit packs bought online in the DIHUAVA admin portal from HS GLOBAL SG PTE LTD (\"we\", \"us\"). Hardware, software licences and services bought under a separate quotation or agreement follow the refund terms of that agreement.",
        ],
      },
      {
        title: "2. Credit packs and pricing",
        body: [
          "Credits are sold in two packs: 100 credits for US$20 and 300 credits for US$50. Prices are in US dollars and include applicable taxes. Payment is a one-time card or wallet payment processed by our payment provider, Airwallex; there is no subscription and no automatic renewal.",
          "Generating one AI avatar, or regenerating an avatar, uses 100 credits. Credits belong to your organisation's account, have no cash value and cannot be transferred or exchanged for money except as described in this policy.",
        ],
      },
      {
        title: "3. Credit expiry",
        body: [
          "Each pack expires 30 days after the date it was purchased. Credits are used from the pack that expires first. Credits that are not used before their pack expires are forfeited and cannot be refunded or restored. We send reminder emails 7 days and 1 day before a pack expires.",
        ],
      },
      {
        title: "4. Failed generations",
        body: [
          "If an avatar generation fails on our side, the 100 credits are returned automatically to the pack they came from, with that pack's original expiry date. No request is needed. If that pack has already expired when the credits are returned, the returned credits expire with it.",
        ],
      },
      {
        title: "5. Credit packs are non-refundable",
        body: [
          "All credit pack purchases are final. We do not refund a pack, whether or not any of its credits have been used and whether or not it has expired. Before paying, the buyer confirms in the DIHUAVA admin portal that they understand credits are non-refundable and expire 30 days after purchase.",
          "This does not change the automatic return of credits for failed generations described in section 4. If we charged you in error, for example a duplicate payment, email info@hsglobalai.com from the account's registered email with your organisation name, the purchase date and the payment receipt, and we will refund the charge made in error to the original payment method. Card refunds usually appear within 5 to 10 business days, depending on your bank. Nothing in this policy limits any right you have under applicable law.",
        ],
      },
      {
        title: "6. Payment disputes",
        body: [
          "If a payment is disputed with your card issuer, the credits from that payment are suspended while the dispute is open. If the dispute is resolved in our favour, the credits are restored; if it is resolved in your favour, they are removed. Please contact us first so we can resolve any problem quickly.",
        ],
      },
      {
        title: "7. Contact",
        body: [
          "HS GLOBAL SG PTE LTD, 60 Paya Lebar Road, #07-54, Paya Lebar Square, Singapore 409051. Email: info@hsglobalai.com. This policy forms part of our Terms & Conditions and is governed by the laws of the Republic of Singapore.",
        ],
      },
    ],
  },
  zh: {
    badge: "官方法律政策",
    title: "退款政策",
    effectiveDate: "生效日期：2026 年 11 月 2 日 | HS GLOBAL SG PTE LTD",
    sections: [
      {
        title: "1. 政策适用范围",
        body: [
          "本政策适用于在 DIHUAVA 管理门户网站直接向 HS GLOBAL SG PTE LTD（以下简称“我们”）在线购买的数字人算力包点数。通过单独报价单或签署协议采购的硬件设备、软件许可与技术服务，遵循该协议所约定的退款条款。",
        ],
      },
      {
        title: "2. 算力点数包与价格",
        body: [
          "点数分为两种规格销售：100 点数（20 美元）与 300 点数（50 美元）。价格以美元结算并包含适用税费。支付通过我们的支付服务商 Airwallex 完成一次性银行卡或电子钱包扣款；无自动续费机制。",
          "生成一个全新 AI 数字人或重新生成数字人需消耗 100 点数。点数归属于贵企业账户，不具备现金价值，除本政策明确说明的情况外，不可转让或兑换为货币。",
        ],
      },
      {
        title: "3. 点数有效期",
        body: [
          "每个点数包自购买之日起 30 天内有效。系统将优先扣除最早到期的点数包。到期未使用的点数将自动作废，不可退款或恢复。我们将在点数包到期前 7 天及 1 天发送提醒邮件。",
        ],
      },
      {
        title: "4. 生成失败自动返还",
        body: [
          "若因我方平台技术原因导致数字人生成失败，系统将自动将消耗的 100 点数返还至原点数包中，保留原到期日期。无需发起人工申请。若该点数包在返还时已逾期，则该点数同时随之作废。",
        ],
      },
      {
        title: "5. 点数包不可退款原则",
        body: [
          "所有点数包购买均为最终交易。无论点数是否已使用，无论是否已逾期，均不予办理退款。在付款前，买方须在 DIHUAVA 管理门户中确认已知晓点数不可退款且有效期为 30 天。",
          "这并不影响第 4 条所述的失败自动返还机制。若我方发生误扣款（如重复付款），请通过账户注册邮箱向 info@hsglobalai.com 发送邮件，注明企业名称、购买日期及付款凭证，我们将核实并将误扣金额原路退回至原付款账户。退款到账通常需 5 至 10 个工作日，具体视发卡行而定。",
        ],
      },
      {
        title: "6. 支付争议与拒付",
        body: [
          "若您向发卡行发起拒付或付款争议，争议处理期间涉及的点数将被暂停冻结。若争议判定由我方胜诉，点数予以解冻；若争议判定由买方胜诉，点数将被扣除。遇到任何账单问题，请先与我们取得联系以便迅速解决。",
        ],
      },
      {
        title: "7. 联系我们",
        body: [
          "HS GLOBAL SG PTE LTD, 60 Paya Lebar Road, #07-54, Paya Lebar Square, 新加坡 409051。联系邮箱：info@hsglobalai.com。本退款政策属于我们服务条款的重要组成部分，受新加坡共和国法律管辖。",
        ],
      },
    ],
  },
  ru: {
    badge: "Официальная юридическая политика",
    title: "Политика возврата средств",
    effectiveDate: "Дата вступления в силу: 2 ноября 2026 г. | HS GLOBAL SG PTE LTD",
    sections: [
      {
        title: "1. Что покрывает настоящая политика",
        body: [
          "Настоящая политика распространяется на пакеты кредитов для аватаров, приобретенные в портале управления DIHUAVA у компании HS GLOBAL SG PTE LTD («мы»). Оборудование, лицензии на ПО и услуги, приобретенные по отдельным контрактам, регулируются условиями соответствующих соглашений.",
        ],
      },
      {
        title: "2. Пакеты кредитов и стоимость",
        body: [
          "Кредиты продаются в двух пакетах: 100 кредитов за 20 долларов США и 300 кредитов за 50 долларов США. Цены указаны в долларах США с учетом применимых налогов. Оплата разовая через провайдера Airwallex без подписок и автопродлений.",
          "Генерация одного цифрового аватара расходует 100 кредитов. Кредиты принадлежат аккаунту вашей организации, не имеют денежной стоимости и не могут быть переданы или обменены на деньги.",
        ],
      },
      {
        title: "3. Срок действия кредитов",
        body: [
          "Срок действия каждого пакета составляет 30 дней с момента покупки. Кредиты списываются из пакета с ближайшей датой окончания. Неиспользованные кредиты аннулируются без возврата средств. Напоминания отправляются за 7 дней и за 1 день до истечения срока.",
        ],
      },
      {
        title: "4. Сбой при генерации",
        body: [
          "Если генерация аватара завершилась сбоем на нашей стороне, 100 кредитов автоматически возвращаются в исходный пакет с сохранением срока его действия. Отдельного запроса не требуется.",
        ],
      },
      {
        title: "5. Невозвратность кредитных пакетов",
        body: [
          "Все покупки пакетов кредитов являются окончательными. Мы не осуществляем возврат средств за приобретенные пакеты. В случае ошибочного списания (например, двойной платеж), напишите на info@hsglobalai.com с зарегистрированного email вашей организации с приложением квитанции.",
        ],
      },
      {
        title: "6. Платежные споры",
        body: [
          "В случае открытия диспута с банком-эмитентом кредиты блокируются на период рассмотрения спора. Пожалуйста, сначала свяжитесь с нашей службой поддержки для оперативного решения любых вопросов.",
        ],
      },
      {
        title: "7. Контактные данные",
        body: [
          "HS GLOBAL SG PTE LTD, 60 Paya Lebar Road, #07-54, Paya Lebar Square, Сингапур 409051. Email: info@hsglobalai.com. Настоящая политика регулируется законодательством Республики Сингапур.",
        ],
      },
    ],
  },
  es: {
    badge: "Política legal oficial",
    title: "Política de Reembolso",
    effectiveDate: "Fecha de entrada en vigor: 2 de noviembre de 2026 | HS GLOBAL SG PTE LTD",
    sections: [
      {
        title: "1. Qué cubre esta política",
        body: [
          "Esta política se aplica a los paquetes de créditos para avatares comprados online en el portal de administración de DIHUAVA a HS GLOBAL SG PTE LTD (\"nosotros\"). El hardware, las licencias y los servicios adquiridos bajo cotización o contrato independiente siguen los términos de reembolso de dicho acuerdo.",
        ],
      },
      {
        title: "2. Paquetes de créditos y precios",
        body: [
          "Los créditos se venden en dos paquetes: 100 créditos por 20 USD y 300 créditos por 50 USD. Los precios están en dólares estadounidenses e incluyen impuestos aplicables. El pago es puntual con tarjeta o billetera mediante Airwallex; no hay suscripción ni renovación automática.",
          "Generar o regenerar un avatar con IA consume 100 créditos. Los créditos pertenecen a la cuenta de su organización, no tienen valor monetario y no son transferibles.",
        ],
      },
      {
        title: "3. Caducidad de los créditos",
        body: [
          "Cada paquete vence a los 30 días posteriores a la fecha de compra. Se consumen primero los créditos del paquete que vence antes. Los créditos no utilizados antes de su vencimiento se pierden y no se reembolsan.",
        ],
      },
      {
        title: "4. Generaciones fallidas",
        body: [
          "Si la generación de un avatar falla por causas técnicas imputables a nosotros, los 100 créditos se reincorporan automáticamente al paquete de origen con su fecha original de vencimiento. No se requiere solicitud.",
        ],
      },
      {
        title: "5. Los paquetes de créditos no son reembolsables",
        body: [
          "Todas las compras de paquetes de créditos son definitivas y no reembolsables. En caso de cobro erróneo o duplicado, escriba a info@hsglobalai.com con el comprobante de pago para procesar la devolución a la forma de pago original.",
        ],
      },
      {
        title: "6. Disputas de pago",
        body: [
          "Si se abre una disputa con el emisor de su tarjeta, los créditos de dicho pago se suspenderán durante la resolución. Póngase en contacto con nosotros primero para resolver cualquier incidencia con rapidez.",
        ],
      },
      {
        title: "7. Contacto",
        body: [
          "HS GLOBAL SG PTE LTD, 60 Paya Lebar Road, #07-54, Paya Lebar Square, Singapur 409051. Email: info@hsglobalai.com. Esta política se rige por las leyes de la República de Singapur.",
        ],
      },
    ],
  },
  fr: {
    badge: "Politique juridique officielle",
    title: "Politique de Remboursement",
    effectiveDate: "Date d'effet : 2 novembre 2026 | HS GLOBAL SG PTE LTD",
    sections: [
      {
        title: "1. Champ d'application",
        body: [
          "La présente politique s'applique aux packs de crédits pour avatars achetés en ligne sur le portail d'administration DIHUAVA auprès de HS GLOBAL SG PTE LTD (« nous »). Les matériels, licences et prestations acquis sous devis séparé relèvent des conditions de remboursement de ce contrat.",
        ],
      },
      {
        title: "2. Packs de crédits et tarification",
        body: [
          "Les crédits sont commercialisés en deux formules : 100 crédits pour 20 USD et 300 crédits pour 50 USD. Paiement unique par carte bancaire sécurisé via Airwallex, sans abonnement ni reconduction tacite.",
          "La génération ou régénération d'un avatar IA consomme 100 crédits. Les crédits appartiennent au compte de votre organisation, n'ont aucune valeur fiduciaire et ne sont pas transférables.",
        ],
      },
      {
        title: "3. Validité et expiration",
        body: [
          "Chaque pack expire 30 jours après sa date d'achat. Les crédits du pack expirant le plus tôt sont consommés en priorité. Les crédits non utilisés à l'échéance sont définitivement perdus et non remboursables.",
        ],
      },
      {
        title: "4. Échec de génération",
        body: [
          "En cas d'échec technique de génération de notre côté, les 100 crédits sont automatiquement recrédités sur le pack d'origine avec sa date de validité initiale. Aucune démarche manuelle n'est requise.",
        ],
      },
      {
        title: "5. Non-remboursabilité des packs",
        body: [
          "Tous les achats de packs de crédits sont fermes et définitifs. En cas de facturation erronée ou de paiement en double, contactez info@hsglobalai.com avec le reçu pour remboursement sur le moyen de paiement d'origine.",
        ],
      },
      {
        title: "6. Litiges bancaires",
        body: [
          "En cas de contestation bancaire (chargeback), les crédits concernés sont suspendus pour la durée de l'instruction. Veuillez nous contacter en priorité pour régler rapidement tout différend.",
        ],
      },
      {
        title: "7. Contact",
        body: [
          "HS GLOBAL SG PTE LTD, 60 Paya Lebar Road, #07-54, Paya Lebar Square, Singapour 409051. Email : info@hsglobalai.com. La présente politique est régie par les lois de la République de Singapour.",
        ],
      },
    ],
  },
};

export default function RefundPolicyClient() {
  const pathname = usePathname();
  const currentLocale = getLocaleFromPathname(pathname);
  const data = LOCALIZED_REFUND_POLICY[currentLocale] || LOCALIZED_REFUND_POLICY.en;

  return (
    <main className="min-h-screen bg-[var(--lp-bg)] text-[var(--lp-ink)] selection:bg-[var(--lp-accent)] selection:text-white">
      <Header />

      <section className="relative px-4 pt-32 pb-20 md:pt-40 md:pb-28 border-b border-[var(--lp-line)]">
        <div className="relative mx-auto max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--lp-line)] bg-[var(--lp-tile)] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--lp-ink-2)] mb-6">
            <ReceiptText className="h-3.5 w-3.5 text-[var(--lp-accent)]" />
            <span>{data.badge}</span>
          </div>

          <h1 className="text-balance text-[40px] font-semibold leading-[1.04] tracking-[-0.04em] text-[var(--lp-ink)] sm:text-[54px]">
            {data.title}
          </h1>
          <p className="mt-4 text-xs text-[var(--lp-muted)] font-mono">
            {data.effectiveDate}
          </p>

          <div className="mt-12 space-y-10 text-base leading-relaxed text-[var(--lp-ink-2)] border-t border-[var(--lp-line)] pt-10">
            {data.sections.map((s) => (
              <div key={s.title}>
                <h2 className="text-xl font-bold text-[var(--lp-ink)]">{s.title}</h2>
                {s.body.map((p, i) => (
                  <p key={i} className="mt-3">{p}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
