import "server-only";
import crypto from "node:crypto";
import {
  stripControlChars,
  type ContactInquiryRecord,
} from "./contactValidation";
import type {
  ContactEmailDispatcher,
  EmailSendResult,
} from "./contactService";

if (typeof window !== "undefined") {
  throw new Error("contactEmail.ts must never be imported in browser code.");
}

export const MICROSOFT_GRAPH_PROVIDER = "microsoft_graph";
const DEFAULT_SALES_EMAIL = "sales@hsglobalai.com";
const GRAPH_SCOPE = "https://graph.microsoft.com/.default";
const TOKEN_TIMEOUT_MS = 10_000;
const SEND_MAIL_TIMEOUT_MS = 15_000;
const TOKEN_REFRESH_BUFFER_MS = 120_000;
const EMAIL_PATTERN = /^[^\s@<>/\\]+@[^\s@<>/\\]+\.[^\s@<>/\\]+$/;

interface CachedGraphToken {
  cacheKey: string;
  accessToken: string;
  expiresAtMs: number;
}

let cachedGraphToken: CachedGraphToken | null = null;

export function clearMicrosoftGraphTokenCache(): void {
  cachedGraphToken = null;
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
    lower === "changeme"
  );
}

export interface MicrosoftGraphConfig {
  tenantId: string;
  clientId: string;
  clientSecret: string;
  senderEmail: string;
  receiverEmail: string;
  backupEmail: string | null;
}

export function getMicrosoftGraphConfig(): MicrosoftGraphConfig {
  const tenantId = process.env.MICROSOFT_TENANT_ID?.trim() || "";
  const clientId = process.env.MICROSOFT_CLIENT_ID?.trim() || "";
  const clientSecret = process.env.MICROSOFT_CLIENT_SECRET?.trim() || "";
  const rawSender = process.env.MICROSOFT_SENDER_EMAIL?.trim() || "";
  const senderEmail = !isPlaceholderValue(rawSender)
    ? rawSender
    : DEFAULT_SALES_EMAIL;

  // Explicitly route inquiries to MICROSOFT_RECEIVER_EMAIL if configured,
  // otherwise default directly to MICROSOFT_SENDER_EMAIL (sales@hsglobalai.com)
  // so legacy SMTP CONTACT_RECEIVER_EMAIL values cannot misroute notifications.
  const rawGraphReceiver = process.env.MICROSOFT_RECEIVER_EMAIL?.trim();
  const receiverEmail =
    rawGraphReceiver && !isPlaceholderValue(rawGraphReceiver)
      ? rawGraphReceiver
      : senderEmail;

  const rawBackup = process.env.CONTACT_BACKUP_EMAIL?.trim();
  const backupEmail =
    rawBackup && !isPlaceholderValue(rawBackup) ? rawBackup : null;

  return {
    tenantId,
    clientId,
    clientSecret,
    senderEmail,
    receiverEmail,
    backupEmail,
  };
}

export function getDefaultReceiverEmail(): string {
  return getMicrosoftGraphConfig().receiverEmail;
}

export function isMicrosoftGraphConfigured(): boolean {
  const { tenantId, clientId, clientSecret } = getMicrosoftGraphConfig();
  const rawSender = process.env.MICROSOFT_SENDER_EMAIL?.trim() || "";
  return (
    !isPlaceholderValue(tenantId) &&
    !isPlaceholderValue(clientId) &&
    !isPlaceholderValue(clientSecret) &&
    !isPlaceholderValue(rawSender) &&
    EMAIL_PATTERN.test(rawSender)
  );
}

function computeCredentialSignature(
  tenantId: string,
  clientId: string,
  clientSecret: string
): string {
  return crypto
    .createHash("sha256")
    .update(`${tenantId}|${clientId}|${clientSecret}`, "utf8")
    .digest("hex");
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatDualTimestamps(isoDate: string): { ist: string; sgt: string } {
  const d = new Date(isoDate);
  const validDate = Number.isNaN(d.getTime()) ? new Date() : d;

  const ist = validDate.toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  const sgt = validDate.toLocaleString("en-SG", {
    timeZone: "Asia/Singapore",
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  return { ist, sgt };
}

export function buildInquiryEmailContent(inquiry: ContactInquiryRecord): {
  subject: string;
  html: string;
  text: string;
} {
  const prefix = inquiry.requested_document
    ? "[Document Request]"
    : "[Website Inquiry]";
  const safeName = stripControlChars(inquiry.full_name);
  const safeCompany = stripControlChars(inquiry.company || inquiry.industry);
  const safeRef = stripControlChars(inquiry.reference_code);
  const subject = `${prefix} New Lead: ${safeName} (${safeCompany}) [${safeRef}]`;

  const { ist, sgt } = formatDualTimestamps(inquiry.created_at);
  const phoneDisplay = inquiry.full_phone || "Not provided";
  const utmSummary = [
    inquiry.utm_source ? `source=${inquiry.utm_source}` : null,
    inquiry.utm_medium ? `medium=${inquiry.utm_medium}` : null,
    inquiry.utm_campaign ? `campaign=${inquiry.utm_campaign}` : null,
  ]
    .filter(Boolean)
    .join(" | ");

  const html = `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #09090b; color: #f4f4f5; margin: 0; padding: 20px; }
      .container { max-width: 650px; margin: 0 auto; background: #141417; border: 1px solid #27272a; border-radius: 16px; overflow: hidden; }
      .header { background: linear-gradient(135deg, #06b6d4, #2563eb); padding: 28px; text-align: center; }
      .header h1 { margin: 0; color: #ffffff; font-size: 22px; font-weight: 700; letter-spacing: 0.4px; }
      .header p { margin: 6px 0 0 0; color: rgba(255,255,255,0.88); font-size: 13px; }
      .ref-pill { display: inline-block; margin-top: 12px; padding: 5px 12px; border-radius: 999px; background: rgba(9,9,11,0.35); color: #ffffff; font-size: 12px; font-weight: 600; letter-spacing: 0.5px; }
      .content { padding: 28px; }
      .field-table { width: 100%; border-collapse: collapse; margin-bottom: 24px; }
      .field-table td { padding: 11px 14px; border-bottom: 1px solid #27272a; font-size: 14px; vertical-align: top; }
      .field-label { width: 35%; color: #a1a1aa; font-weight: 600; text-transform: uppercase; font-size: 11px; letter-spacing: 0.5px; }
      .field-value { width: 65%; color: #ffffff; font-weight: 500; word-break: break-word; }
      .field-value a { color: #38bdf8; text-decoration: none; }
      .message-box { background: #09090b; border: 1px solid #27272a; border-radius: 12px; padding: 20px; margin-top: 16px; }
      .message-box h3 { margin: 0 0 10px 0; color: #06b6d4; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px; }
      .message-text { margin: 0; color: #e4e4e7; font-size: 14px; line-height: 1.6; white-space: pre-wrap; }
      .footer { background: #09090b; padding: 16px 28px; border-top: 1px solid #27272a; text-align: center; font-size: 12px; color: #71717a; }
    </style>
  </head>
  <body>
    <div class="container">
      <div class="header">
        <h1>New Sales Inquiry Received</h1>
        <p>Submitted via HS Global AI Official Website Contact Form</p>
        <div class="ref-pill">Ref: ${escapeHtml(inquiry.reference_code)}</div>
      </div>
      <div class="content">
        <table class="field-table">
          <tr>
            <td class="field-label">Reference Code</td>
            <td class="field-value">${escapeHtml(inquiry.reference_code)}</td>
          </tr>
          <tr>
            <td class="field-label">Full Name</td>
            <td class="field-value">${escapeHtml(inquiry.full_name)}</td>
          </tr>
          <tr>
            <td class="field-label">Business Email</td>
            <td class="field-value"><a href="mailto:${escapeHtml(inquiry.email)}">${escapeHtml(inquiry.email)}</a></td>
          </tr>
          <tr>
            <td class="field-label">Phone Number</td>
            <td class="field-value">${escapeHtml(phoneDisplay)}</td>
          </tr>
          <tr>
            <td class="field-label">Company</td>
            <td class="field-value">${escapeHtml(inquiry.company)}</td>
          </tr>
          <tr>
            <td class="field-label">Industry</td>
            <td class="field-value">${escapeHtml(inquiry.industry)}</td>
          </tr>
          ${
            inquiry.requested_document
              ? `<tr>
            <td class="field-label">Requested Document</td>
            <td class="field-value">${escapeHtml(inquiry.requested_document)}</td>
          </tr>`
              : ""
          }
          <tr>
            <td class="field-label">Language / Page</td>
            <td class="field-value">${escapeHtml(inquiry.locale.toUpperCase())}${inquiry.source_path ? ` • ${escapeHtml(inquiry.source_path)}` : ""}</td>
          </tr>
          ${
            utmSummary
              ? `<tr>
            <td class="field-label">Campaign Attribution</td>
            <td class="field-value">${escapeHtml(utmSummary)}</td>
          </tr>`
              : ""
          }
          <tr>
            <td class="field-label">Submission Time</td>
            <td class="field-value">${escapeHtml(ist)} (IST)<br />${escapeHtml(sgt)} (SGT)</td>
          </tr>
        </table>

        <div class="message-box">
          <h3>Inquiry / Project Details</h3>
          <p class="message-text">${escapeHtml(inquiry.message)}</p>
        </div>
      </div>
      <div class="footer">
        HS GLOBAL AI • Enterprise Automated Inquiry Notification (Stored in Supabase: ${escapeHtml(inquiry.id)})
      </div>
    </div>
  </body>
</html>`;

  const textLines = [
    "NEW SALES INQUIRY RECEIVED — HS GLOBAL AI",
    "==========================================",
    `Reference Code: ${inquiry.reference_code}`,
    `Lead ID: ${inquiry.id}`,
    `Type: ${inquiry.submission_type}`,
    `Full Name: ${inquiry.full_name}`,
    `Business Email: ${inquiry.email}`,
    `Phone Number: ${phoneDisplay}`,
    `Company: ${inquiry.company}`,
    `Industry: ${inquiry.industry}`,
    ...(inquiry.requested_document
      ? [`Requested Document: ${inquiry.requested_document}`]
      : []),
    `Language: ${inquiry.locale.toUpperCase()}`,
    ...(inquiry.source_path ? [`Source Page: ${inquiry.source_path}`] : []),
    ...(utmSummary ? [`Campaign Attribution: ${utmSummary}`] : []),
    `Submission Time (IST): ${ist}`,
    `Submission Time (SGT): ${sgt}`,
    "",
    "Inquiry / Project Details:",
    "--------------------------",
    inquiry.message,
  ];

  return {
    subject,
    html,
    text: textLines.join("\n"),
  };
}

async function fetchWithTimeout(
  fetchImpl: typeof fetch,
  url: string,
  init: RequestInit,
  timeoutMs: number
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetchImpl(url, {
      ...init,
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

interface GraphTokenResult {
  ok: boolean;
  accessToken?: string;
  error?: string;
  httpStatus?: number;
}

export async function acquireMicrosoftGraphToken(
  config: Pick<MicrosoftGraphConfig, "tenantId" | "clientId" | "clientSecret">,
  options?: { fetchImpl?: typeof fetch; forceRefresh?: boolean; nowMs?: number }
): Promise<GraphTokenResult> {
  const fetchImpl = options?.fetchImpl ?? fetch;
  const nowMs = options?.nowMs ?? Date.now();
  const cacheKey = computeCredentialSignature(
    config.tenantId,
    config.clientId,
    config.clientSecret
  );

  if (
    !options?.forceRefresh &&
    cachedGraphToken &&
    cachedGraphToken.cacheKey === cacheKey &&
    cachedGraphToken.expiresAtMs - TOKEN_REFRESH_BUFFER_MS > nowMs
  ) {
    return {
      ok: true,
      accessToken: cachedGraphToken.accessToken,
      httpStatus: 200,
    };
  }

  const tokenUrl = `https://login.microsoftonline.com/${encodeURIComponent(config.tenantId)}/oauth2/v2.0/token`;
  const formBody = new URLSearchParams({
    client_id: config.clientId,
    client_secret: config.clientSecret,
    grant_type: "client_credentials",
    scope: GRAPH_SCOPE,
  });

  let response: Response;
  try {
    response = await fetchWithTimeout(
      fetchImpl,
      tokenUrl,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Accept: "application/json",
        },
        body: formBody.toString(),
        cache: "no-store",
      },
      TOKEN_TIMEOUT_MS
    );
  } catch (err) {
    const isAbort = err instanceof Error && err.name === "AbortError";
    return {
      ok: false,
      error: isAbort
        ? "Microsoft Entra ID token request timed out."
        : `Microsoft Entra ID token request network error: ${err instanceof Error ? err.message : "Unknown error"}`.slice(
            0,
            450
          ),
      httpStatus: 502,
    };
  }

  let data: {
    access_token?: string;
    expires_in?: number | string;
    error?: string;
    error_description?: string;
  } = {};
  try {
    data = (await response.json()) as typeof data;
  } catch {
    data = {};
  }

  if (!response.ok || !data.access_token) {
    const errCode = data.error || `HTTP_${response.status}`;
    const errDesc =
      typeof data.error_description === "string"
        ? data.error_description.split(/\r?\n/)[0]?.trim()
        : "Failed to acquire Microsoft Graph OAuth access token.";
    return {
      ok: false,
      error: `Microsoft OAuth token error (${errCode}): ${errDesc}`.slice(
        0,
        450
      ),
      httpStatus: response.status || 502,
    };
  }

  const expiresInSeconds = Number(data.expires_in);
  const validExpiresIn =
    Number.isFinite(expiresInSeconds) && expiresInSeconds > 0
      ? expiresInSeconds
      : 3599;

  cachedGraphToken = {
    cacheKey,
    accessToken: data.access_token,
    expiresAtMs: nowMs + validExpiresIn * 1000,
  };

  return {
    ok: true,
    accessToken: data.access_token,
    httpStatus: response.status,
  };
}

function classifyGraphSendError(
  status: number,
  bodyText: string
): { message: string; httpStatus: number } {
  let code = "";
  let detail = "";
  try {
    const parsed = JSON.parse(bodyText) as {
      error?: { code?: string; message?: string };
    };
    code = parsed?.error?.code || "";
    detail = parsed?.error?.message || "";
  } catch {
    detail = bodyText.trim();
  }

  if (status === 401) {
    return {
      message: `Microsoft Graph authentication rejected (401 ${code || "Unauthorized"}): verify MICROSOFT_TENANT_ID, MICROSOFT_CLIENT_ID, and MICROSOFT_CLIENT_SECRET value.`.slice(
        0,
        480
      ),
      httpStatus: 401,
    };
  }

  if (status === 403) {
    return {
      message: `Microsoft Graph permission denied (403 ${code || "ErrorAccessDenied"}): verify Mail.Send Application permission, admin consent, and Exchange access policy. ${detail}`.slice(
        0,
        480
      ),
      httpStatus: 403,
    };
  }

  if (status === 404) {
    return {
      message: `Microsoft Graph sender mailbox not found (404 ${code || "ErrorInvalidUser"}): verify MICROSOFT_SENDER_EMAIL is a valid Exchange Online mailbox. ${detail}`.slice(
        0,
        480
      ),
      httpStatus: 404,
    };
  }

  if (status === 429) {
    return {
      message: `Microsoft Graph rate limited (429 ${code || "TooManyRequests"}): ${detail || "retry scheduled."}`.slice(
        0,
        480
      ),
      httpStatus: 429,
    };
  }

  return {
    message: `Microsoft Graph sendMail failed (${status}${code ? ` ${code}` : ""}): ${detail || "Unexpected Graph API error."}`.slice(
      0,
      480
    ),
    httpStatus: status || 502,
  };
}

export function buildGraphSendMailUrl(senderEmail: string): string {
  return `https://graph.microsoft.com/v1.0/users/${encodeURIComponent(senderEmail)}/sendMail`;
}

export function createMicrosoftGraphEmailDispatcher(options?: {
  fetchImpl?: typeof fetch;
  nowMs?: () => number;
}): ContactEmailDispatcher {
  const fetchImpl = options?.fetchImpl ?? fetch;
  const getNowMs = options?.nowMs ?? (() => Date.now());

  return {
    async sendInquiryNotification(
      inquiry: ContactInquiryRecord
    ): Promise<EmailSendResult> {
      const config = getMicrosoftGraphConfig();

      if (!isMicrosoftGraphConfigured()) {
        return {
          ok: false,
          provider: MICROSOFT_GRAPH_PROVIDER,
          recipientEmail: config.receiverEmail,
          error:
            "Microsoft Graph credentials (MICROSOFT_TENANT_ID, MICROSOFT_CLIENT_ID, MICROSOFT_CLIENT_SECRET, MICROSOFT_SENDER_EMAIL) are missing or invalid.",
          httpStatus: 503,
        };
      }

      const { subject, html } = buildInquiryEmailContent(inquiry);
      const replyToAddress = stripControlChars(inquiry.email);
      const replyToName = stripControlChars(inquiry.full_name);

      const graphPayload = {
        message: {
          subject,
          body: {
            contentType: "HTML",
            content: html,
          },
          toRecipients: [
            {
              emailAddress: {
                address: config.receiverEmail,
              },
            },
          ],
          replyTo: [
            {
              emailAddress: {
                address: replyToAddress,
                ...(replyToName ? { name: replyToName } : {}),
              },
            },
          ],
          ...(config.backupEmail
            ? {
                bccRecipients: [
                  {
                    emailAddress: {
                      address: config.backupEmail,
                    },
                  },
                ],
              }
            : {}),
          internetMessageHeaders: [
            {
              name: "X-HSG-Reference-Code",
              value: stripControlChars(inquiry.reference_code),
            },
            {
              name: "X-HSG-Inquiry-Id",
              value: stripControlChars(inquiry.id),
            },
            {
              name: "X-HSG-Locale",
              value: stripControlChars(inquiry.locale),
            },
          ],
        },
        saveToSentItems: true,
      };

      const sendUrl = buildGraphSendMailUrl(config.senderEmail);

      const attemptSend = async (forceRefresh: boolean) => {
        const tokenRes = await acquireMicrosoftGraphToken(config, {
          fetchImpl,
          forceRefresh,
          nowMs: getNowMs(),
        });

        if (!tokenRes.ok || !tokenRes.accessToken) {
          return {
            ok: false as const,
            status: tokenRes.httpStatus ?? 502,
            providerMessageId: null,
            error:
              tokenRes.error ||
              "Unable to acquire Microsoft Graph access token.",
          };
        }

        let response: Response;
        try {
          response = await fetchWithTimeout(
            fetchImpl,
            sendUrl,
            {
              method: "POST",
              headers: {
                Authorization: `Bearer ${tokenRes.accessToken}`,
                "Content-Type": "application/json",
                Accept: "application/json",
              },
              body: JSON.stringify(graphPayload),
              cache: "no-store",
            },
            SEND_MAIL_TIMEOUT_MS
          );
        } catch (err) {
          const isAbort = err instanceof Error && err.name === "AbortError";
          return {
            ok: false as const,
            status: 502,
            providerMessageId: null,
            error: isAbort
              ? "Microsoft Graph sendMail request timed out."
              : `Microsoft Graph sendMail network error: ${err instanceof Error ? err.message : "Unknown error"}`.slice(
                  0,
                  480
                ),
          };
        }

        const requestId =
          response.headers.get("request-id") ||
          response.headers.get("client-request-id") ||
          null;

        // Microsoft Graph /sendMail returns HTTP 202 Accepted (empty body) when the
        // mail request is accepted for processing. Acceptance does not guarantee final
        // mailbox inbox delivery (which depends on Exchange transport/filtering).
        if (response.status === 202 || response.status === 200) {
          return {
            ok: true as const,
            status: response.status,
            providerMessageId: requestId,
            error: null,
          };
        }

        let errorBody = "";
        try {
          errorBody = await response.text();
        } catch {
          errorBody = "";
        }

        const classified = classifyGraphSendError(response.status, errorBody);
        return {
          ok: false as const,
          status: classified.httpStatus,
          providerMessageId: requestId,
          error: classified.message,
        };
      };

      let result = await attemptSend(false);

      // If a cached token was rejected with 401, clear cache and retry once with a fresh token
      if (!result.ok && result.status === 401) {
        clearMicrosoftGraphTokenCache();
        result = await attemptSend(true);
      }

      if (result.ok) {
        return {
          ok: true,
          accepted: true,
          provider: MICROSOFT_GRAPH_PROVIDER,
          providerMessageId: result.providerMessageId,
          recipientEmail: config.receiverEmail,
          error: null,
          httpStatus: result.status,
        };
      }

      console.error(
        `[Contact Email / Microsoft Graph] sendMail failed (status=${result.status}, ref=${inquiry.reference_code}): ${result.error}`
      );

      return {
        ok: false,
        accepted: false,
        provider: MICROSOFT_GRAPH_PROVIDER,
        providerMessageId: result.providerMessageId,
        recipientEmail: config.receiverEmail,
        error: result.error,
        httpStatus: result.status,
      };
    },
  };
}
