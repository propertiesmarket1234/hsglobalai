import "server-only";
import nodemailer from "nodemailer";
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

const DEFAULT_SMTP_HOST = "smtpout.secureserver.net";
const DEFAULT_SMTP_PORT = 465;
const DEFAULT_FROM_EMAIL = "HS Global AI <support@hsglobalai.com>";
const DEFAULT_RECEIVER_EMAIL = "support@hsglobalai.com";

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

export function getSmtpConfig() {
  const host = process.env.SMTP_HOST?.trim() || DEFAULT_SMTP_HOST;
  const parsedPort = Number(process.env.SMTP_PORT?.trim() || DEFAULT_SMTP_PORT);
  const port =
    Number.isFinite(parsedPort) && parsedPort > 0
      ? parsedPort
      : DEFAULT_SMTP_PORT;

  const rawSecure = process.env.SMTP_SECURE?.trim().toLowerCase();
  const secure =
    rawSecure === "true"
      ? true
      : rawSecure === "false"
        ? false
        : port === 465;

  const user = process.env.SMTP_USER?.trim() || "";
  const pass = process.env.SMTP_PASS?.trim() || "";
  const fromEmail = process.env.SMTP_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;
  const receiverEmail =
    process.env.CONTACT_RECEIVER_EMAIL?.trim() || DEFAULT_RECEIVER_EMAIL;

  const rawBackup = process.env.CONTACT_BACKUP_EMAIL?.trim();
  const backupEmail =
    rawBackup && !isPlaceholderValue(rawBackup) ? rawBackup : null;

  return {
    host,
    port,
    secure,
    user,
    pass,
    fromEmail,
    receiverEmail,
    backupEmail,
  };
}

export function isSmtpConfigured(): boolean {
  const { host, user, pass } = getSmtpConfig();
  return (
    !isPlaceholderValue(host) &&
    !isPlaceholderValue(user) &&
    !isPlaceholderValue(pass)
  );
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

function classifySmtpError(err: unknown): { message: string; httpStatus: number } {
  const errObj =
    err && typeof err === "object"
      ? (err as { code?: string; responseCode?: number; message?: string })
      : {};
  const code = errObj.code || "";
  const responseCode = errObj.responseCode;
  const rawMsg =
    err instanceof Error
      ? err.message
      : typeof err === "string"
        ? err
        : "Unexpected SMTP delivery error.";

  if (code === "EAUTH" || responseCode === 535 || responseCode === 534) {
    return {
      message: "GoDaddy SMTP authentication failed (check SMTP_USER / SMTP_PASS).",
      httpStatus: 502,
    };
  }

  if (
    code === "ETIMEDOUT" ||
    code === "ESOCKET" ||
    code === "ECONNECTION" ||
    code === "ENOTFOUND"
  ) {
    return {
      message: `GoDaddy SMTP connection failed (${code}): ${rawMsg}`.slice(0, 500),
      httpStatus: 502,
    };
  }

  return {
    message: rawMsg.slice(0, 500),
    httpStatus: 502,
  };
}

export function createSmtpEmailDispatcher(): ContactEmailDispatcher {
  return {
    async sendInquiryNotification(
      inquiry: ContactInquiryRecord
    ): Promise<EmailSendResult> {
      const {
        host,
        port,
        secure,
        user,
        pass,
        fromEmail,
        receiverEmail,
        backupEmail,
      } = getSmtpConfig();

      if (!isSmtpConfigured()) {
        return {
          ok: false,
          recipientEmail: receiverEmail,
          error:
            "GoDaddy SMTP credentials (SMTP_USER, SMTP_PASS) are not configured.",
          httpStatus: 503,
        };
      }

      const { subject, html, text } = buildInquiryEmailContent(inquiry);
      const replyToAddress = stripControlChars(inquiry.email);

      // Ephemeral serverless-safe Nodemailer transport (closed immediately after send)
      const transporter = nodemailer.createTransport({
        host,
        port,
        secure,
        auth: {
          user,
          pass,
        },
        connectionTimeout: 10_000,
        greetingTimeout: 10_000,
        socketTimeout: 15_000,
        tls: {
          minVersion: "TLSv1.2",
        },
      });

      try {
        const info = await transporter.sendMail({
          from: fromEmail,
          to: receiverEmail,
          ...(backupEmail ? { bcc: backupEmail } : {}),
          replyTo: replyToAddress,
          subject,
          html,
          text,
          headers: {
            "X-HSG-Reference-Code": stripControlChars(inquiry.reference_code),
            "X-HSG-Inquiry-Id": stripControlChars(inquiry.id),
            "X-HSG-Locale": stripControlChars(inquiry.locale),
          },
        });

        const messageId =
          typeof info.messageId === "string" && info.messageId.trim().length > 0
            ? info.messageId.trim()
            : null;

        return {
          ok: true,
          providerMessageId: messageId,
          recipientEmail: receiverEmail,
          error: null,
          httpStatus: 200,
        };
      } catch (err) {
        const classified = classifySmtpError(err);
        return {
          ok: false,
          recipientEmail: receiverEmail,
          error: classified.message,
          httpStatus: classified.httpStatus,
        };
      } finally {
        try {
          transporter.close();
        } catch {
          // Ignore close errors on already-terminated sockets
        }
      }
    },
  };
}
