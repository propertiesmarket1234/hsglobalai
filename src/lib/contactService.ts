import crypto from "node:crypto";
import {
  checkSpamSignals,
  computeDedupeBucket,
  computeNextRetryIso,
  DEDUPE_WINDOW_SECONDS,
  INITIAL_RETRY_LEASE_MINUTES,
  MAX_EMAIL_ATTEMPTS,
  normalizeMessageForDedupe,
  RATE_LIMIT_MAX_PER_EMAIL,
  RATE_LIMIT_MAX_PER_IP,
  RATE_LIMIT_WINDOW_MINUTES,
  validateContactPayload,
  type ContactEmailStatus,
  type ContactInquiryRecord,
  type EmailLogTriggerSource,
  type ValidatedContactInput,
} from "./contactValidation";

export interface InsertInquiryInput {
  data: ValidatedContactInput;
  dedupeHash: string;
  dedupeBucket: number;
  ipHash: string | null;
  userAgent: string | null;
  initialNextRetryAt: string;
}

export interface InsertInquiryResult {
  inquiry: ContactInquiryRecord;
  duplicate: boolean;
}

export interface UpdateInquiryEmailStateInput {
  emailStatus: ContactEmailStatus;
  emailAttempts: number;
  emailMessageId?: string | null;
  emailSentAt?: string | null;
  lastAttemptAt: string;
  nextRetryAt: string | null;
  retryLockedAt: string | null;
  lastEmailError: string | null;
}

export interface EmailAuditLogInput {
  inquiryId: string;
  inquiryReferenceCode: string;
  attemptNumber: number;
  triggerSource: EmailLogTriggerSource;
  provider?: string;
  status: "sent" | "failed";
  providerMessageId: string | null;
  recipientEmail: string;
  errorMessage: string | null;
  httpStatus: number | null;
}

export interface ContactStore {
  countRecentByIpHash(ipHash: string, sinceIso: string): Promise<number>;
  countRecentByEmail(email: string, sinceIso: string): Promise<number>;
  findByIdempotencyKey(key: string): Promise<ContactInquiryRecord | null>;
  findRecentByDedupeHash(
    dedupeHash: string,
    sinceIso: string
  ): Promise<ContactInquiryRecord | null>;
  insertInquiry(input: InsertInquiryInput): Promise<InsertInquiryResult>;
  updateEmailState(
    inquiryId: string,
    update: UpdateInquiryEmailStateInput
  ): Promise<void>;
  insertEmailLog(log: EmailAuditLogInput): Promise<void>;
  claimDueInquiries(batchLimit: number): Promise<ContactInquiryRecord[]>;
}

export interface EmailSendResult {
  ok: boolean;
  /** True when the email provider accepted the message (e.g. Microsoft Graph HTTP 202 Accepted). */
  accepted?: boolean;
  provider?: string;
  providerMessageId?: string | null;
  recipientEmail: string;
  error?: string | null;
  httpStatus?: number | null;
}

export interface ContactEmailDispatcher {
  sendInquiryNotification(
    inquiry: ContactInquiryRecord
  ): Promise<EmailSendResult>;
}

export interface ContactSubmissionResponse {
  status: number;
  headers?: Record<string, string>;
  body: {
    success: boolean;
    persisted: boolean;
    duplicate?: boolean;
    leadId?: string;
    referenceCode?: string;
    emailStatus?: "sent" | "pending_retry";
    code?: string;
    field?: string;
    message?: string;
    error?: string;
  };
}

export function sha256Hex(input: string): string {
  return crypto.createHash("sha256").update(input, "utf8").digest("hex");
}

export function computeDedupeHash(email: string, message: string): string {
  return sha256Hex(
    `${email.trim().toLowerCase()}|${normalizeMessageForDedupe(message)}`
  );
}

export function computeIpHash(
  clientIp: string | null,
  salt: string | undefined
): string | null {
  if (!clientIp) return null;
  const effectiveSalt =
    salt && salt.trim().length > 0 ? salt.trim() : "hsglobalai-default-salt";
  return sha256Hex(`${clientIp.trim()}|${effectiveSalt}`);
}

export function extractClientIp(headers: Headers): string | null {
  const xff = headers.get("x-forwarded-for");
  if (xff) {
    const first = xff.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return null;
}

function sanitizeErrorMessage(err: unknown): string {
  const raw =
    err instanceof Error
      ? err.message
      : typeof err === "string"
        ? err
        : "Email delivery error";
  return raw.slice(0, 500);
}

export async function processContactSubmission(params: {
  rawBody: Record<string, unknown>;
  clientIp: string | null;
  userAgent: string | null;
  ipHashSalt?: string;
  store: ContactStore;
  emailDispatcher: ContactEmailDispatcher;
  now?: Date;
}): Promise<ContactSubmissionResponse> {
  const now = params.now ?? new Date();
  const nowMs = now.getTime();
  const nowIso = now.toISOString();

  // 1. Validate payload
  const validation = validateContactPayload(params.rawBody);
  if (!validation.ok) {
    return {
      status: 400,
      body: {
        success: false,
        persisted: false,
        code: "VALIDATION_ERROR",
        field: validation.field,
        error: validation.error,
      },
    };
  }

  const input = validation.data;

  // 2. Anti-spam checks (honeypot & too-fast submit -> silent drop, no DB, no email, no GA4)
  const spamCheck = checkSpamSignals(input.honeypot, input.formLoadedAt, nowMs);
  if (spamCheck.isSpam) {
    return {
      status: 200,
      body: {
        success: true,
        persisted: false,
        message:
          "Inquiry received. Our team will review your request shortly.",
      },
    };
  }

  const dedupeHash = computeDedupeHash(input.email, input.message);
  const dedupeBucket = computeDedupeBucket(nowMs);
  const ipHash = computeIpHash(params.clientIp, params.ipHashSalt);
  const dedupeSinceIso = new Date(
    nowMs - DEDUPE_WINDOW_SECONDS * 1000
  ).toISOString();

  // 3. Fast-path deduplication checks before rate-limit / insert
  try {
    if (input.idempotencyKey) {
      const existingByKey = await params.store.findByIdempotencyKey(
        input.idempotencyKey
      );
      if (existingByKey) {
        return {
          status: existingByKey.email_status === "sent" ? 200 : 202,
          body: {
            success: true,
            persisted: true,
            duplicate: true,
            leadId: existingByKey.id,
            referenceCode: existingByKey.reference_code,
            emailStatus:
              existingByKey.email_status === "sent" ? "sent" : "pending_retry",
            message:
              "Your inquiry has already been recorded. Our enterprise team will reach out within 24 business hours.",
          },
        };
      }
    }

    const existingByHash = await params.store.findRecentByDedupeHash(
      dedupeHash,
      dedupeSinceIso
    );
    if (existingByHash) {
      return {
        status: existingByHash.email_status === "sent" ? 200 : 202,
        body: {
          success: true,
          persisted: true,
          duplicate: true,
          leadId: existingByHash.id,
          referenceCode: existingByHash.reference_code,
          emailStatus:
            existingByHash.email_status === "sent" ? "sent" : "pending_retry",
          message:
            "Your inquiry has already been recorded. Our enterprise team will reach out within 24 business hours.",
        },
      };
    }

    // 4. DB-backed sliding-window rate limiting (serverless-safe across cold starts)
    const rateWindowSinceIso = new Date(
      nowMs - RATE_LIMIT_WINDOW_MINUTES * 60_000
    ).toISOString();

    if (ipHash) {
      const ipCount = await params.store.countRecentByIpHash(
        ipHash,
        rateWindowSinceIso
      );
      if (ipCount >= RATE_LIMIT_MAX_PER_IP) {
        return {
          status: 429,
          headers: { "Retry-After": String(RATE_LIMIT_WINDOW_MINUTES * 60) },
          body: {
            success: false,
            persisted: false,
            code: "RATE_LIMITED",
            error:
              "Too many inquiries submitted in a short period. Please wait a few minutes or email sales@hsglobalai.com directly.",
          },
        };
      }
    }

    const emailCount = await params.store.countRecentByEmail(
      input.email,
      rateWindowSinceIso
    );
    if (emailCount >= RATE_LIMIT_MAX_PER_EMAIL) {
      return {
        status: 429,
        headers: { "Retry-After": String(RATE_LIMIT_WINDOW_MINUTES * 60) },
        body: {
          success: false,
          persisted: false,
          code: "RATE_LIMITED",
          error:
            "Multiple inquiries were recently received for this email address. Please wait a few minutes or email sales@hsglobalai.com directly.",
        },
      };
    }
  } catch (err) {
    console.error("[Contact API] Pre-insert database check failed:", sanitizeErrorMessage(err));
    return {
      status: 500,
      body: {
        success: false,
        persisted: false,
        code: "DB_PERSISTENCE_FAILED",
        error:
          "We could not record your inquiry right now due to a temporary service issue. Please try again or email sales@hsglobalai.com directly.",
      },
    };
  }

  // 5. PERSIST FIRST in Supabase (with 5-minute safety lease on next_retry_at to prevent cron race)
  const initialNextRetryAt = new Date(
    nowMs + INITIAL_RETRY_LEASE_MINUTES * 60_000
  ).toISOString();

  let persistedResult: InsertInquiryResult;
  try {
    persistedResult = await params.store.insertInquiry({
      data: input,
      dedupeHash,
      dedupeBucket,
      ipHash,
      userAgent: params.userAgent ? params.userAgent.slice(0, 500) : null,
      initialNextRetryAt,
    });
  } catch (err) {
    console.error("[Contact API] Supabase insert failed:", sanitizeErrorMessage(err));
    return {
      status: 500,
      body: {
        success: false,
        persisted: false,
        code: "DB_PERSISTENCE_FAILED",
        error:
          "We could not save your inquiry right now. Please try again shortly or email sales@hsglobalai.com directly.",
      },
    };
  }

  const { inquiry, duplicate } = persistedResult;

  // If concurrent insert hit atomic unique constraint (23505), do NOT send a duplicate email
  if (duplicate) {
    return {
      status: inquiry.email_status === "sent" ? 200 : 202,
      body: {
        success: true,
        persisted: true,
        duplicate: true,
        leadId: inquiry.id,
        referenceCode: inquiry.reference_code,
        emailStatus:
          inquiry.email_status === "sent" ? "sent" : "pending_retry",
        message:
          "Your inquiry has already been recorded. Our enterprise team will reach out within 24 business hours.",
      },
    };
  }

  // 6. Attempt immediate Microsoft Graph email notification (Lead is ALREADY safely stored!)
  let sendResult: EmailSendResult;
  try {
    sendResult = await params.emailDispatcher.sendInquiryNotification(inquiry);
  } catch (err) {
    sendResult = {
      ok: false,
      accepted: false,
      provider: "microsoft_graph",
      recipientEmail:
        process.env.MICROSOFT_RECEIVER_EMAIL?.trim() ||
        process.env.MICROSOFT_SENDER_EMAIL?.trim() ||
        "sales@hsglobalai.com",
      error: sanitizeErrorMessage(err),
      httpStatus: 500,
    };
  }

  const attemptNumber = 1;
  const emailProvider = sendResult.provider || "microsoft_graph";

  if (sendResult.ok) {
    try {
      await params.store.updateEmailState(inquiry.id, {
        emailStatus: "sent",
        emailAttempts: attemptNumber,
        emailMessageId: sendResult.providerMessageId ?? null,
        emailSentAt: nowIso,
        lastAttemptAt: nowIso,
        nextRetryAt: null,
        retryLockedAt: null,
        lastEmailError: null,
      });

      await params.store.insertEmailLog({
        inquiryId: inquiry.id,
        inquiryReferenceCode: inquiry.reference_code,
        attemptNumber,
        triggerSource: "initial",
        provider: emailProvider,
        status: "sent",
        providerMessageId: sendResult.providerMessageId ?? null,
        recipientEmail: sendResult.recipientEmail,
        errorMessage: null,
        httpStatus: sendResult.httpStatus ?? 202,
      });
    } catch (logErr) {
      // Email request was accepted AND lead is persisted; log status-update warning without misleading user
      console.error(
        "[Contact API] Post-send status update warning:",
        sanitizeErrorMessage(logErr)
      );
    }

    return {
      status: 200,
      body: {
        success: true,
        persisted: true,
        leadId: inquiry.id,
        referenceCode: inquiry.reference_code,
        emailStatus: "sent",
        message:
          "Inquiry received! Your request has been saved and accepted for delivery to our sales team. We will contact you within 24 business hours.",
      },
    };
  }

  // Email delivery failed -> schedule automatic exponential-backoff retry & return honest 202
  const errorMsg = sanitizeErrorMessage(
    sendResult.error || "Microsoft Graph email delivery failed"
  );
  const nextRetryAt = computeNextRetryIso(
    attemptNumber,
    inquiry.max_email_attempts || MAX_EMAIL_ATTEMPTS,
    now
  );

  try {
    await params.store.updateEmailState(inquiry.id, {
      emailStatus: nextRetryAt ? "failed" : "dead_letter",
      emailAttempts: attemptNumber,
      emailMessageId: null,
      emailSentAt: null,
      lastAttemptAt: nowIso,
      nextRetryAt,
      retryLockedAt: null,
      lastEmailError: errorMsg,
    });

    await params.store.insertEmailLog({
      inquiryId: inquiry.id,
      inquiryReferenceCode: inquiry.reference_code,
      attemptNumber,
      triggerSource: "initial",
      provider: emailProvider,
      status: "failed",
      providerMessageId: sendResult.providerMessageId ?? null,
      recipientEmail: sendResult.recipientEmail,
      errorMessage: errorMsg,
      httpStatus: sendResult.httpStatus ?? 502,
    });
  } catch (logErr) {
    console.error(
      "[Contact API] Failed-email status update warning:",
      sanitizeErrorMessage(logErr)
    );
  }

  return {
    status: 202,
    body: {
      success: true,
      persisted: true,
      leadId: inquiry.id,
      referenceCode: inquiry.reference_code,
      emailStatus: "pending_retry",
      message:
        "Your inquiry has been received and safely recorded. Email notification to our sales team is currently being processed.",
    },
  };
}

export interface RetryRunSummary {
  claimed: number;
  sent: number;
  failed: number;
  deadLettered: number;
  details: Array<{
    inquiryId: string;
    referenceCode: string;
    attemptNumber: number;
    outcome: "sent" | "failed" | "dead_letter";
  }>;
}

export async function processPendingEmailRetries(params: {
  store: ContactStore;
  emailDispatcher: ContactEmailDispatcher;
  triggerSource?: EmailLogTriggerSource;
  batchLimit?: number;
  now?: Date;
}): Promise<RetryRunSummary> {
  const triggerSource = params.triggerSource ?? "cron_retry";
  const batchLimit = Math.max(1, Math.min(params.batchLimit ?? 20, 50));
  const now = params.now ?? new Date();
  const nowIso = now.toISOString();

  const claimedRows = await params.store.claimDueInquiries(batchLimit);
  const summary: RetryRunSummary = {
    claimed: claimedRows.length,
    sent: 0,
    failed: 0,
    deadLettered: 0,
    details: [],
  };

  for (const inquiry of claimedRows) {
    const attemptNumber = (inquiry.email_attempts ?? 0) + 1;
    const maxAttempts = inquiry.max_email_attempts || MAX_EMAIL_ATTEMPTS;

    let sendResult: EmailSendResult;
    try {
      sendResult = await params.emailDispatcher.sendInquiryNotification(inquiry);
    } catch (err) {
      sendResult = {
        ok: false,
        accepted: false,
        provider: "microsoft_graph",
        recipientEmail:
          process.env.MICROSOFT_RECEIVER_EMAIL?.trim() ||
          process.env.MICROSOFT_SENDER_EMAIL?.trim() ||
          "sales@hsglobalai.com",
        error: sanitizeErrorMessage(err),
        httpStatus: 500,
      };
    }

    const emailProvider = sendResult.provider || "microsoft_graph";

    if (sendResult.ok) {
      await params.store.updateEmailState(inquiry.id, {
        emailStatus: "sent",
        emailAttempts: attemptNumber,
        emailMessageId: sendResult.providerMessageId ?? null,
        emailSentAt: nowIso,
        lastAttemptAt: nowIso,
        nextRetryAt: null,
        retryLockedAt: null,
        lastEmailError: null,
      });

      await params.store.insertEmailLog({
        inquiryId: inquiry.id,
        inquiryReferenceCode: inquiry.reference_code,
        attemptNumber,
        triggerSource,
        provider: emailProvider,
        status: "sent",
        providerMessageId: sendResult.providerMessageId ?? null,
        recipientEmail: sendResult.recipientEmail,
        errorMessage: null,
        httpStatus: sendResult.httpStatus ?? 202,
      });

      summary.sent += 1;
      summary.details.push({
        inquiryId: inquiry.id,
        referenceCode: inquiry.reference_code,
        attemptNumber,
        outcome: "sent",
      });
    } else {
      const errorMsg = sanitizeErrorMessage(
        sendResult.error || "Microsoft Graph email retry failed"
      );
      const nextRetryAt = computeNextRetryIso(attemptNumber, maxAttempts, now);
      const nextStatus: ContactEmailStatus = nextRetryAt
        ? "failed"
        : "dead_letter";

      await params.store.updateEmailState(inquiry.id, {
        emailStatus: nextStatus,
        emailAttempts: attemptNumber,
        emailMessageId: null,
        emailSentAt: null,
        lastAttemptAt: nowIso,
        nextRetryAt,
        retryLockedAt: null,
        lastEmailError: errorMsg,
      });

      await params.store.insertEmailLog({
        inquiryId: inquiry.id,
        inquiryReferenceCode: inquiry.reference_code,
        attemptNumber,
        triggerSource,
        provider: emailProvider,
        status: "failed",
        providerMessageId: sendResult.providerMessageId ?? null,
        recipientEmail: sendResult.recipientEmail,
        errorMessage: errorMsg,
        httpStatus: sendResult.httpStatus ?? 502,
      });

      if (nextStatus === "dead_letter") {
        summary.deadLettered += 1;
      } else {
        summary.failed += 1;
      }

      summary.details.push({
        inquiryId: inquiry.id,
        referenceCode: inquiry.reference_code,
        attemptNumber,
        outcome: nextStatus,
      });
    }
  }

  return summary;
}
