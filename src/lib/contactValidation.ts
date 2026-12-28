export type ContactEmailStatus =
  | "pending"
  | "retrying"
  | "sent"
  | "failed"
  | "dead_letter";

export type ContactLocale = "en" | "zh" | "ru" | "es" | "fr";

export type ContactSubmissionType = "contact_inquiry" | "document_request";

export type EmailLogTriggerSource = "initial" | "cron_retry" | "manual_retry";

export const ALLOWED_LOCALES: readonly ContactLocale[] = [
  "en",
  "zh",
  "ru",
  "es",
  "fr",
];

export const ALLOWED_INDUSTRIES: readonly string[] = [
  "Retail",
  "Healthcare",
  "Defence",
  "Events",
  "Banking",
  "Corporate",
];

export const MIN_FORM_FILL_MS = 1500;
export const MAX_PAYLOAD_BYTES = 20_480;
export const DEDUPE_WINDOW_SECONDS = 300; // 5 minutes
export const RATE_LIMIT_WINDOW_MINUTES = 15;
export const RATE_LIMIT_MAX_PER_IP = 5;
export const RATE_LIMIT_MAX_PER_EMAIL = 3;
export const MAX_EMAIL_ATTEMPTS = 5;
export const INITIAL_RETRY_LEASE_MINUTES = 5;
export const STALE_RETRY_LOCK_MINUTES = 10;

// Exponential backoff schedule in minutes after failed attempt #1..#4; attempt #5 -> dead_letter
export const RETRY_BACKOFF_MINUTES: readonly number[] = [5, 15, 60, 240, 720];

export interface UtmMetadata {
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  utmTerm: string | null;
  utmContent: string | null;
}

export interface ValidatedContactInput {
  firstName: string;
  lastName: string;
  fullName: string;
  email: string;
  company: string;
  countryCode: string;
  phone: string | null;
  fullPhone: string | null;
  industry: string;
  message: string;
  requestedDocument: string | null;
  submissionType: ContactSubmissionType;
  locale: ContactLocale;
  sourcePath: string | null;
  referrer: string | null;
  utm: UtmMetadata;
  idempotencyKey: string | null;
  honeypot: string;
  formLoadedAt: number | null;
}

export interface ContactInquiryRecord {
  id: string;
  reference_code: string;
  created_at: string;
  updated_at?: string;
  first_name: string;
  last_name: string;
  full_name: string;
  email: string;
  company: string;
  country_code: string;
  phone: string | null;
  full_phone: string | null;
  industry: string;
  message: string;
  requested_document: string | null;
  submission_type: ContactSubmissionType;
  locale: ContactLocale;
  source_path: string | null;
  referrer: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_term: string | null;
  utm_content: string | null;
  idempotency_key: string | null;
  dedupe_hash: string;
  dedupe_bucket: number;
  ip_hash: string | null;
  user_agent: string | null;
  email_status: ContactEmailStatus;
  email_attempts: number;
  max_email_attempts: number;
  email_message_id: string | null;
  email_sent_at: string | null;
  last_attempt_at: string | null;
  next_retry_at: string | null;
  retry_locked_at: string | null;
  last_email_error: string | null;
}

export interface ValidationResult {
  ok: true;
  data: ValidatedContactInput;
}

export interface ValidationFailure {
  ok: false;
  error: string;
  field?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const COUNTRY_CODE_REGEX = /^\+[0-9]{1,4}$/;
const UUID_OR_SAFE_KEY_REGEX = /^[A-Za-z0-9_-]{8,128}$/;

/** Strip CR/LF/NULL control characters to prevent email header injection */
export function stripControlChars(value: string): string {
  return value.replace(/[\r\n\0\u0001-\u001F\u007F]+/g, " ").trim();
}

function asTrimmedString(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

function asNullableSingleLine(value: unknown, maxLen: number): string | null {
  if (typeof value !== "string") return null;
  const cleaned = stripControlChars(value).slice(0, maxLen);
  return cleaned.length > 0 ? cleaned : null;
}

export function normalizeMessageForDedupe(message: string): string {
  return message.trim().toLowerCase().replace(/\s+/g, " ");
}

export function computeDedupeBucket(nowMs: number = Date.now()): number {
  return Math.floor(nowMs / (DEDUPE_WINDOW_SECONDS * 1000));
}

export function computeNextRetryIso(
  completedFailedAttempts: number,
  maxAttempts: number = MAX_EMAIL_ATTEMPTS,
  now: Date = new Date()
): string | null {
  if (completedFailedAttempts >= maxAttempts) {
    return null;
  }
  const index = Math.max(
    0,
    Math.min(completedFailedAttempts - 1, RETRY_BACKOFF_MINUTES.length - 1)
  );
  const delayMinutes = RETRY_BACKOFF_MINUTES[index];
  return new Date(now.getTime() + delayMinutes * 60_000).toISOString();
}

export function checkSpamSignals(
  honeypot: string,
  formLoadedAt: number | null,
  nowMs: number = Date.now()
): { isSpam: boolean; reason?: "honeypot" | "too_fast" } {
  if (honeypot.trim().length > 0) {
    return { isSpam: true, reason: "honeypot" };
  }
  if (
    typeof formLoadedAt === "number" &&
    Number.isFinite(formLoadedAt) &&
    formLoadedAt > 0
  ) {
    const elapsedMs = nowMs - formLoadedAt;
    // Ignore future clock skew > 60s, but flag realistic automated sub-1.5s submits
    if (elapsedMs >= -5000 && elapsedMs < MIN_FORM_FILL_MS) {
      return { isSpam: true, reason: "too_fast" };
    }
  }
  return { isSpam: false };
}

export function validateContactPayload(
  body: Record<string, unknown>
): ValidationResult | ValidationFailure {
  const honeypot = asTrimmedString(body.website, 200);
  const rawLoadedAt = body.formLoadedAt;
  const formLoadedAt =
    typeof rawLoadedAt === "number" && Number.isFinite(rawLoadedAt)
      ? rawLoadedAt
      : typeof rawLoadedAt === "string" && /^\d{10,16}$/.test(rawLoadedAt)
        ? Number(rawLoadedAt)
        : null;

  // Allow early exit for spam checks even if bot omitted fields
  if (honeypot.length > 0) {
    return {
      ok: true,
      data: {
        firstName: "Bot",
        lastName: "Submission",
        fullName: "Bot Submission",
        email: "bot@invalid.local",
        company: "Bot",
        countryCode: "+65",
        phone: null,
        fullPhone: null,
        industry: "Retail",
        message: "Automated honeypot submission",
        requestedDocument: null,
        submissionType: "contact_inquiry",
        locale: "en",
        sourcePath: null,
        referrer: null,
        utm: {
          utmSource: null,
          utmMedium: null,
          utmCampaign: null,
          utmTerm: null,
          utmContent: null,
        },
        idempotencyKey: null,
        honeypot,
        formLoadedAt,
      },
    };
  }

  let firstName = stripControlChars(asTrimmedString(body.firstName, 100));
  let lastName = stripControlChars(asTrimmedString(body.lastName, 100));
  const rawName = stripControlChars(asTrimmedString(body.name, 200));

  if ((!firstName || !lastName) && rawName) {
    const parts = rawName.split(/\s+/).filter(Boolean);
    if (!firstName && parts.length > 0) {
      firstName = parts[0].slice(0, 100);
    }
    if (!lastName && parts.length > 1) {
      lastName = parts.slice(1).join(" ").slice(0, 100);
    }
  }

  const fullName = (rawName || `${firstName} ${lastName}`).trim().slice(0, 200);

  if (!firstName) {
    return { ok: false, field: "firstName", error: "First name is required." };
  }
  if (!lastName) {
    return { ok: false, field: "lastName", error: "Last name is required." };
  }
  if (fullName.length < 2) {
    return { ok: false, field: "firstName", error: "Full name is required." };
  }

  const email = stripControlChars(asTrimmedString(body.email, 254)).toLowerCase();
  if (!email || !EMAIL_REGEX.test(email)) {
    return {
      ok: false,
      field: "email",
      error: "A valid corporate email address is required.",
    };
  }

  const company = stripControlChars(asTrimmedString(body.company, 200));
  if (!company) {
    return {
      ok: false,
      field: "company",
      error: "Company / Organization is required.",
    };
  }

  const rawCountryCode = stripControlChars(asTrimmedString(body.countryCode, 10));
  const countryCode = COUNTRY_CODE_REGEX.test(rawCountryCode)
    ? rawCountryCode
    : "+65";

  const phoneRaw = stripControlChars(asTrimmedString(body.phone, 40));
  if (phoneRaw && phoneRaw.replace(/\D/g, "").length < 6) {
    return {
      ok: false,
      field: "phone",
      error: "Please enter a valid phone number (at least 6 digits).",
    };
  }
  const phone = phoneRaw.length > 0 ? phoneRaw : null;
  const fullPhone = phone
    ? phone.startsWith("+")
      ? phone
      : `${countryCode} ${phone}`
    : null;

  const rawIndustry = stripControlChars(asTrimmedString(body.industry, 100));
  const industry = ALLOWED_INDUSTRIES.includes(rawIndustry)
    ? rawIndustry
    : rawIndustry || "Retail";

  const message = asTrimmedString(body.message, 5000);
  if (!message || message.length < 10) {
    return {
      ok: false,
      field: "message",
      error:
        "Please provide project objectives or inquiry details (at least 10 characters).",
    };
  }

  const requestedDocument = asNullableSingleLine(body.requestedDocument, 250);
  const submissionType: ContactSubmissionType = requestedDocument
    ? "document_request"
    : "contact_inquiry";

  const rawLocale = asTrimmedString(body.locale, 10).toLowerCase();
  const locale: ContactLocale = (ALLOWED_LOCALES as readonly string[]).includes(
    rawLocale
  )
    ? (rawLocale as ContactLocale)
    : "en";

  const sourcePath = asNullableSingleLine(body.sourcePath, 300);
  const referrer = asNullableSingleLine(body.referrer, 500);

  const rawUtm =
    body.utm && typeof body.utm === "object"
      ? (body.utm as Record<string, unknown>)
      : {};
  const utm: UtmMetadata = {
    utmSource: asNullableSingleLine(rawUtm.utmSource ?? body.utm_source, 150),
    utmMedium: asNullableSingleLine(rawUtm.utmMedium ?? body.utm_medium, 150),
    utmCampaign: asNullableSingleLine(
      rawUtm.utmCampaign ?? body.utm_campaign,
      150
    ),
    utmTerm: asNullableSingleLine(rawUtm.utmTerm ?? body.utm_term, 150),
    utmContent: asNullableSingleLine(
      rawUtm.utmContent ?? body.utm_content,
      150
    ),
  };

  const rawIdempotencyKey = asTrimmedString(body.idempotencyKey, 128);
  const idempotencyKey = UUID_OR_SAFE_KEY_REGEX.test(rawIdempotencyKey)
    ? rawIdempotencyKey
    : null;

  return {
    ok: true,
    data: {
      firstName,
      lastName,
      fullName,
      email,
      company,
      countryCode,
      phone,
      fullPhone,
      industry,
      message,
      requestedDocument,
      submissionType,
      locale,
      sourcePath,
      referrer,
      utm,
      idempotencyKey,
      honeypot,
      formLoadedAt,
    },
  };
}
