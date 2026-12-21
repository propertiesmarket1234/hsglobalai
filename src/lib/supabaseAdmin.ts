import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { ContactInquiryRecord } from "./contactValidation";
import type {
  ContactStore,
  EmailAuditLogInput,
  InsertInquiryInput,
  InsertInquiryResult,
  UpdateInquiryEmailStateInput,
} from "./contactService";

if (typeof window !== "undefined") {
  throw new Error("supabaseAdmin.ts must never be imported in browser code.");
}

function isPlaceholderValue(val?: string): boolean {
  if (!val) return true;
  const trimmed = val.trim();
  if (!trimmed) return true;
  const lower = trimmed.toLowerCase();
  return (
    lower.includes("your_") ||
    lower.includes("your-") ||
    lower.includes("placeholder") ||
    lower === "changeme" ||
    lower.includes("<project-ref>")
  );
}

export function isSupabaseConfigured(): boolean {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return (
    !isPlaceholderValue(url) &&
    !isPlaceholderValue(key) &&
    Boolean(url && /^https?:\/\//i.test(url.trim()))
  );
}

let cachedClient: SupabaseClient | null = null;
let cachedKeySignature = "";

export function getSupabaseAdminClient(): SupabaseClient {
  const url = process.env.SUPABASE_URL?.trim();
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!url || !serviceRoleKey || !isSupabaseConfigured()) {
    throw new Error(
      "Supabase server credentials (SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY) are not configured."
    );
  }

  const signature = `${url}|${serviceRoleKey.slice(0, 8)}|${serviceRoleKey.length}`;
  if (!cachedClient || cachedKeySignature !== signature) {
    cachedClient = createClient(url, serviceRoleKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    });
    cachedKeySignature = signature;
  }

  return cachedClient;
}

export function createSupabaseContactStore(): ContactStore {
  return {
    async countRecentByIpHash(ipHash: string, sinceIso: string): Promise<number> {
      const supabase = getSupabaseAdminClient();
      const { count, error } = await supabase
        .from("contact_inquiries")
        .select("id", { count: "exact", head: true })
        .eq("ip_hash", ipHash)
        .gte("created_at", sinceIso);

      if (error) {
        throw new Error(`Supabase IP rate-limit query failed: ${error.message}`);
      }
      return count ?? 0;
    },

    async countRecentByEmail(email: string, sinceIso: string): Promise<number> {
      const supabase = getSupabaseAdminClient();
      const { count, error } = await supabase
        .from("contact_inquiries")
        .select("id", { count: "exact", head: true })
        .eq("email", email.trim().toLowerCase())
        .gte("created_at", sinceIso);

      if (error) {
        throw new Error(
          `Supabase email rate-limit query failed: ${error.message}`
        );
      }
      return count ?? 0;
    },

    async findByIdempotencyKey(
      key: string
    ): Promise<ContactInquiryRecord | null> {
      const supabase = getSupabaseAdminClient();
      const { data, error } = await supabase
        .from("contact_inquiries")
        .select("*")
        .eq("idempotency_key", key)
        .maybeSingle();

      if (error) {
        throw new Error(
          `Supabase idempotency lookup failed: ${error.message}`
        );
      }
      return (data as ContactInquiryRecord | null) ?? null;
    },

    async findRecentByDedupeHash(
      dedupeHash: string,
      sinceIso: string
    ): Promise<ContactInquiryRecord | null> {
      const supabase = getSupabaseAdminClient();
      const { data, error } = await supabase
        .from("contact_inquiries")
        .select("*")
        .eq("dedupe_hash", dedupeHash)
        .gte("created_at", sinceIso)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (error) {
        throw new Error(`Supabase dedupe lookup failed: ${error.message}`);
      }
      return (data as ContactInquiryRecord | null) ?? null;
    },

    async insertInquiry(
      input: InsertInquiryInput
    ): Promise<InsertInquiryResult> {
      const supabase = getSupabaseAdminClient();
      const { data: form } = input;

      // Omit reference_code so PostgreSQL BEFORE INSERT trigger generates a guaranteed-unique IST code
      const insertRow = {
        first_name: form.firstName,
        last_name: form.lastName,
        full_name: form.fullName,
        email: form.email,
        company: form.company,
        country_code: form.countryCode,
        phone: form.phone,
        full_phone: form.fullPhone,
        industry: form.industry,
        message: form.message,
        requested_document: form.requestedDocument,
        submission_type: form.submissionType,
        locale: form.locale,
        source_path: form.sourcePath,
        referrer: form.referrer,
        utm_source: form.utm.utmSource,
        utm_medium: form.utm.utmMedium,
        utm_campaign: form.utm.utmCampaign,
        utm_term: form.utm.utmTerm,
        utm_content: form.utm.utmContent,
        idempotency_key: form.idempotencyKey,
        dedupe_hash: input.dedupeHash,
        dedupe_bucket: input.dedupeBucket,
        ip_hash: input.ipHash,
        user_agent: input.userAgent,
        email_status: "pending" as const,
        email_attempts: 0,
        next_retry_at: input.initialNextRetryAt,
        retry_locked_at: null,
        last_email_error: null,
      };

      const { data, error } = await supabase
        .from("contact_inquiries")
        .insert(insertRow)
        .select("*")
        .single();

      if (!error && data) {
        return {
          inquiry: data as ContactInquiryRecord,
          duplicate: false,
        };
      }

      // Atomic concurrency conflict (PostgreSQL unique_violation 23505) on idempotency_key or (dedupe_hash, dedupe_bucket)
      if (error && error.code === "23505") {
        if (form.idempotencyKey) {
          const existingByKey = await this.findByIdempotencyKey(
            form.idempotencyKey
          );
          if (existingByKey) {
            return { inquiry: existingByKey, duplicate: true };
          }
        }

        const { data: existingByBucket, error: bucketErr } = await supabase
          .from("contact_inquiries")
          .select("*")
          .eq("dedupe_hash", input.dedupeHash)
          .eq("dedupe_bucket", input.dedupeBucket)
          .maybeSingle();

        if (!bucketErr && existingByBucket) {
          return {
            inquiry: existingByBucket as ContactInquiryRecord,
            duplicate: true,
          };
        }
      }

      throw new Error(
        `Supabase inquiry insert failed: ${error?.message || "Unknown database error"}`
      );
    },

    async updateEmailState(
      inquiryId: string,
      update: UpdateInquiryEmailStateInput
    ): Promise<void> {
      const supabase = getSupabaseAdminClient();
      const { error } = await supabase
        .from("contact_inquiries")
        .update({
          email_status: update.emailStatus,
          email_attempts: update.emailAttempts,
          email_message_id: update.emailMessageId ?? null,
          email_sent_at: update.emailSentAt ?? null,
          last_attempt_at: update.lastAttemptAt,
          next_retry_at: update.nextRetryAt,
          retry_locked_at: update.retryLockedAt,
          last_email_error: update.lastEmailError,
        })
        .eq("id", inquiryId);

      if (error) {
        throw new Error(
          `Supabase email status update failed: ${error.message}`
        );
      }
    },

    async insertEmailLog(log: EmailAuditLogInput): Promise<void> {
      const supabase = getSupabaseAdminClient();
      const { error } = await supabase.from("contact_email_logs").insert({
        inquiry_id: log.inquiryId,
        inquiry_reference_code: log.inquiryReferenceCode,
        attempt_number: log.attemptNumber,
        trigger_source: log.triggerSource,
        provider: log.provider || "microsoft_graph",
        status: log.status,
        provider_message_id: log.providerMessageId,
        recipient_email: log.recipientEmail,
        error_message: log.errorMessage,
        http_status: log.httpStatus,
      });

      if (error) {
        throw new Error(
          `Supabase email audit log insert failed: ${error.message}`
        );
      }
    },

    async claimDueInquiries(
      batchLimit: number
    ): Promise<ContactInquiryRecord[]> {
      const supabase = getSupabaseAdminClient();
      const { data, error } = await supabase.rpc(
        "claim_due_contact_inquiries",
        {
          p_batch_limit: batchLimit,
        }
      );

      if (error) {
        throw new Error(
          `Supabase claim_due_contact_inquiries RPC failed: ${error.message}`
        );
      }

      return Array.isArray(data) ? (data as ContactInquiryRecord[]) : [];
    },
  };
}
