import { NextResponse } from "next/server";
import {
  checkSpamSignals,
  MAX_PAYLOAD_BYTES,
  validateContactPayload,
} from "@/lib/contactValidation";
import {
  extractClientIp,
  processContactSubmission,
} from "@/lib/contactService";
import {
  createSupabaseContactStore,
  isSupabaseConfigured,
} from "@/lib/supabaseAdmin";
import { createMicrosoftGraphEmailDispatcher } from "@/lib/contactEmail";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const contentLengthHeader = request.headers.get("content-length");
    if (contentLengthHeader) {
      const contentLength = Number(contentLengthHeader);
      if (Number.isFinite(contentLength) && contentLength > MAX_PAYLOAD_BYTES) {
        return NextResponse.json(
          {
            success: false,
            persisted: false,
            code: "PAYLOAD_TOO_LARGE",
            error: "Request payload exceeds the maximum allowed size.",
          },
          { status: 413 }
        );
      }
    }

    let rawText: string;
    try {
      rawText = await request.text();
    } catch {
      return NextResponse.json(
        {
          success: false,
          persisted: false,
          code: "INVALID_JSON",
          error: "Unable to read request payload.",
        },
        { status: 400 }
      );
    }

    if (Buffer.byteLength(rawText, "utf8") > MAX_PAYLOAD_BYTES) {
      return NextResponse.json(
        {
          success: false,
          persisted: false,
          code: "PAYLOAD_TOO_LARGE",
          error: "Request payload exceeds the maximum allowed size.",
        },
        { status: 413 }
      );
    }

    let body: Record<string, unknown>;
    try {
      const parsed = JSON.parse(rawText);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new Error("Body must be a JSON object");
      }
      body = parsed as Record<string, unknown>;
    } catch {
      return NextResponse.json(
        {
          success: false,
          persisted: false,
          code: "INVALID_JSON",
          error: "Invalid JSON request payload.",
        },
        { status: 400 }
      );
    }

    // Run lightweight validation & spam screening before checking DB configuration
    const preValidation = validateContactPayload(body);
    if (!preValidation.ok) {
      return NextResponse.json(
        {
          success: false,
          persisted: false,
          code: "VALIDATION_ERROR",
          field: preValidation.field,
          error: preValidation.error,
        },
        { status: 400 }
      );
    }

    const preSpam = checkSpamSignals(
      preValidation.data.honeypot,
      preValidation.data.formLoadedAt
    );
    if (preSpam.isSpam) {
      return NextResponse.json(
        {
          success: true,
          persisted: false,
          message:
            "Inquiry received. Our team will review your request shortly.",
        },
        { status: 200 }
      );
    }

    if (!isSupabaseConfigured()) {
      console.warn(
        "[Contact API] Supabase server credentials (SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY) are missing or unconfigured."
      );
      return NextResponse.json(
        {
          success: false,
          persisted: false,
          code: "DB_NOT_CONFIGURED",
          error:
            "Our automated inquiry service is temporarily unavailable. Please email sales@hsglobalai.com directly so our team can assist you right away.",
        },
        { status: 503 }
      );
    }

    const result = await processContactSubmission({
      rawBody: body,
      clientIp: extractClientIp(request.headers),
      userAgent: request.headers.get("user-agent"),
      ipHashSalt: process.env.CONTACT_IP_HASH_SALT,
      store: createSupabaseContactStore(),
      emailDispatcher: createMicrosoftGraphEmailDispatcher(),
    });

    return NextResponse.json(result.body, {
      status: result.status,
      headers: result.headers,
    });
  } catch (err) {
    console.error(
      "[Contact API] Unhandled exception:",
      err instanceof Error ? err.message : "Unknown error"
    );
    return NextResponse.json(
      {
        success: false,
        persisted: false,
        code: "INTERNAL_ERROR",
        error:
          "An unexpected error occurred while submitting your inquiry. Please try again or email sales@hsglobalai.com directly.",
      },
      { status: 500 }
    );
  }
}
