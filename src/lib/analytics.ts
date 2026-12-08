export interface LeadPersistedAnalyticsPayload {
  leadId: string;
  referenceCode: string;
  formType: "contact_inquiry" | "document_request";
  industry: string;
  locale: string;
  pagePath: string;
  emailDeliveryStatus: "sent" | "pending_retry";
  requestedDocument?: string;
}

export interface GenerateLeadDataLayerEvent {
  event: "generate_lead";
  lead_id: string;
  reference_code: string;
  form_type: "contact_inquiry" | "document_request";
  industry: string;
  locale: string;
  page_path: string;
  email_delivery_status: "sent" | "pending_retry";
  requested_document?: string;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

/**
 * Builds a strictly PII-free GA4 / GTM `generate_lead` event object.
 * Never includes name, email, phone, company, or message text.
 */
export function buildGenerateLeadEvent(
  payload: LeadPersistedAnalyticsPayload
): GenerateLeadDataLayerEvent {
  const event: GenerateLeadDataLayerEvent = {
    event: "generate_lead",
    lead_id: payload.leadId,
    reference_code: payload.referenceCode,
    form_type: payload.formType,
    industry: payload.industry,
    locale: payload.locale,
    page_path: payload.pagePath,
    email_delivery_status: payload.emailDeliveryStatus,
  };

  if (payload.requestedDocument) {
    event.requested_document = payload.requestedDocument;
  }

  return event;
}

/**
 * Pushes the `generate_lead` event into GTM's `window.dataLayer`.
 * Must ONLY be invoked after the backend confirms permanent database persistence
 * (`persisted === true && Boolean(leadId)`).
 */
export function pushLeadPersistedEvent(
  payload: LeadPersistedAnalyticsPayload
): boolean {
  if (typeof window === "undefined") {
    return false;
  }
  if (!payload.leadId || !payload.referenceCode) {
    return false;
  }

  const eventObj = buildGenerateLeadEvent(payload);
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(eventObj as unknown as Record<string, unknown>);
  return true;
}
